from sqlalchemy.orm import Session

from app.models import ScanHistory
from app.models import User


def get_user_profile(db: Session, user_id: int):

    return db.query(User).filter(
        User.id == user_id
    ).first()


def get_user_history(db: Session, user_id: int):

    scans = (
        db.query(ScanHistory)
        .filter(ScanHistory.user_id == user_id)
        .order_by(ScanHistory.scan_date.desc())
        .all()
    )

    return scans


def get_user_dashboard(db: Session, user_id: int):

    scans = (
        db.query(ScanHistory)
        .filter(ScanHistory.user_id == user_id)
        .all()
    )

    total_scans = len(scans)

    high_risk = len(
        [s for s in scans if s.risk_level == "HIGH"]
    )

    medium_risk = len(
        [s for s in scans if s.risk_level == "MEDIUM"]
    )

    low_risk = len(
        [s for s in scans if s.risk_level == "LOW"]
    )

    return {

        "total_scans": total_scans,

        "high_risk": high_risk,

        "medium_risk": medium_risk,

        "low_risk": low_risk

    }