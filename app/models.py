from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy import DateTime

from datetime import datetime

from app.database import Base


# -------------------------------
# Scan History Table
# -------------------------------

class ScanHistory(Base):

    __tablename__ = "scan_history"

    id = Column(Integer, primary_key=True, index=True)

    filename = Column(String, nullable=False)

    risk_score = Column(Integer)

    risk_level = Column(String)

    total_findings = Column(Integer)

    ai_analysis = Column(Text)

    scan_date = Column(DateTime, default=datetime.utcnow)

    user_id = Column(Integer)
    username = Column(String)


# -------------------------------
# User Table
# -------------------------------

class User(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    username = Column(String, unique=True, nullable=False)

    email = Column(String, unique=True, nullable=False)

    password = Column(String, nullable=False)

    role = Column(String, default="USER")

    created_at = Column(DateTime, default=datetime.utcnow)