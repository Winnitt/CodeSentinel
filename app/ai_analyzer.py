import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

def analyze_code(code: str, findings: dict):

    prompt = f"""
Analyze this Python code and Bandit findings.

CODE:
{code}

FINDINGS:
{findings}

Provide:
1. Vulnerabilities found
2. Severity (Low/Medium/High/Critical)
3. Explanation
4. Secure Fix
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response.choices[0].message.content