from pymongo import MongoClient
from app.core.config import settings
from urllib.parse import quote_plus, unquote_plus
import logging

logger = logging.getLogger("careerpilot.database")


def _build_mongo_uri(raw_uri: str) -> str:
    """
    Build a safe MongoDB URI, URL-encoding the password if it contains
    special characters like @, #, %, etc.
    """
    if not raw_uri:
        return "mongodb://localhost:27017"

    raw_uri = str(raw_uri).strip().strip("'").strip('"')

    # If it is a full SRV/Standard URI, parse and properly encode credentials
    if "mongodb+srv://" in raw_uri or "mongodb://" in raw_uri:
        try:
            scheme, rest = raw_uri.split("://", 1)
            if "@" in rest:
                # Use rsplit to handle passwords containing '@'
                cred_part, host_part = rest.rsplit("@", 1)
                if ":" in cred_part:
                    user, password = cred_part.split(":", 1)
                    # Unquote first to prevent double encoding
                    safe_user = quote_plus(unquote_plus(user))
                    safe_password = quote_plus(unquote_plus(password))
                    return f"{scheme}://{safe_user}:{safe_password}@{host_part}"
        except Exception as e:
            logger.warning(f"Could not auto-encode Mongo URI credentials: {e}")

    return raw_uri


# Build the MongoDB client
_mongo_uri = _build_mongo_uri(settings.MONGODB_URI)
logger.info(f"[DB] Initializing MongoDB connection for database: {settings.MONGODB_DB_NAME}")

client = MongoClient(
    _mongo_uri,
    serverSelectionTimeoutMS=5000,
    connectTimeoutMS=5000
)
database = client[settings.MONGODB_DB_NAME]



def get_db():
    """FastAPI dependency that yields the MongoDB database instance."""
    return database


def get_mongo_db():
    """
    Get a fresh reference to the MongoDB database.
    Use this inside SSE streaming generators or background tasks
    where FastAPI's Depends() is not available.
    """
    return database
