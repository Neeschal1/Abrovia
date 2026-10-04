from fastapi import APIRouter, status
from fastapi.responses import JSONResponse
from env_config import Config
import pandas as pd
import ast

university = APIRouter(prefix="/uni-details", tags=["University"])

df = pd.read_csv(Config.CSV_DATA_URL)

@university.get("/usa-uni/", status_code=status.HTTP_200_OK)
async def get_usa_universities():
    data = []
    data.clear()
    for i in range(0, len(df) - 1):
        record = {
            "USA": [
                [
                    {
                        "university_courses_details": {
                            "university_name": df.iloc[i, 1],
                            "location": df.iloc[i, 2],
                            "university_images": [ast.literal_eval(df.iloc[i, 21])],
                            "available_courses": ast.literal_eval(df.iloc[i, 3]),
                            "program_duration": ast.literal_eval(df.iloc[i, 4]),
                            "tuition_fees": ast.literal_eval(df.iloc[i, 5]),
                            "cost_of_attendance": ast.literal_eval(df.iloc[i, 6]),
                        }
                    },
                    {
                        "expenses_details": {
                            "estimated_living_expenses": df.iloc[i, 7],
                        }
                    },
                    {
                        "enrollment_requirements": {
                            "admission_requirements": ast.literal_eval(df.iloc[i, 8]),
                            "academic_or_gpa_requirements": ast.literal_eval(
                                df.iloc[i, 9]
                            ),
                            "language_requirements": ast.literal_eval(df.iloc[i, 10]),
                            "required_tests": ast.literal_eval(df.iloc[i, 11]),
                            "application_requirements_and_documents": ast.literal_eval(
                                df.iloc[i, 12]
                            ),
                            "application_deadlines_and_intakes": ast.literal_eval(
                                df.iloc[i, 13]
                            ),
                            "application_fees": ast.literal_eval(df.iloc[i, 14]),
                            "proof_of_financial_support": ast.literal_eval(
                                df.iloc[i, 20]
                            ),
                        }
                    },
                    {
                        "additional_info": {
                            "scholarships_and_aids": ast.literal_eval(df.iloc[i, 15]),
                            "opportunities": ast.literal_eval(df.iloc[i, 16]),
                            "housing_and_accomodation": ast.literal_eval(
                                df.iloc[i, 17]
                            ),
                            "insurances": df.iloc[i, 18],
                            "acceptable_international_students": ast.literal_eval(
                                df.iloc[i, 19]
                            ),
                            "redirect_link": df.iloc[i, 22],
                        }
                    },
                ]
            ]
        }
        data.append(record)
    return JSONResponse(status_code=status.HTTP_200_OK, content={"message": "data fetched successfully :)", "data": data},)
