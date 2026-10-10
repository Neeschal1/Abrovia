from fastapi import APIRouter, status, Query
from fastapi.responses import JSONResponse
from env_config import Config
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
