"""Backend API tests for Neurix Solutions."""
import os
import uuid

import pytest
import requests

BASE_URL: str = os.environ.get(
    "REACT_APP_BACKEND_URL", "http://localhost:8001"
).rstrip("/")
API: str = f"{BASE_URL}/api"

ADMIN_EMAIL: str = os.environ.get("ADMIN_EMAIL", "admin@neurixsolutions.com")
ADMIN_PASSWORD: str = os.environ.get("ADMIN_PASSWORD", "")


@pytest.fixture(scope="session")
def client() -> requests.Session:
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def admin_token(client: requests.Session) -> str:
    if not ADMIN_PASSWORD:
        pytest.skip("ADMIN_PASSWORD env var not set — skipping admin tests")
    r = client.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    if r.status_code != 200:
        pytest.skip(f"admin login failed: {r.status_code} {r.text}")
    return r.json()["token"]


@pytest.fixture(scope="session")
def auth_client(client: requests.Session, admin_token: str) -> requests.Session:
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json", "Authorization": f"Bearer {admin_token}"})
    return s


# ── Public / health ────────────────────────────────────────────────
class TestPublic:
    def test_root(self, client):
        r = client.get(f"{API}/")
        assert r.status_code == 200
        body = r.json()
        assert body["name"] == "Neurix Solutions API"
        assert body["status"] == "ok"

    def test_health(self, client):
        r = client.get(f"{API}/health")
        assert r.status_code == 200
        body = r.json()
        assert body["status"] == "healthy"
        assert body["db"] == "connected"
        # New flags for graceful no-op scaffolding
        assert "razorpay" in body and body["razorpay"] is False
        assert "resend" in body and body["resend"] is False

    def test_stats(self, client):
        r = client.get(f"{API}/stats")
        assert r.status_code == 200
        body = r.json()
        for k in ["projects_delivered", "happy_clients", "team_members", "countries_served", "years_experience", "uptime"]:
            assert k in body


# ── Contact ────────────────────────────────────────────────────────
class TestContact:
    def test_contact_create_success(self, client):
        email = f"test_contact_{uuid.uuid4().hex[:8]}@example.com"
        payload = {
            "name": "Jane Tester",
            "email": email,
            "message": "Hello, this is a test message of sufficient length.",
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data["name"] == "Jane Tester"
        assert data["email"] == email
        assert "id" in data
        assert "created_at" in data
        # store id for later admin verification on class
        TestContact.created_email = email

    def test_contact_invalid_short_name(self, client):
        r = client.post(f"{API}/contact", json={"name": "A", "email": "x@y.com", "message": "Long enough message"})
        assert r.status_code == 422

    def test_contact_invalid_email(self, client):
        r = client.post(f"{API}/contact", json={"name": "Alice", "email": "not-an-email", "message": "Long enough message"})
        assert r.status_code == 422

    def test_contact_invalid_short_message(self, client):
        r = client.post(f"{API}/contact", json={"name": "Alice", "email": "alice@example.com", "message": "short"})
        assert r.status_code == 422


# ── Newsletter (idempotent) ────────────────────────────────────────
class TestNewsletter:
    def test_newsletter_idempotent(self, client):
        email = f"news_{uuid.uuid4().hex[:8]}@example.com"
        r1 = client.post(f"{API}/newsletter", json={"email": email})
        assert r1.status_code == 201, r1.text
        id1 = r1.json()["id"]
        r2 = client.post(f"{API}/newsletter", json={"email": email})
        assert r2.status_code == 201
        id2 = r2.json()["id"]
        assert id1 == id2  # same record returned

    def test_newsletter_invalid_email(self, client):
        r = client.post(f"{API}/newsletter", json={"email": "bad"})
        assert r.status_code == 422


# ── Quote ──────────────────────────────────────────────────────────
class TestQuote:
    def test_quote_create(self, client):
        payload = {
            "name": "Quote Tester",
            "email": f"q_{uuid.uuid4().hex[:8]}@example.com",
            "service": "Web App",
            "budget": "$25k-50k",
            "timeline": "2-3 months",
            "details": "Looking for a custom dashboard solution.",
        }
        r = client.post(f"{API}/quote", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data["service"] == "Web App"
        assert "id" in data


# ── Career ─────────────────────────────────────────────────────────
class TestCareer:
    def test_career_create(self, client):
        payload = {
            "name": "Career Tester",
            "email": f"c_{uuid.uuid4().hex[:8]}@example.com",
            "role": "Senior Engineer",
            "experience": "5+ years",
            "cover_letter": "I am very interested in joining your team because of XYZ.",
        }
        r = client.post(f"{API}/career", json=payload)
        assert r.status_code == 201, r.text
        assert r.json()["role"] == "Senior Engineer"


# ── Auth ───────────────────────────────────────────────────────────
class TestAuth:
    def test_login_success(self, client):
        r = client.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
        assert r.status_code == 200, r.text
        body = r.json()
        assert "token" in body and len(body["token"]) > 10

    def test_login_wrong_password(self, client):
        r = client.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": "wrongpass"})
        assert r.status_code == 401

    def test_login_wrong_email(self, client):
        r = client.post(f"{API}/auth/login", json={"email": "nobody@example.com", "password": ADMIN_PASSWORD})
        assert r.status_code == 401


# ── Admin endpoints ────────────────────────────────────────────────
class TestAdmin:
    def test_admin_contacts_unauthorized(self, client):
        r = client.get(f"{API}/admin/contacts")
        assert r.status_code == 401

    def test_admin_contacts_with_token(self, auth_client, client):
        # First create a known contact
        email = f"admin_check_{uuid.uuid4().hex[:8]}@example.com"
        c = client.post(
            f"{API}/contact",
            json={"name": "Admin Verify", "email": email, "message": "Looking for verification of pipeline."},
        )
        assert c.status_code == 201
        r = auth_client.get(f"{API}/admin/contacts")
        assert r.status_code == 200, r.text
        data = r.json()
        assert isinstance(data, list)
        emails = [c.get("email") for c in data]
        assert email in emails

    def test_admin_summary(self, auth_client):
        r = auth_client.get(f"{API}/admin/summary")
        assert r.status_code == 200
        body = r.json()
        for k in ["contacts", "quotes", "newsletter", "careers", "payments"]:
            assert k in body and isinstance(body[k], int)

    def test_admin_payments_listing(self, auth_client):
        r = auth_client.get(f"{API}/admin/payments")
        assert r.status_code == 200
        assert isinstance(r.json(), list)


# ── Razorpay payments scaffold (no keys -> graceful no-op) ─────────
class TestPaymentsScaffold:
    def test_payments_config_disabled(self, client):
        r = client.get(f"{API}/payments/config")
        assert r.status_code == 200
        body = r.json()
        assert body["enabled"] is False
        assert body["key_id"] is None

    def test_create_order_returns_503_when_not_configured(self, client):
        r = client.post(
            f"{API}/payments/create-order",
            json={
                "tier": "Starter",
                "base_amount_inr": 25000,
                "customer_name": "Test User",
                "customer_email": "test@example.com",
            },
        )
        assert r.status_code == 503, r.text
        body = r.json()
        assert "detail" in body
        assert "Razorpay" in body["detail"]

    def test_verify_returns_503_when_not_configured(self, client):
        r = client.post(
            f"{API}/payments/verify",
            json={
                "razorpay_order_id": "order_dummy",
                "razorpay_payment_id": "pay_dummy",
                "razorpay_signature": "sig_dummy",
            },
        )
        assert r.status_code == 503
