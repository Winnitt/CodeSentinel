import os
from pathlib import Path

from dotenv import load_dotenv

from fastapi import FastAPI, UploadFile, File, Depends
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, SessionLocal
from app.models import Base, ScanHistory

from app.scanner import run_bandit
from app.ai_analyzer import analyze_code
from app.utils.risk_score import calculate_risk_score
from app.reports.pdf_generator import generate_pdf_report

from app.schemas import UserRegister, UserLogin
from app.auth.auth import register_user, login_user
from app.auth.jwt_handler import get_current_user

from app.routes.user import router as user_router
from app.routes.admin import router as admin_router


# ---------------------------------------
# Initialization
# ---------------------------------------

load_dotenv()

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Security Scanner",
    version="2.0.0"
)

# Include routers
app.include_router(user_router)
app.include_router(admin_router)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
REPORT_DIR = "reports"

os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(REPORT_DIR, exist_ok=True)


# ---------------------------------------
# Home APIs
# ---------------------------------------

@app.get("/")
def home():
    return {
        "message": "AI Security Scanner Running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


# ---------------------------------------
# Authentication APIs
# ---------------------------------------

@app.post("/register")
def register(request: UserRegister):

    db = SessionLocal()

    try:
        return register_user(db, request)

    finally:
        db.close()


@app.post("/login")
def login(request: UserLogin):

    db = SessionLocal()

    try:
        return login_user(db, request)

    finally:
        db.close()


# ---------------------------------------
# Scan API
# ---------------------------------------

@app.post("/scan")
async def scan_python_file(
    file: UploadFile = File(...),
    current_user=Depends(get_current_user)
):

    if not file.filename.endswith(".py"):
        return {
            "error": "Only Python files are allowed"
        }

    # Save uploaded file
    file_path = Path(UPLOAD_DIR) / file.filename

    with open(file_path, "wb") as f:
        f.write(await file.read())

    # Run Bandit
    bandit_results = run_bandit(str(file_path))

    # Calculate Risk
    risk = calculate_risk_score(bandit_results)

    # Read Code
    with open(file_path, "r", encoding="utf-8") as f:
        source_code = f.read()

    # AI Analysis
    ai_report = analyze_code(
        source_code,
        bandit_results
    )

    # Generate PDF
    report_name = f"{Path(file.filename).stem}_report.pdf"

    pdf_path = Path(REPORT_DIR) / report_name

    generate_pdf_report(
        filename=file.filename,
        risk_score=risk["score"],
        risk_level=risk["level"],
        findings=risk["total_findings"],
        ai_analysis=ai_report,
        output_path=str(pdf_path)
    )

    # Save Scan History

    db = SessionLocal()

    try:

        scan = ScanHistory(

            user_id=current_user["user_id"],

            username=current_user["username"],

            filename=file.filename,

            risk_score=risk["score"],

            risk_level=risk["level"],

            total_findings=risk["total_findings"],

            ai_analysis=ai_report

        )

        db.add(scan)

        db.commit()

    finally:

        db.close()

    return {

        "filename": file.filename,

        "risk_score": risk["score"],

        "risk_level": risk["level"],

        "total_findings": risk["total_findings"],

        "report_url": f"/report/{Path(file.filename).stem}",

        "bandit_results": bandit_results,

        "ai_analysis": ai_report

    }


# ---------------------------------------
# User Scan History
# ---------------------------------------

@app.get("/history")
def get_history(
    current_user=Depends(get_current_user)
):

    db = SessionLocal()

    try:

        scans = (

            db.query(ScanHistory)

            .filter(
                ScanHistory.user_id == current_user["user_id"]
            )

            .order_by(
                ScanHistory.id.desc()
            )

            .all()

        )

        return [

            {

                "id": scan.id,

                "filename": scan.filename,

                "risk_score": scan.risk_score,

                "risk_level": scan.risk_level,

                "total_findings": scan.total_findings,

                "scan_date": scan.scan_date

            }

            for scan in scans

        ]

    finally:

        db.close()


# ---------------------------------------
# Download Report
# ---------------------------------------

@app.get("/report/{filename}")
def download_report(filename: str):

    pdf_path = Path(REPORT_DIR) / f"{filename}_report.pdf"

    if not pdf_path.exists():
        return {
            "error": "Report not found"
        }

    return FileResponse(
        path=str(pdf_path),
        media_type="application/pdf",
        filename=f"{filename}_report.pdf"
    )