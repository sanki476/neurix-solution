"""Neurix Solutions — FastAPI backend.

Exposes the public APIs needed by the marketing website plus a minimal
admin scaffold (JWT) for future CMS work. All MongoDB documents are
serialised through Pydantic models — no raw `_id` is ever returned.
"""

from __future__ import annotations

import logging
import os
import uuid
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import List, Optional

import bcrypt
import jwt
from dotenv import load_dotenv
from fastapi import APIRouter, Depends, FastAPI, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, ConfigDict, EmailStr, Field
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

# ──────────────────────────────────────────────────────────────────────────
# Configuration
# ──────────────────────────────────────────────────────────────────────────

mongo_url = os.environ["MONGO_URL"]
db_name = os.environ["DB_NAME"]
client = AsyncIOMotorClient(mongo_url)
db = client[db_name]

JWT_SECRET = os.environ.get("JWT_SECRET", "neurix-dev-secret-change-me")
JWT_ALGO = "HS256"
JWT_EXP_HOURS = 24

ADMIN_EMAIL = os.environ.get("ADMIN_EMAIL", "admin@neurixsolutions.com")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "Neurix@2025")

app = FastAPI(title="Neurix Solutions API", version="1.0.0")
api = APIRouter(prefix="/api")
bearer = HTTPBearer(auto_error=False)

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("neurix")


# ──────────────────────────────────────────────────────────────────────────
# Helpers
# ──────────────────────────────────────────────────────────────────────────

def utcnow_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def new_id() -> str:
    return str(uuid.uuid4())


def make_token(email: str) -> str:
    payload = {
        "sub": email,
        "exp": datetime.now(timezone.utc) + timedelta(hours=JWT_EXP_HOURS),
        "iat": datetime.now(timezone.utc),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGO)


async def require_admin(
    creds: Optional[HTTPAuthorizationCredentials] = Depends(bearer),
) -> str:
    if not creds:
        raise HTTPException(status_code=401, detail="Missing auth token")
    data: dict = {}
    try:
        data = jwt.decode(creds.credentials, JWT_SECRET, algorithms=[JWT_ALGO])
    except jwt.PyJWTError as exc:
        raise HTTPException(status_code=401, detail="Invalid token") from exc
    if data.get("sub") != ADMIN_EMAIL:
        raise HTTPException(status_code=403, detail="Forbidden")
    return data["sub"]


# ──────────────────────────────────────────────────────────────────────────
# Models
# ──────────────────────────────────────────────────────────────────────────


class BaseDoc(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=new_id)
    created_at: str = Field(default_factory=utcnow_iso)


class ContactCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=40)
    company: Optional[str] = Field(default=None, max_length=120)
    service: Optional[str] = Field(default=None, max_length=120)
    budget: Optional[str] = Field(default=None, max_length=60)
    message: str = Field(min_length=10, max_length=4000)


class Contact(BaseDoc, ContactCreate):
    status: str = "new"


class NewsletterCreate(BaseModel):
    email: EmailStr


class Newsletter(BaseDoc, NewsletterCreate):
    pass


class QuoteCreate(BaseModel):
    name: str = Field(min_length=2)
    email: EmailStr
    company: Optional[str] = None
    service: str
    budget: str
    timeline: str
    details: str = Field(min_length=10, max_length=4000)


class Quote(BaseDoc, QuoteCreate):
    status: str = "new"


class CareerCreate(BaseModel):
    name: str = Field(min_length=2)
    email: EmailStr
    role: str
    portfolio: Optional[str] = None
    experience: str
    cover_letter: str = Field(min_length=10, max_length=4000)


class Career(BaseDoc, CareerCreate):
    status: str = "new"


class LoginInput(BaseModel):
    email: EmailStr
    password: str


# ──────────────────────────────────────────────────────────────────────────
# Public endpoints
# ──────────────────────────────────────────────────────────────────────────


@api.get("/")
async def root():
    return {"name": "Neurix Solutions API", "status": "ok", "time": utcnow_iso()}


@api.get("/health")
async def health():
    try:
        await db.command("ping")
        return {"status": "healthy", "db": "connected", "time": utcnow_iso()}
    except Exception as exc:  # noqa: BLE001
        log.exception("health-check failed")
        raise HTTPException(status_code=503, detail=str(exc))


@api.post("/contact", response_model=Contact, status_code=201)
async def create_contact(payload: ContactCreate):
    obj = Contact(**payload.model_dump())
    await db.contacts.insert_one(obj.model_dump())
    log.info("contact lead %s <%s>", obj.name, obj.email)
    return obj


@api.post("/newsletter", response_model=Newsletter, status_code=201)
async def subscribe_newsletter(payload: NewsletterCreate):
    existing = await db.newsletter.find_one({"email": payload.email}, {"_id": 0})
    if existing:
        return Newsletter(**existing)
    obj = Newsletter(**payload.model_dump())
    await db.newsletter.insert_one(obj.model_dump())
    return obj


@api.post("/quote", response_model=Quote, status_code=201)
async def create_quote(payload: QuoteCreate):
    obj = Quote(**payload.model_dump())
    await db.quotes.insert_one(obj.model_dump())
    return obj


@api.post("/career", response_model=Career, status_code=201)
async def create_career(payload: CareerCreate):
    obj = Career(**payload.model_dump())
    await db.careers.insert_one(obj.model_dump())
    return obj


@api.get("/stats")
async def public_stats():
    """Public stats used on the marketing site (counters)."""
    counts = await db.stats.find_one({"_id": "public"}) or {}
    return {
        "projects_delivered": counts.get("projects_delivered", 120),
        "happy_clients": counts.get("happy_clients", 85),
        "team_members": counts.get("team_members", 14),
        "countries_served": counts.get("countries_served", 12),
        "years_experience": counts.get("years_experience", 6),
        "uptime": counts.get("uptime", 99.99),
    }


# ──────────────────────────────────────────────────────────────────────────
# Auth + Admin (minimal scaffold)
# ──────────────────────────────────────────────────────────────────────────


@api.post("/auth/login")
async def admin_login(payload: LoginInput):
    """Validate admin credentials against env-stored bcrypt hash (or plain pwd
    if the env value isn't a bcrypt hash)."""
    if payload.email != ADMIN_EMAIL:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    stored = ADMIN_PASSWORD
    ok = False
    if stored.startswith("$2") and len(stored) >= 60:
        try:
            ok = bcrypt.checkpw(payload.password.encode(), stored.encode())
        except ValueError:
            ok = False
    else:
        ok = payload.password == stored
    if not ok:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return {"token": make_token(payload.email), "email": payload.email}


@api.get("/auth/me")
async def admin_me(email: str = Depends(require_admin)):
    return {"email": email, "role": "admin"}


@api.get("/admin/contacts", response_model=List[Contact])
async def list_contacts(_: str = Depends(require_admin)):
    docs = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return [Contact(**d) for d in docs]


@api.get("/admin/quotes", response_model=List[Quote])
async def list_quotes(_: str = Depends(require_admin)):
    docs = await db.quotes.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return [Quote(**d) for d in docs]


@api.get("/admin/newsletter", response_model=List[Newsletter])
async def list_newsletter(_: str = Depends(require_admin)):
    docs = await db.newsletter.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return [Newsletter(**d) for d in docs]


@api.get("/admin/careers", response_model=List[Career])
async def list_careers(_: str = Depends(require_admin)):
    docs = await db.careers.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return [Career(**d) for d in docs]


@api.get("/admin/summary")
async def admin_summary(_: str = Depends(require_admin)):
    return {
        "contacts": await db.contacts.count_documents({}),
        "quotes": await db.quotes.count_documents({}),
        "newsletter": await db.newsletter.count_documents({}),
        "careers": await db.careers.count_documents({}),
    }


# ──────────────────────────────────────────────────────────────────────────
# Wiring
# ──────────────────────────────────────────────────────────────────────────

app.include_router(api)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
