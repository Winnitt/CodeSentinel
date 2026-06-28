from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models import User
from app.schemas import UserRegister
from app.schemas import UserLogin

from app.auth.hashing import hash_password
from app.auth.hashing import verify_password
from app.auth.jwt_handler import create_access_token


# -----------------------------
# Register User
# -----------------------------

def register_user(
    db: Session,
    request: UserRegister
):

    # Check username
    existing_username = db.query(User).filter(
        User.username == request.username
    ).first()

    if existing_username:
        raise HTTPException(
            status_code=400,
            detail="Username already exists"
        )

    # Check email
    existing_email = db.query(User).filter(
        User.email == request.email
    ).first()

    if existing_email:
        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    user = User(

        username=request.username,

        email=request.email,

        password=hash_password(request.password),

        role="USER"

    )

    db.add(user)

    db.commit()

    db.refresh(user)

    return {

        "message": "User registered successfully",

        "username": user.username

    }


# -----------------------------
# Login User
# -----------------------------

def login_user(
    db: Session,
    request: UserLogin
):

    user = db.query(User).filter(
        User.username == request.username
    ).first()

    if not user:

        raise HTTPException(
            status_code=401,
            detail="Invalid username or password"
        )

    if not verify_password(
        request.password,
        user.password
    ):

        raise HTTPException(
            status_code=401,
            detail="Invalid username or password"
        )

    token = create_access_token({

        "username": user.username,

        "role": user.role,

        "user_id": user.id

    })

    return {

        "access_token": token,

        "token_type": "bearer",

        "username": user.username,

        "role": user.role

    }