from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str = "postgresql+asyncpg://admin:password@localhost:5432/jec_admissions"
    openai_api_key: str = ""

settings = Settings()

app = FastAPI(
    title="Jeppiaar Engineering College AI Assistant API",
    description="Backend API for the RAG-powered Admissions Assistant",
    version="1.0.0"
)

# Configure CORS for the chat widget to be embedded anywhere
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust this to the specific domain of the college website in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Jeppiaar Engineering College AI Assistant API is running"}

@app.get("/health")
async def health_check():
    return {"status": "ok"}
