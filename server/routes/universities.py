from fastapi import APIRouter, status, Query, Request, HTTPException
from fastapi.responses import JSONResponse
from env_config import Config
from core.database import db_dependencies
from core.matching import (
    STORE,
    build_university_description,
    init_university_vectors,
    precompute_university_atoms,
)
import json
import math

university = APIRouter(prefix="/uni-details", tags=["University"])

# Live catalog: the research CSV (flat schema, stable integer ids).
# Falls back to the bundled URL when CSV_DATA_URL is unset so fresh hosts
# work with zero config; override CSV_DATA_URL to point at a new file and
# the section + matching follow with no code changes.
DEFAULT_CSV_URL = "https://raw.githubusercontent.com/Neeschal1/Pandas/refs/heads/main/universityDetails/research.csv"

# Pre-parsed once at startup; immutable and shared read-only across
# threads/workers.
_UNIVERSITY_DATA: list = []
_UNIVERSITY_BY_ID: dict = {}
_LOAD_ERROR: str | None = None


def _str(value) -> str:
    if value is None:
        return ""
    try:
        if isinstance(value, float) and math.isnan(value):
            return ""
    except (TypeError, ValueError):
        pass
    return str(value).strip()


def _num(value):
    try:
        if value is None:
            return None
        if isinstance(value, float) and math.isnan(value):
            return None
        return float(value)
    except (TypeError, ValueError):
        return None


def _split_list(value) -> list:
    text = _str(value)
    if not text:
        return []
    if text.startswith("["):
        try:
            parsed = json.loads(text)
            if isinstance(parsed, list):
                return parsed
        except (ValueError, TypeError):
            pass
    return [part.strip() for part in text.split("|") if part.strip()]


def _parse_json(value, default=None):
    text = _str(value)
    if not text:
        return default if default is not None else []
    try:
        parsed = json.loads(text)
        return parsed
    except (ValueError, TypeError):
        return default if default is not None else []


def _json_or_raw(value):
    """Parse JSON arrays/objects in a cell; leave plain text untouched."""
    text = _str(value)
    if not text:
        return ""
    stripped = text.strip()
    if stripped.startswith("[") or stripped.startswith("{"):
        try:
            return json.loads(stripped)
        except (ValueError, TypeError):
            pass
    return text


def _clean_record(row) -> dict:
    uid = _num(row.get("id"))
    return {
        "id": int(uid) if uid is not None else 0,
        "name": _str(row.get("name")),
        "country": _str(row.get("country")),
        "countryFlag": _str(row.get("countryFlag")),
        "city": _str(row.get("city")),
        "location": _str(row.get("location")),
        "image": _str(row.get("image")),
        "tagline": _str(row.get("tagline")),
        "description": _str(row.get("description")),
        "programs": _split_list(row.get("programs")),
        "domains": _split_list(row.get("domains")),
        "teachingLanguages": _split_list(row.get("teachingLanguages")) or ["English"],
        "durationUndergraduate": _str(row.get("durationUndergraduate")),
        "durationGraduate": _str(row.get("durationGraduate")),
        "tuitionUSD": _num(row.get("tuitionUSD")),
        "livingUSD": _num(row.get("livingUSD")),
        "appFeeUSD": _num(row.get("appFeeUSD")),
        "tuitionFees": _json_or_raw(row.get("tuitionFees")),
        "livingExpenses": _json_or_raw(row.get("livingExpenses")),
        "applicationFee": _json_or_raw(row.get("applicationFee")),
        "totalCost": _json_or_raw(row.get("totalCost")),
        "admissionRequirements": _split_list(row.get("admissionRequirements")),
        "gpaRequirements": _str(row.get("gpaRequirements")),
        "englishRequirements": _parse_json(row.get("englishRequirements")),
        "requiredTests": _str(row.get("requiredTests")),
        "applicationDocs": _split_list(row.get("applicationDocs")),
        "deadlines": _parse_json(row.get("deadlines")),
        "scholarships": _parse_json(row.get("scholarships")),
        "internships": _str(row.get("internships")),
        "housing": _str(row.get("housing")),
        "healthInsurance": _str(row.get("healthInsurance")),
        "internationalInfo": _str(row.get("internationalInfo")),
        "i20Info": _str(row.get("i20Info")),
        "website": _str(row.get("website")),
        "applyLink": _str(row.get("applyLink")),
        "matchScore": _num(row.get("matchScore")),
        "rating": _num(row.get("rating")),
    }


def _load_university_data() -> list:
    global _LOAD_ERROR
    try:
        import pandas as pd

        df = pd.read_csv((Config.CSV_DATA_URL or "").strip() or DEFAULT_CSV_URL)
    except Exception as e:  # missing CSV / network / bad config
        _LOAD_ERROR = str(e)
        return []
    data = []
    for _, row in df.iterrows():
        try:
            record = _clean_record(row.to_dict())
        except Exception:
            continue
        if not record["id"] or not record["name"]:
            continue
        data.append(record)
    return data


_UNIVERSITY_DATA = _load_university_data()
_UNIVERSITY_BY_ID = {r["id"]: r for r in _UNIVERSITY_DATA}

# Embed every university description once at startup (TF-IDF vectors held in
# the matching module's single STORE variable).
init_university_vectors([build_university_description(r) for r in _UNIVERSITY_DATA])
# Parse every record's match atoms once too, so per-request scoring is cheap.
precompute_university_atoms(_UNIVERSITY_DATA)


@university.get("/usa-uni/", status_code=status.HTTP_200_OK)
def get_usa_universities(
    limit: int = Query(default=0, ge=0, le=500, description="0 = all (legacy)"),
    offset: int = Query(default=0, ge=0),
):
    # NOTE: sync def (not async) — FastAPI offloads to threadpool so the
    # event loop stays free for parallel clients.
    total = len(_UNIVERSITY_DATA)
    if limit and limit > 0:
        page = _UNIVERSITY_DATA[offset : offset + limit]
    else:
        page = _UNIVERSITY_DATA
    body = {"message": "data fetched successfully :)", "data": page, "total": total}
    if _LOAD_ERROR and total == 0:
        body["warning"] = "University dataset failed to load at startup."
    # Cacheable for a day; clients + CDN avoid refetching this large payload.
    return JSONResponse(
        status_code=status.HTTP_200_OK,
        content=body,
        headers={"Cache-Control": "public, max-age=86400"},
    )


@university.get("/usa-uni/{uni_id}", status_code=status.HTTP_200_OK)
def get_usa_university(uni_id: int):
    # Stable detail address from the CSV's own id column.
    record = _UNIVERSITY_BY_ID.get(uni_id)
    if not record:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="University not found.")
    return JSONResponse(
        status_code=status.HTTP_200_OK,
        content={"message": "University retrieved.", "data": record, "total": len(_UNIVERSITY_DATA)},
        headers={"Cache-Control": "public, max-age=86400"},
    )


@university.get("/matches", status_code=status.HTTP_200_OK)
def match_universities(db: db_dependencies, request: Request):
    """Profile-to-university similarity for the Matches section.

    Each university is scored 0–100 across five transparent slots
    (destination 30, field 30, budget 15, GPA 15, tests 10); only
    universities at or above SLOT_THRESHOLD (80) are sent, best first, with
    the similarity percent plus the complete university record. The stored
    TF-IDF embedding cosine breaks ties.
    """
    from routes.profile import get_current_user_id, refresh_profile_description, serialize_profile
    from models.profile import UserProfile as UserProfileDB
    from models.profiledesc import ProfileDescription as ProfileDescriptionDB
    from core.matching import compute_fit, cosine, profile_vector, SLOT_THRESHOLD

    user_id = get_current_user_id(request, db)
    profile = db.query(UserProfileDB).filter(UserProfileDB.user_id == user_id).first()
    if not profile:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile not found. Create one first.")

    row = db.query(ProfileDescriptionDB).filter(ProfileDescriptionDB.profile_id == profile.id).first()
    text = row.profile_description if row else refresh_profile_description(db, profile.id)
    if not (text or "").strip():
        return {"message": "Complete your profile for matches.", "data": [], "count": 0}

    prof = serialize_profile(db, profile)
    academics = prof.get("academics") or {}
    goals = prof.get("goals") or {}
    other = prof.get("other") or {}
    has_signal = any(
        [
            academics.get("education_level"),
            academics.get("cgpa_or_percent"),
            goals.get("preferred_destination"),
            goals.get("degree"),
            goals.get("field_of_study"),
            goals.get("country_priorities"),
            other.get("budget"),
            other.get("test1"),
            other.get("test2"),
            other.get("test3"),
        ]
    )
    if not has_signal:
        return {
            "message": "Save your profile first — matches need your goals, GPA, tests or budget.",
            "threshold": SLOT_THRESHOLD,
            "stretched": False,
            "count": 0,
            "data": [],
        }
    vec = profile_vector(profile.id, text)
    atoms = STORE.get("atoms") or []
    scored = []
    for pos, record in enumerate(_UNIVERSITY_DATA):
        pre = atoms[pos] if pos < len(atoms) else None
        fit = compute_fit(prof.get("academics") or {}, prof.get("goals") or {}, prof.get("other") or {}, record, pre)
        sem = 0.0
        try:
            sem = cosine(vec, STORE["universities"][pos])
        except (IndexError, KeyError):
            pass
        scored.append((record["id"], fit, sem))
    scored.sort(key=lambda kv: (kv[1]["total"], kv[2]), reverse=True)

    strong = [s for s in scored if s[1]["total"] >= SLOT_THRESHOLD]
    if strong:
        picked, stretched, message = strong, False, "Matches retrieved."
    else:
        # Honest fallback: nothing clears the 80 bar, so show the closest
        # fits above 50 and say so — instead of an empty screen hiding
        # real scores.
        picked = [s for s in scored if s[1]["total"] >= 50]
        stretched = True
        message = (
            "No university clears the 80 bar for this profile — "
            "showing the closest fits instead."
        )
    return {
        "message": message,
        "threshold": SLOT_THRESHOLD,
        "stretched": stretched,
        "count": len(picked),
        "data": [
            {
                "similarity_percent": fit["total"],
                "scores": fit["slots"],
                "semantic_score": round(sem * 100, 1),
                "id": uid,
                "university": _UNIVERSITY_BY_ID[uid],
            }
            for uid, fit, sem in picked
        ],
    }
