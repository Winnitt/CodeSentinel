# CodeSentinel - AI Powered Python Security Scanner

## Overview

**CodeSentinel** is a full-stack web application that performs static security analysis on Python source code. It detects common security vulnerabilities, calculates a risk score, generates downloadable PDF reports, and provides separate dashboards for users and administrators.

The project is designed to help developers identify security issues in Python applications before deployment.

---

## Features

### User Features

* User Registration & Login (JWT Authentication)
* Upload Python (.py) files
* AI-powered static code analysis
* Risk Score & Risk Level calculation
* Download PDF security reports
* View previous scan history
* User profile dashboard

### Admin Features

* Secure Admin Login
* Dashboard with security statistics
* Manage registered users
* View all scan activities
* Overall platform monitoring

---

## Tech Stack

### Frontend

* React.js
* Vite
* Axios
* React Router DOM
* Inline CSS / Custom CSS

### Backend

* FastAPI
* SQLAlchemy
* JWT Authentication
* ReportLab (PDF Reports)
* Bandit Security Scanner

### Database

* SQLite

---

## 📂 Project Structure

```
CodeSentinel/
│
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── auth.py
│   ├── scanner.py
│   ├── reports/
│   └── uploads/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/CodeSentinel.git
```

```bash
cd CodeSentinel
```

---

## Backend Setup

Create Virtual Environment

```bash
python -m venv venv
```

Activate Environment

### Windows

```bash
venv\Scripts\activate
```

### Linux / macOS

```bash
source venv/bin/activate
```

Install Dependencies

```bash
pip install -r requirements.txt
```

Run Backend

```bash
uvicorn main:app --reload
```



## Security Analysis

The scanner detects:

* Hardcoded Passwords
* Hardcoded API Keys
* SQL Injection Risks
* Command Injection
* Weak Cryptography
* Dangerous Functions
* Insecure Imports
* Code Quality Issues

---

## PDF Reports

Each scan generates a professional PDF containing:

* File Information
* Risk Score
* Risk Level
* Security Findings
* Recommendations

---

## Authentication

* JWT Token Authentication
* Protected Routes
* Role-Based Access Control
* User/Admin Separation

---

## Future Improvements

* Email Notifications
* Multi-language Support
* Docker Deployment
* CI/CD Integration
* AI-based Vulnerability Suggestions
* Source Code Version Comparison


