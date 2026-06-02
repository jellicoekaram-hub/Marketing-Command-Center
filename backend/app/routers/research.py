from __future__ import annotations

import asyncio
import uuid
from datetime import datetime
from typing import Any

from fastapi import APIRouter, BackgroundTasks, HTTPException

from app.database import _mem_filter, _mem_get, _mem_insert, _mem_update
from app.models.research import Competitor, CompetitorUpdate, ResearchRun

router = APIRouter(prefix="/api/research", tags=["research"])


async def _run_research(run_id: str, campaign_id: str, campaign: dict):
    """Background task: scrape + analyse."""
    from app.integrations import apify, llm

    _mem_update("research_runs", run_id, {"status": "running"})

    try:
        # Pull competitor data
        domains: list[str] = []
        google_results = await apify.scrape_google_ads_transparency(domains)
        meta_results = await apify.scrape_meta_ad_library([campaign.get("product", "")])

        raw_competitors = google_results + meta_results
        sources = []
        if google_results:
            sources.append("Google Ads Transparency")
        if meta_results:
            sources.append("Meta Ad Library")

        # If no real results, use seed mock data
        if not raw_competitors:
            raw_competitors = [
                {
                    "name": "Aldar Properties - Saadiyat Grove",
                    "ad_copy": "Pay 30% in 3 years, own your dream home in Saadiyat...",
                    "type": "Direct",
                    "hook_type": "Payment plan",
                    "similarity": 92,
                    "platforms": ["Meta", "Google"],
                },
                {
                    "name": "Emaar - Creek Harbour",
                    "ad_copy": "Iconic skyline views · Last units available · Book now...",
                    "type": "Direct",
                    "hook_type": "Urgency",
                    "similarity": 86,
                    "platforms": ["Meta"],
                },
            ]
            sources = ["mock"]

        now = datetime.utcnow().isoformat()

        # Upsert competitors
        for c in raw_competitors:
            record = {
                "id": str(uuid.uuid4()),
                "campaign_id": campaign_id,
                "name": c.get("name", "Unknown"),
                "ad_copy": c.get("ad_copy", c.get("adCopy", "")),
                "type": c.get("type", "Direct"),
                "hook_type": c.get("hook_type", c.get("hookType", "Other")),
                "similarity": c.get("similarity", 50),
                "platforms": c.get("platforms", []),
                "first_seen": now,
                "last_seen": now,
                "raw_data": c,
            }
            _mem_insert("competitors", record)

        # AI analysis
        ai_result = await llm.analyze_competitors(raw_competitors, campaign)
        insight = ai_result.get("insight", "")

        _mem_update(
            "research_runs",
            run_id,
            {
                "status": "completed",
                "completed_at": now,
                "sources": sources,
                "competitor_count": len(raw_competitors),
                "ai_insight": insight,
            },
        )
    except Exception as exc:
        _mem_update("research_runs", run_id, {"status": "failed", "ai_insight": str(exc)})


@router.post("/{campaign_id}/run")
async def trigger_research(campaign_id: str, background_tasks: BackgroundTasks):
    from app.database import _mem_get

    campaign = _mem_get("campaigns", campaign_id)
    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")

    run_id = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()
    run = {
        "id": run_id,
        "campaign_id": campaign_id,
        "status": "pending",
        "started_at": now,
        "completed_at": None,
        "sources": [],
        "competitor_count": 0,
        "ai_insight": None,
    }
    _mem_insert("research_runs", run)
    background_tasks.add_task(_run_research, run_id, campaign_id, campaign)
    return {"run_id": run_id, "status": "pending"}


@router.get("/{campaign_id}/status")
async def get_research_status(campaign_id: str):
    runs = _mem_filter("research_runs", campaign_id=campaign_id)
    if not runs:
        return {"status": "not_started", "runs": []}
    latest = sorted(runs, key=lambda r: r.get("started_at", ""), reverse=True)[0]
    return {"status": latest.get("status"), "run": latest}


@router.get("/{campaign_id}/competitors", response_model=list[Competitor])
async def list_competitors(campaign_id: str):
    rows = _mem_filter("competitors", campaign_id=campaign_id)
    return [Competitor(**r) for r in rows]


@router.patch("/{campaign_id}/competitors/{competitor_id}", response_model=Competitor)
async def update_competitor(campaign_id: str, competitor_id: str, data: CompetitorUpdate):
    from app.database import _mem_get

    row = _mem_get("competitors", competitor_id)
    if not row or row.get("campaign_id") != campaign_id:
        raise HTTPException(status_code=404, detail="Competitor not found")
    updates = {k: v.value if hasattr(v, "value") else v for k, v in data.model_dump().items() if v is not None}
    from app.database import _mem_update

    updated = _mem_update("competitors", competitor_id, updates)
    return Competitor(**updated)
