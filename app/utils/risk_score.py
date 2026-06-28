def calculate_risk_score(bandit_results):

    score = 0

    findings = bandit_results.get("results", [])

    for finding in findings:

        severity = finding.get("issue_severity", "")

        if severity == "HIGH":
            score += 30

        elif severity == "MEDIUM":
            score += 15

        elif severity == "LOW":
            score += 5

    score = min(score, 100)

    if score >= 70:
        level = "HIGH"
    elif score >= 40:
        level = "MEDIUM"
    else:
        level = "LOW"

    return {
        "score": score,
        "level": level,
        "total_findings": len(findings)
    }