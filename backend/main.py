from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings

from app.routers import auth, resume, skill_gap, roadmap, interview, document, recommendation, chat, dashboard




from app.core.database import get_mongo_db
import pymongo

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Enterprise Multi-Agent Career Copilot Platform",
    version="1.0.0",
)

@app.on_event("startup")
def startup_db_client():
    try:
        db = get_mongo_db()
        db.users.create_index([("email", pymongo.ASCENDING)], unique=True)
    except Exception as e:
        print(f"[WARN] Startup DB index check non-critical warning: {e}")

# CORS configuration
origins = settings.get_cors_origins()

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https://.*\.vercel\.app",  # Support all Vercel deployment subdomains and previews
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router, prefix=settings.API_V1_STR)
app.include_router(resume.router, prefix=settings.API_V1_STR)
app.include_router(skill_gap.router, prefix=settings.API_V1_STR)
app.include_router(roadmap.router, prefix=settings.API_V1_STR)
app.include_router(interview.router, prefix=settings.API_V1_STR)
app.include_router(document.router, prefix=settings.API_V1_STR)
app.include_router(recommendation.router, prefix=settings.API_V1_STR)
app.include_router(chat.router, prefix=settings.API_V1_STR)
app.include_router(dashboard.router, prefix=settings.API_V1_STR)

@app.get("/")
def read_root():
    return {
        "message": "Welcome to CareerPilot AI API Gateway",
        "status": "Online",
        "docs": "/docs"
    }

@app.get("/health")
def health_check():
    """Liveness / Readiness probe for Render deployment."""
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "ai_provider": settings.AI_PROVIDER
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
