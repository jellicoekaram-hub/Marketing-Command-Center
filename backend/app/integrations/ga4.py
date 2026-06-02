"""
Google Analytics 4 Data API integration.
Gracefully degrades if GA4_PROPERTY_ID or credentials not set.
"""
from __future__ import annotations

import logging
from typing import Optional

from app.config import get_settings

logger = logging.getLogger(__name__)


async def get_conversion_events(
    property_id: Optional[str] = None,
    date_range: Optional[dict] = None,
) -> list[dict]:
    """
    Fetch conversion events from GA4.

    Args:
        property_id: GA4 property ID (overrides env var if given)
        date_range: {"startDate": "30daysAgo", "endDate": "today"}
    """
    settings = get_settings()
    pid = property_id or settings.GA4_PROPERTY_ID
    if not pid or not settings.GOOGLE_APPLICATION_CREDENTIALS:
        logger.debug("GA4 credentials not set — returning empty conversion data")
        return []

    date_range = date_range or {"startDate": "30daysAgo", "endDate": "today"}

    try:
        from google.analytics.data_v1beta import BetaAnalyticsDataClient  # type: ignore
        from google.analytics.data_v1beta.types import (  # type: ignore
            DateRange,
            Dimension,
            Metric,
            RunReportRequest,
        )

        client = BetaAnalyticsDataClient()
        request = RunReportRequest(
            property=f"properties/{pid}",
            dimensions=[Dimension(name="eventName"), Dimension(name="date")],
            metrics=[Metric(name="eventCount"), Metric(name="conversions")],
            date_ranges=[DateRange(**date_range)],
        )
        response = client.run_report(request)
        results = []
        for row in response.rows:
            results.append(
                {
                    "event_name": row.dimension_values[0].value,
                    "date": row.dimension_values[1].value,
                    "event_count": int(row.metric_values[0].value),
                    "conversions": float(row.metric_values[1].value),
                }
            )
        return results
    except Exception as exc:
        logger.warning("GA4 conversion fetch failed: %s", exc)
        return []
