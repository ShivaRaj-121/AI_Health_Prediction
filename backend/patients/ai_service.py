import os
import json
from dotenv import load_dotenv
from pathlib import Path
from google import genai

load_dotenv(Path(__file__).resolve().parent.parent / ".env")

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

def generate_health_remark(glucose, haemoglobin, cholesterol, risk):

    prompt = f"""
Analyze the patient's health report.

Glucose: {glucose}
Haemoglobin: {haemoglobin}
Cholesterol: {cholesterol}
Risk Level: {risk}

Return ONLY valid JSON:

{{
  "summary": "Short overall assessment",
  "severity": "Low | Moderate | High | Critical",
  "findings": [
    "Important finding 1",
    "Important finding 2"
  ],
  "recommendations": [
    "Recommendation 1",
    "Recommendation 2"
  ],
  "diet_tips": [
    "Diet tip 1",
    "Diet tip 2"
  ],
  "lifestyle_tips": [
    "Lifestyle tip 1",
    "Lifestyle tip 2"
  ]
}}

Do not return markdown.
Do not return extra text.
"""

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        print("Gemini Response:", response.text)

        clean_text = response.text.strip()

        if clean_text.startswith("```json"):
            clean_text = clean_text.replace("```json", "")
            clean_text = clean_text.replace("```", "")
            clean_text = clean_text.strip()

        return json.loads(clean_text)

    except Exception as e:
      print("GEMINI ERROR:", e)

      return {
        "summary": "AI service temporarily unavailable. Basic health analysis generated.",
        "severity": "Low",
        "findings": [],
        "recommendations": [
            "Consult a healthcare professional if symptoms persist."
        ],
        "diet_tips": [],
        "lifestyle_tips": []
    }