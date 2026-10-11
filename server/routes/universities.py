from fastapi import APIRouter, status, Query, Request, HTTPException
from fastapi.responses import JSONResponse
from env_config import Config
from core.database import db_dependencies
from core.matching import (
    STORE,
    build_university_description,
    init_university_vectors,
)
import ast

university = APIRouter(prefix="/uni-details", tags=["University"])

# Pre-parse the CSV once at startup instead of re-running iloc +
# ast.literal_eval over every row on every request. The parsed payload is
# immutable and shared read-only across threads/workers.
_UNIVERSITY_DATA: list = []
_LOAD_ERROR: str | None = None


def _safe_eval(value, default=None):
    if value is None:
        return default
    if isinstance(value, (list, dict)):
        return value
    try:
        return ast.literal_eval(value)
    except (ValueError, SyntaxError, TypeError, MemoryError):
        return default


def _load_university_data() -> list:
    global _LOAD_ERROR
    try:
        import pandas as pd

        df = pd.read_csv(Config.CSV_DATA_URL)
    except Exception as e:  # missing CSV / network / bad config
        _LOAD_ERROR = str(e)
        return []
    data = []
    # NOTE: keep original loop bound (len - 1) to preserve response shape.
    for i in range(0, len(df) - 1):
        try:
            row = df.iloc[i]
        except Exception:
            continue
        record = {
            "USA": [
                [
                    {
                        "university_courses_details": {
                            "university_name": row.iloc[1],
                            "location": row.iloc[2],
                            "university_images": [_safe_eval(row.iloc[21], [])],
                            "available_courses": _safe_eval(row.iloc[3], []),
                            "program_duration": _safe_eval(row.iloc[4], []),
                            "tuition_fees": _safe_eval(row.iloc[5], []),
                            "cost_of_attendance": _safe_eval(row.iloc[6], []),
                        }
                    },
                    {
                        "expenses_details": {
                            "estimated_living_expenses": row.iloc[7],
                        }
                    },
                    {
                        "enrollment_requirements": {
                            "admission_requirements": _safe_eval(row.iloc[8], []),
                            "academic_or_gpa_requirements": _safe_eval(
                                row.iloc[9], []
                            ),
                            "language_requirements": _safe_eval(row.iloc[10], []),
                            "required_tests": _safe_eval(row.iloc[11], []),
                            "application_requirements_and_documents": _safe_eval(
                                row.iloc[12], []
                            ),
                            "application_deadlines_and_intakes": _safe_eval(
                                row.iloc[13], []
                            ),
                            "application_fees": _safe_eval(row.iloc[14], []),
                            "proof_of_financial_support": _safe_eval(
                                row.iloc[20], []
                            ),
                        }
                    },
                    {
                        "additional_info": {
                            "scholarships_and_aids": _safe_eval(row.iloc[15], []),
                            "opportunities": _safe_eval(row.iloc[16], []),
                            "housing_and_accomodation": _safe_eval(
                                row.iloc[17], []
                            ),
                            "insurances": row.iloc[18],
                            "acceptable_international_students": _safe_eval(
                                row.iloc[19], []
                            ),
                            "redirect_link": row.iloc[22],
                        }
                    },
                ]
            ]
        }
        data.append(record)
    return data


_UNIVERSITY_DATA = _load_university_data()

# Embed every university description once at startup (TF-IDF vectors held in
# the matching module's single STORE variable).
init_university_vectors([build_university_description(r) for r in _UNIVERSITY_DATA])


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


@university.get("/usa-uni/{index}", status_code=status.HTTP_200_OK)
def get_usa_university(index: int):
    # Stable-enough detail address: the CSV position. Clients use "csv-{index}".
    if index < 0 or index >= len(_UNIVERSITY_DATA):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="University not found.")
    return JSONResponse(
        status_code=status.HTTP_200_OK,
        content={"message": "University retrieved.", "data": _UNIVERSITY_DATA[index], "index": index, "total": len(_UNIVERSITY_DATA)},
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
    scored = []
    for idx, record in enumerate(_UNIVERSITY_DATA):
        fit = compute_fit(prof.get("academics") or {}, prof.get("goals") or {}, prof.get("other") or {}, record)
        sem = 0.0
        try:
            sem = cosine(vec, STORE["universities"][idx])
        except (IndexError, KeyError):
            pass
        scored.append((idx, fit, sem))
    scored.sort(key=lambda kv: (kv[1]["total"], kv[2]), reverse=True)

    strong = [s for s in scored if s[1]["total"] >= SLOT_THRESHOLD]
    if strong:
        picked, stretched, message = strong, False, "Matches retrieved."
    else:
        # Honest fallback: nothing clears the 80 bar (e.g. a non-USA goal
        # against this USA-only catalog), so show the closest fits above 50
        # and say so — instead of an empty screen hiding real scores.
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
                "index": idx,
                "university": _UNIVERSITY_DATA[idx],
            }
            for idx, fit, sem in picked
        ],
    }
