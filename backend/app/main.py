from __future__ import annotations

import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.routers import (
    approvals,
    assets,
    campaigns,
    documentation,
    governance,
    monitoring,
    optimization,
    research,
)

logging.basicConfig(level=get_settings().LOG_LEVEL)

app = FastAPI(
    title="Marketing Command Center API",
    version="1.0.0",
    description="AI-powered marketing platform for Google & Meta ads",
)

# CORS
settings = get_settings()
origins = settings.CORS_ORIGINS.split(",") if settings.CORS_ORIGINS != "*" else ["*"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(campaigns.router)
app.include_router(research.router)
app.include_router(assets.router)
app.include_router(approvals.router)
app.include_router(monitoring.router)
app.include_router(optimization.router)
app.include_router(governance.router)
app.include_router(documentation.router)


@app.get("/health")
async def health():
    return {"status": "ok", "version": "1.0.0"}
