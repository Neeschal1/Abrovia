import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY=os.getenv('SECRET_KEY')
    ENVIRONMENT_STATE=os.getenv("ENVIRONMENT_STATE")
    
    CSV_DATA_URL=os.getenv('CSV_DATA_URL')
    ALLOWED_ORIGINS=os.getenv('ALLOWED_ORIGINS')