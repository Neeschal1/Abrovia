from fastapi import FastAPI, status
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from env_config import Config
import ast

app = FastAPI()
data = []
df = pd.read_csv(Config.CSV_DATA_URL)

raw_origins = Config.ALLOWED_ORIGINS
if raw_origins:
    origins = [o.strip() for o in raw_origins.split(",") if o.strip()]
else:
    origins = [
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "https://abrovia-brown.vercel.app/",
        "abrovia-brown.vercel.app/",
    ]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https://.*\.vercel\.app|http://localhost:\d+|https://.*",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/uni-details")
async def read_root():
    data.clear()
    for i in range(0, len(df)-1):
        record = {
            "USA": [
                [{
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
                        "academic_or_gpa_requirements": ast.literal_eval(df.iloc[i, 9]),
                        "language_requirements": ast.literal_eval(df.iloc[i, 10]),
                        "required_tests": ast.literal_eval(df.iloc[i, 11]),
                        "application_requirements_and_documents": ast.literal_eval(
                            df.iloc[i, 12]
                        ),
                        "application_deadlines_and_intakes": ast.literal_eval(
                            df.iloc[i, 13]
                        ),
                        "application_fees": ast.literal_eval(df.iloc[i, 14]),
                        "proof_of_financial_support": ast.literal_eval(df.iloc[i, 20]),
                    }
                },
                {
                    "additional_info": {
                        "scholarships_and_aids": ast.literal_eval(df.iloc[i, 15]),
                        "opportunities": ast.literal_eval(df.iloc[i, 16]),
                        "housing_and_accomodation": ast.literal_eval(df.iloc[i, 17]),
                        "insurances": df.iloc[i, 18],
                        "acceptable_international_students": ast.literal_eval(
                            df.iloc[i, 19]
                        ),
                        "redirect_link": df.iloc[i, 22]
                    }
                }]
            ]
        }
        data.append(record)
    return JSONResponse(
        status_code=status.HTTP_200_OK,
        content={"message": "data fetched successfully :)", "data": data},
    )
