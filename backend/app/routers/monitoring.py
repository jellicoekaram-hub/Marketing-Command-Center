from __future__ import annotations

from fastapi import APIRouter

from app.integrations import google_ads, meta

router = APIRouter(prefix="/api/monitoring", tags=["monitoring"])

_MOCK_CAMPAIGNS = [
    {
        "id": "1",
        "name": "META_LeadGen_ProjectX_AUH",
        "platform": "Meta",
        "spend": "AED 18.4K",
        "spend_raw": 18400,
        "cpl": "AED 132",
        "cpl_raw": 132,
        "qcpl": "AED 298",
        "qcpl_raw": 298,
        "status": "Healthy",
        "ai_rec": "Scale +20%",
        "leads": 139,
        "qualified": 62,
    },
    {
        "id": "2",
        "name": "GOOGLE_Search_ProjectX_DXB",
        "platform": "Google",
        "spend": "AED 22.1K",
        "spend_raw": 22100,
        "cpl": "AED 184",
        "cpl_raw": 184,
        "qcpl": "AED 412",
        "qcpl_raw": 412,
        "status": "Watch",
        "ai_rec": "Add 12 negatives",
        "leads": 120,
        "qualified": 54,
    },
    {
        "id": "3",
        "name": "META_Retarget_ProjectX_UAE",
        "platform": "Meta",
        "spend": "AED 8.7K",
        "spend_raw": 8700,
        "cpl": "AED 142",
        "cpl_raw": 142,
        "qcpl": "AED 322",
        "qcpl_raw": 322,
        "status": "Healthy",
        "ai_rec": "—",
        "leads": 61,
        "qualified": 27,
    },
    {
        "id": "4",
        "name": "GOOGLE_PMax_ProjectX_AUH",
        "platform": "Google",
        "spend": "AED 14.9K",
        "spend_raw": 14900,
        "cpl": "AED 312",
        "cpl_raw": 312,
        "qcpl": "AED 718",
        "qcpl_raw": 718,
        "status": "Critical",
        "ai_rec": "Pause & restructure",
        "leads": 48,
        "qualified": 21,
    },
]

_MOCK_KPIS = [
    {"label": "SPEND", "value": "AED 64.2K", "change": "+12%", "positive": True},
    {"label": "LEADS", "value": "412", "change": "+8%", "positive": True},
    {"label": "QUALIFIED", "value": "186", "change": "+22%", "positive": True},
    {"label": "CPL", "value": "AED 156", "change": "-14%", "positive": True},
    {"label": "QUAL.CPL", "value": "AED 345", "change": "-11%", "positive": True},
    {"label": "PACING", "value": "94%", "change": "on target", "positive": True},
]


@router.get("/campaigns")
async def get_all_campaign_performance():
    google_ids = [c["id"] for c in _MOCK_CAMPAIGNS if c["platform"] == "Google"]
    meta_ids = [c["id"] for c in _MOCK_CAMPAIGNS if c["platform"] == "Meta"]

    google_perf = await google_ads.get_campaign_performance(google_ids)
    meta_perf = await meta.get_campaign_performance(meta_ids)

    # Merge live data over mock fallback
    perf_by_id = {c["id"]: c for c in _MOCK_CAMPAIGNS}
    for row in google_perf + meta_perf:
        cid = row.get("id")
        if cid:
            perf_by_id[cid] = {**perf_by_id.get(cid, {}), **row}

    return list(perf_by_id.values())


@router.get("/campaigns/{campaign_id}")
async def get_campaign_performance(campaign_id: str):
    match = next((c for c in _MOCK_CAMPAIGNS if c["id"] == campaign_id), None)
    if not match:
        return {"error": "not found"}
    return match


@router.get("/kpis")
async def get_kpis():
    return _MOCK_KPIS
