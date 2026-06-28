from sqlalchemy.orm import Session

from app.models import User
from app.models import ScanHistory


def get_all_users(db: Session):

    return (
        db.query(User)
        .order_by(User.id.desc())
        .all()
    )


def get_all_scans(db: Session):

    return (
        db.query(ScanHistory)
        .order_by(ScanHistory.scan_date.desc())
        .all()
    )


def delete_user(db: Session, user_id: int):

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if not user:
        return False

    db.delete(user)

    db.commit()

    return True


def get_admin_dashboard(db: Session):

    users = db.query(User).count()

    scans = db.query(ScanHistory).count()

    high = (
        db.query(ScanHistory)
        .filter(
            ScanHistory.risk_level == "HIGH"
        )
        .count()
    )

    medium = (
        db.query(ScanHistory)
        .filter(
            ScanHistory.risk_level == "MEDIUM"
        )
        .count()
    )

    low = (
        db.query(ScanHistory)
        .filter(
            ScanHistory.risk_level == "LOW"
        )
        .count()
    )

    return {

        "total_users": users,

        "total_scans": scans,

        "high_risk": high,

        "medium_risk": medium,

        "low_risk": low

    }