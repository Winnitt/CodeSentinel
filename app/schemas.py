from pydantic import BaseModel, EmailStr
from datetime import datetime


# ------------------------------------
# Authentication
# ------------------------------------

class UserRegister(BaseModel):
    username: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    username: str
    role: str


# ------------------------------------
# User Response
# ------------------------------------

class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    role: str
    created_at: datetime

    class Config:
        from_attributes = True


# ------------------------------------
# Scan History Response
# ------------------------------------

class ScanHistoryResponse(BaseModel):
    id: int
    username: str
    filename: str
    risk_score: int
    risk_level: str
    total_findings: int
    scan_date: datetime

    class Config:
        from_attributes = True


# ------------------------------------
# Admin Dashboard
# ------------------------------------

class UserActivity(BaseModel):
    username: str
    total_scans: int
    last_scan: datetime | None

    class Config:
        from_attributes = True