"""
Apify integration — pulls competitor ads from Google Ads Transparency Center
and Meta Ad Library, and scrapes landing pages.

Gracefully returns empty list if APIFY_TOKEN is not configured.
"""
from __future__ import annotations

import logging

import httpx

from app.config import get_settings

logger = logging.getLogger(__name__)


async def scrape_google_ads_transparency(
    domains: list[str],
    region: str = "AE",
    max_items: int = 50,
) -> list[dict]:
    """Pull competitor ads from Google Ads Transparency Center via Apify actor."""
    settings = get_settings()
    if not settings.APIFY_TOKEN:
        logger.debug("APIFY_TOKEN not set — skipping Google Ads Transparency scrape")
        return []

    url = (
        f"https://api.apify.com/v2/acts/{settings.APIFY_GOOGLE_ADS_ACTOR}"
        "/run-sync-get-dataset-items"
    )
    payload = {"domains": domains, "region": region, "maxItems": max_items}
    try:
        async with httpx.AsyncClient(timeout=120) as client:
            r = await client.post(
                url, json=payload, params={"token": settings.APIFY_TOKEN}
            )
            r.raise_for_status()
            return r.json()
    except Exception as exc:
        logger.warning("Google Ads Transparency scrape failed: %s", exc)
        return []


async def scrape_meta_ad_library(
    advertiser_names: list[str],
    country: str = "AE",
    max_items: int = 50,
) -> list[dict]:
    """Pull competitor ads from Meta Ad Library via Apify actor."""
    settings = get_settings()
    if not settings.APIFY_TOKEN:
        logger.debug("APIFY_TOKEN not set — skipping Meta Ad Library scrape")
        return []

    url = (
        f"https://api.apify.com/v2/acts/{settings.APIFY_META_ADS_ACTOR}"
        "/run-sync-get-dataset-items"
    )
    payload = {
        "advertiserNames": advertiser_names,
        "country": country,
        "maxItems": max_items,
    }
    try:
        async with httpx.AsyncClient(timeout=120) as client:
            r = await client.post(
                url, json=payload, params={"token": settings.APIFY_TOKEN}
            )
            r.raise_for_status()
            return r.json()
    except Exception as exc:
        logger.warning("Meta Ad Library scrape failed: %s", exc)
        return []


async def scrape_landing_pages(urls: list[str]) -> list[dict]:
    """Scrape competitor landing pages for offer analysis via Apify web scraper."""
    settings = get_settings()
    if not settings.APIFY_TOKEN:
        logger.debug("APIFY_TOKEN not set — skipping landing page scrape")
        return []

    url = (
        f"https://api.apify.com/v2/acts/{settings.APIFY_WEB_SCRAPER_ACTOR}"
        "/run-sync-get-dataset-items"
    )
    payload = {
        "startUrls": [{"url": u} for u in urls],
        "maxCrawlingDepth": 0,
        "maxPagesPerCrawl": len(urls),
    }
    try:
        async with httpx.AsyncClient(timeout=180) as client:
            r = await client.post(
                url, json=payload, params={"token": settings.APIFY_TOKEN}
            )
            r.raise_for_status()
            return r.json()
    except Exception as exc:
        logger.warning("Landing page scrape failed: %s", exc)
        return []
