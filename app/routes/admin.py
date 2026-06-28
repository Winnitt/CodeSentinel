from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from app.database import SessionLocal

from app.auth.jwt_handler import get_current_admin

from app.services.admin_service import (
    get_all_users,
    get_all_scans,
    delete_user,
    get_admin_dashboard
)

router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)


def get_db():

    db = SessionLocal()

    try:

        yield db

    finally:

        db.close()


@router.get("/dashboard")
def dashboard(
    current_user=Depends(get_current_admin),
    db=Depends(get_db)
):

    return get_admin_dashboard(db)


@router.get("/users")
def users(
    current_user=Depends(get_current_admin),
    db=Depends(get_db)
):

    return get_all_users(db)


@router.get("/scans")
def scans(
    current_user=Depends(get_current_admin),
    db=Depends(get_db)
):

    return get_all_scans(db)


@router.delete("/users/{user_id}")
def remove_user(
    user_id: int,
    current_user=Depends(get_current_admin),
    db=Depends(get_db)
):

    deleted = delete_user(
        db,
        user_id
    )

    if not deleted:

        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return {

        "message": "User deleted successfully"

    }