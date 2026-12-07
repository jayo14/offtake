from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings

app = FastAPI(
    title="Offtake API",
    version="0.1.0",
    description="Automated ISO 50001 RECP Factory Diagnostics & R&D Matchmaking Engine",
)

origins = [origin.strip() for origin in settings.cors_origins.split(",") if origin.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/v1/health")
def health_check() -> dict[str, str]:
    """Service and engine readiness check."""
    return {"status": "ok", "service": settings.app_name}
