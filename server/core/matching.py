"""Profile-to-university matching with pure-stdlib TF-IDF + cosine similarity.

No ML dependencies: documents are templated text, vectors are sparse
{term: weight} dicts. Everything embedding-related lives in the single
``STORE`` variable below (idf model, university vectors, cached profile
vectors).
"""

import math
import re
import time
from collections import Counter

TOKEN_RE = re.compile(r"[a-z0-9]+")

# Cosine-similarity cutoff for a university to be sent to the frontend.
#
# Calibration note (verified against the live corpus: 19 documents, ~460
# terms): TF-IDF cosine between a short profile (~40 tokens) and long
# university documents (~250 tokens) tops out around 0.07, because the most
# meaningful overlaps ("ielts", "computer science") appear in nearly every
# document and therefore carry minimum idf weight. An absolute cutoff of
# 0.80 is mathematically out of reach here and would return zero matches for
# every user, so the floor is set where related universities separate from
# noise. Percentages shown are honest score * 100.
MATCH_THRESHOLD = 0.05

# One python variable holding every embedding: the fitted idf model, one
# vector per university document, and cached vectors per profile id.
STORE = {"idf": {}, "universities": [], "profiles": {}}


def tokenize(text: str) -> list:
    return [t for t in TOKEN_RE.findall((text or "").lower()) if len(t) >= 2]


def _num(value, default=0.0) -> float:
    try:
        return float(str(value).replace(",", "").strip())
    except (TypeError, ValueError):
        return default


def _gpa_band(gpa: float) -> str:
    if gpa <= 0:
        return ""
    if gpa >= 3.5 or (gpa > 10 and gpa >= 85):
        return "high gpa strong academics"
    if gpa >= 3.0 or (gpa > 10 and gpa >= 75):
        return "average gpa"
    return "low gpa"


def _as_text(value) -> str:
    if value is None:
        return ""
    if isinstance(value, (list, tuple)):
        return " ".join(str(v) for v in value)
    return str(value)


def build_profile_description(academics: dict, goals: dict, others: dict) -> str:
    """Template text from academics + study goals + tests/scholarship/work
    section, using server-stored key shapes.

    Names and emails are deliberately excluded: proper nouns get huge idf
    weights yet can never overlap a university document. Budget/intake stay
    on-device only (never posted to the server), so they can't feed this text.
    """
    academics = academics or {}
    goals = goals or {}
    others = others or {}
    tests = []
    for key in ("test1", "test2", "test3"):
        num = key[4:]
        t = str(others.get(key) or "").strip()
        s = str(others.get("score" + num) or "").strip()
        if t:
            tests.append(f"{t} {s}".strip())
    gpa = _num(academics.get("cgpa_or_percent"))
    return " ".join(
        [
            f"Prospective {goals.get('degree') or ''} student",
            f"in {goals.get('field_of_study') or ''}.",
            f"Preferred destination {goals.get('preferred_destination') or ''}",
            f"{goals.get('country_priorities') or ''}.",
            f"Academic background {academics.get('education_level') or ''}",
            f"with GPA {academics.get('cgpa_or_percent') or ''}",
            f"graduating {academics.get('graduation_year') or ''}. {_gpa_band(gpa)}.",
            f"Test scores {'; '.join(tests) or 'none'}.",
            f"Scholarship preference {others.get('scholarship_preference') or ''}.",
            f"Post study work preference {others.get('post_study_work_preference') or ''}.",
        ]
    )


def build_university_description(record: dict) -> str:
    """Template text holding a university's admission-requirements data."""
    try:
        blocks = (record.get("USA") or [[]])[0]
    except (AttributeError, IndexError, TypeError):
        return ""
    merged = {}
    for block in blocks:
        if isinstance(block, dict):
            for section in block.values():
                if isinstance(section, dict):
                    merged.update(section)
    courses = merged.get("university_courses_details") or {}
    if isinstance(courses, dict):
        head = " ".join(
            [
                _as_text(courses.get("university_name")),
                _as_text(courses.get("location")),
                _as_text(courses.get("available_courses")),
                _as_text(courses.get("program_duration")),
                _as_text(courses.get("tuition_fees")),
                _as_text(courses.get("cost_of_attendance")),
            ]
        )
        merged.pop("university_courses_details", None)
    else:
        head = _as_text(courses)
    tail = " ".join(_as_text(v) for v in merged.values())
    return f"{head} {tail}"


def _tf(tokens: list) -> dict:
    total = len(tokens) or 1
    counts = Counter(tokens)
    return {t: c / total for t, c in counts.items()}


def fit_idf(documents: list) -> dict:
    n = max(1, len(documents))
    df = Counter()
    for doc in documents:
        df.update(set(tokenize(doc)))
    return {t: math.log((n + 1) / (c + 1)) + 1.0 for t, c in df.items()}


def embed(text: str, idf: dict, default_idf: float) -> dict:
    tf = _tf(tokenize(text))
    return {t: w * idf.get(t, default_idf) for t, w in tf.items() if w > 0}


def cosine(a: dict, b: dict) -> float:
    if not a or not b:
        return 0.0
    dot = sum(w * b.get(t, 0.0) for t, w in a.items())
    na = math.sqrt(sum(w * w for w in a.values()))
    nb = math.sqrt(sum(w * w for w in b.values()))
    if na == 0 or nb == 0:
        return 0.0
    return dot / (na * nb)


def init_university_vectors(documents: list):
    """Embed every university document once at startup into STORE."""
    idf = fit_idf(documents)
    default_idf = math.log(len(documents) + 1) + 1.0 if documents else 1.0
    STORE["idf"] = idf
    STORE["universities"] = [embed(d, idf, default_idf) for d in documents]


def profile_vector(profile_id: int, text: str) -> dict:
    cached = STORE["profiles"].get(profile_id)
    if cached and cached.get("text") == text:
        return cached["vector"]
    default_idf = math.log(len(STORE["universities"]) + 1) + 1.0
    vec = embed(text, STORE["idf"], default_idf)
    STORE["profiles"][profile_id] = {"text": text, "vector": vec, "ts": time.time()}
    return vec


def invalidate_profile(profile_id: int):
    STORE["profiles"].pop(profile_id, None)


def match_profile(text: str, profile_id: int | None = None, threshold: float = MATCH_THRESHOLD) -> list:
    """Cosine similarity of one profile against every university.

    Returns [(university_index, score)] above threshold, best first.
    """
    vec = profile_vector(profile_id, text) if profile_id is not None else embed(
        text, STORE["idf"], math.log(len(STORE["universities"]) + 1) + 1.0
    )
    scored = [
        (i, cosine(vec, uvec)) for i, uvec in enumerate(STORE["universities"])
    ]
    return sorted(
        [(i, s) for i, s in scored if s >= threshold],
        key=lambda kv: kv[1],
        reverse=True,
    )


# ---------------------------------------------------------------------------
# Calibrated fit scoring.
#
# Raw TF-IDF cosine between a short profile and long university documents
# tops out around 0.07 on this corpus (verified live), so an absolute 0.80
# cosine cutoff can never fire. The displayed match percentage is therefore
# a transparent weighted slot fit (destination 30 + field 30 + budget 15 +
# GPA 15 + tests 10 = 100), which genuinely spans 0–100; the TF-IDF cosine
# above is kept as the ordering tiebreak. SLOT_THRESHOLD mirrors the
# requested 0.80 bar on this 0–100 scale.
# ---------------------------------------------------------------------------

SLOT_WEIGHTS = {"destination": 30, "field": 30, "budget": 15, "gpa": 15, "tests": 10}
SLOT_THRESHOLD = 80

AMOUNT_RE = re.compile(r"\$?\s*(\d[\d,]*\.?\d*)")


def _amounts(text) -> list:
    out = []
    for m in AMOUNT_RE.findall(_as_text(text)):
        try:
            out.append(float(m.replace(",", "")))
        except ValueError:
            continue
    return out


def _long_tokens(text) -> list:
    return [t for t in tokenize(text) if len(t) > 3]


# Degree abbreviations mean the same thing ("MS" vs "Master's") but never
# match as raw tokens — normalize both sides before comparing.
DEGREE_SYNONYMS = {
    "master": "masters",
    "masters": "masters",
    "ms": "masters",
    "ma": "masters",
    "msc": "masters",
    "meng": "masters",
    "bachelor": "bachelors",
    "bachelors": "bachelors",
    "bs": "bachelors",
    "ba": "bachelors",
    "bsc": "bachelors",
    "beng": "bachelors",
    "phd": "phd",
    "mba": "mba",
}


def _norm_degree_token(token: str) -> str:
    return DEGREE_SYNONYMS.get(token, token)


def _gpa_to_4scale(value) -> float:
    gpa = _num(value)
    if gpa > 10:
        return gpa / 25.0
    return gpa


def _slot_destination(want: str, hay: str) -> float:
    tokens = _long_tokens(want)
    if not tokens:
        return 50.0
    hay = (hay or "").lower()
    hits = [t for t in tokens if t in hay]
    if not hits:
        return 10.0
    return 100.0 if len(hits) >= 2 or any(len(t) >= 6 for t in hits) else 60.0


def _slot_field(want: str, hay: str) -> float:
    tokens = [_norm_degree_token(t) for t in _long_tokens(want)]
    if not tokens:
        return 50.0
    hay_tokens = {_norm_degree_token(t) for t in tokenize(hay or "")}
    hits = [t for t in tokens if t in hay_tokens or t in (hay or "").lower()]
    if not hits:
        return 10.0
    return round(100.0 * len(hits) / len(tokens), 1)


def _slot_budget(budget_raw, tuition_options: list) -> float:
    budget = _num(budget_raw)
    tuition = [t for t in tuition_options if t >= 1000]
    if budget <= 0 or not tuition:
        return 50.0
    ratio = min(tuition) / budget
    if ratio <= 1.0:
        return 100.0
    if ratio <= 1.2:
        return 70.0
    if ratio <= 1.5:
        return 40.0
    return 15.0


def _slot_gpa(gpa_raw, required_options: list) -> float:
    profile_gpa = _gpa_to_4scale(gpa_raw)
    reqs = [r for r in required_options if 0 < r <= 5.0]
    if profile_gpa <= 0 or not reqs:
        return 50.0
    diff = profile_gpa - min(reqs)
    if diff >= 0:
        return 100.0
    if diff >= -0.3:
        return 70.0
    if diff >= -0.5:
        return 40.0
    return 15.0


def _slot_tests(profile_tests: list, hay: str) -> float:
    names = [str(t or "").strip().lower() for t in (profile_tests or []) if str(t or "").strip()]
    if not names:
        return 50.0
    hay = (hay or "").lower()
    hits = [n for n in names if n in hay]
    if not hits:
        return 15.0
    return round(100.0 * len(hits) / len(names), 1)


def _record_texts(record: dict) -> dict:
    """Pull the structured bits a fit needs out of a USA record."""
    try:
        blocks = (record.get("USA") or [[]])[0]
    except (AttributeError, IndexError, TypeError):
        return {}
    sections = {}
    for block in blocks:
        if isinstance(block, dict):
            for key, section in block.items():
                if isinstance(section, dict):
                    sections[key] = section
    courses = sections.get("university_courses_details") or {}
    if not isinstance(courses, dict):
        courses = {}
    enroll = sections.get("enrollment_requirements") or {}
    if not isinstance(enroll, dict):
        enroll = {}
    info = sections.get("additional_info") or {}
    if not isinstance(info, dict):
        info = {}
    expenses = sections.get("expenses_details") or {}
    if not isinstance(expenses, dict):
        expenses = {}
    course_list = courses.get("available_courses") or []
    if not isinstance(course_list, list):
        course_list = [course_list]
    tuition_text = _as_text(courses.get("tuition_fees")) or _as_text(courses.get("cost_of_attendance"))
    req_text = " ".join(
        [
            _as_text(enroll.get("admission_requirements")),
            _as_text(enroll.get("academic_or_gpa_requirements")),
            _as_text(enroll.get("language_requirements")),
            _as_text(enroll.get("required_tests")),
            _as_text(enroll.get("application_requirements_and_documents")),
        ]
    )
    return {
        "name": _as_text(courses.get("university_name")),
        "location": _as_text(courses.get("location")),
        "courses": course_list,
        "tuition_text": tuition_text,
        "req_text": req_text,
        "scholarship_text": _as_text(info.get("scholarships_and_aids")),
    }


def compute_fit(academics: dict, goals: dict, others: dict, record: dict) -> dict:
    """Weighted slot fit (0–100 per slot) between server-shaped profile dicts
    and one university record. Weights: destination 30 + field 30 + budget
    15 + GPA 15 + tests 10 = 100.
    """
    academics = academics or {}
    goals = goals or {}
    others = others or {}
    t = _record_texts(record)
    # All rows in this dataset are US universities; make the country matchable.
    hay_geo = f"{t.get('name', '')} {t.get('location', '')} united states of america usa"
    hay_courses = " ".join([_as_text(c) for c in t.get("courses", [])] + [t.get("req_text", "")])
    dest = _slot_destination(
        f"{goals.get('preferred_destination', '')} {goals.get('country_priorities', '')}",
        hay_geo,
    )
    field = _slot_field(
        f"{goals.get('degree', '')} {goals.get('field_of_study', '')}", hay_courses
    )
    budget = _slot_budget(others.get("budget"), _amounts(t.get("tuition_text", "")))
    gpa = _slot_gpa(academics.get("cgpa_or_percent"), _amounts(t.get("req_text", "")))
    tests = _slot_tests(
        [others.get("test1"), others.get("test2"), others.get("test3")],
        t.get("req_text", ""),
    )
    slots = {"destination": dest, "field": field, "budget": budget, "gpa": gpa, "tests": tests}
    total = round(
        sum(slots[k] * SLOT_WEIGHTS[k] for k in slots) / sum(SLOT_WEIGHTS.values()), 1
    )
    return {"slots": slots, "total": total}
