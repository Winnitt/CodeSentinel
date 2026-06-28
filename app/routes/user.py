from fastapi import APIRouter
from fastapi import Depends

from app.database import SessionLocal

from app.auth.jwt_handler import get_current_user

from app.services.user_service import (
    get_user_profile,
    get_user_history,
    get_user_dashboard
)

router = APIRouter(
    prefix="/user",
    tags=["User"]
)


def get_db():

    db = SessionLocal()

    try:

        yield db

    finally:

        db.close()


@router.get("/profile")
def profile(
    current_user=Depends(get_current_user),
    db=Depends(get_db)
):

    return get_user_profile(
        db,
        current_user["user_id"]
    )


@router.get("/history")
def history(
    current_user=Depends(get_current_user),
    db=Depends(get_db)
):

    return get_user_history(
        db,
        current_user["user_id"]
    )


@router.get("/dashboard")
def dashboard(
    current_user=Depends(get_current_user),
    db=Depends(get_db)
):

    return get_user_dashboard(
        db,
        current_user["user_id"]
    )