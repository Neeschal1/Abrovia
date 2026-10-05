import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY=os.getenv('SECRET_KEY')
    ENVIRONMENT_STATE=os.getenv("ENVIRONMENT_STATE")
    ALLOWED_ORIGINS=os.getenv('ALLOWED_ORIGINS')
    
    DB_USERNAME=os.getenv('DB_USERNAME')
    DB_PASSWORD=os.getenv('DB_PASSWORD')
    DB_HOST=os.getenv('DB_HOST')
    DB_PORT=os.getenv('DB_PORT')
    DB_NAME=os.getenv('DB_NAME')
    
    HASH_ALGORITHM=os.getenv('HASH_ALGORITHM')
    REFRESH_TOKEN_EXPIRY=os.getenv('REFRESH_TOKEN_EXPIRY')
    ACCESS_TOKEN_EXPIRY=os.getenv('ACCESS_TOKEN_EXPIRY')
    ENCRYPTION_KEY=os.getenv('ENCRYPTION_KEY')
    
    CSV_DATA_URL=os.getenv('CSV_DATA_URL')