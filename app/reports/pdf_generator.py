from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)

from reportlab.lib.styles import getSampleStyleSheet


def generate_pdf_report(
    filename,
    risk_score,
    risk_level,
    findings,
    ai_analysis,
    output_path
):

    doc = SimpleDocTemplate(output_path)

    styles = getSampleStyleSheet()

    elements = []

    elements.append(
        Paragraph("AI Security Scan Report", styles["Title"])
    )

    elements.append(Spacer(1, 12))

    elements.append(
        Paragraph(f"<b>Filename:</b> {filename}", styles["BodyText"])
    )

    elements.append(
        Paragraph(
            f"<b>Risk Score:</b> {risk_score}/100",
            styles["BodyText"]
        )
    )

    elements.append(
        Paragraph(
            f"<b>Risk Level:</b> {risk_level}",
            styles["BodyText"]
        )
    )

    elements.append(
        Paragraph(
            f"<b>Total Findings:</b> {findings}",
            styles["BodyText"]
        )
    )

    elements.append(Spacer(1, 12))

    elements.append(
        Paragraph("AI Analysis", styles["Heading2"])
    )

    elements.append(
        Paragraph(ai_analysis.replace("\n", "<br/>"),
                  styles["BodyText"])
    )

    doc.build(elements)

    return output_path