from functools import lru_cache
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # Database
    DATABASE_URL: str = ""
    SUPABASE_URL: str = ""
    SUPABASE_KEY: str = ""

    # AI
    ANTHROPIC_API_KEY: str = ""
    ANTHROPIC_MODEL: str = "claude-sonnet-4-6"

    # Research/Scraping
    APIFY_TOKEN: str = ""
    APIFY_GOOGLE_ADS_ACTOR: str = "apify/google-ads-transparency-center"
    APIFY_META_ADS_ACTOR: str = "apify/meta-ad-library-scraper"
    APIFY_WEB_SCRAPER_ACTOR: str = "apify/web-scraper"

    # Google Ads
    GOOGLE_ADS_DEVELOPER_TOKEN: str = ""
    GOOGLE_ADS_CLIENT_ID: str = ""
    GOOGLE_ADS_CLIENT_SECRET: str = ""
    GOOGLE_ADS_REFRESH_TOKEN: str = ""
    GOOGLE_ADS_LOGIN_CUSTOMER_ID: str = ""

    # Meta
    META_TOKEN: str = ""
    META_AD_ACCOUNT_ID: str = ""
    META_APP_ID: str = ""
    META_APP_SECRET: str = ""

    # GA4
    GA4_PROPERTY_ID: str = ""
    GOOGLE_APPLICATION_CREDENTIALS: str = ""

    # CRM
    CRM_PROVIDER: str = "hubspot"
    CRM_TOKEN: str = ""

    # App
    CORS_ORIGINS: str = "*"
    LOG_LEVEL: str = "INFO"

    class Config:
        env_file = ".env"


@lru_cache()
def get_settings() -> Settings:
    return Settings()
