from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Patient
from .serializers import PatientSerializer

from ml.predictor import predict_health
from .ai_service import generate_health_remark


class PatientViewSet(viewsets.ModelViewSet):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer


@api_view(["POST"])
def predict_view(request):
    try:
        glucose = float(request.data.get("glucose"))
        haemoglobin = float(request.data.get("haemoglobin"))
        cholesterol = float(request.data.get("cholesterol"))


        ml_prediction = predict_health(
            glucose,
            haemoglobin,
            cholesterol
        )

        if (
            haemoglobin < 7
            or glucose > 250
            or cholesterol > 300
        ):
            risk_text = "High Risk"

        elif (
            haemoglobin < 11
            or glucose > 140
            or cholesterol > 240
        ):
            risk_text = "Moderate Risk"

        else:
            risk_text = "Low Risk"

        ai_result = generate_health_remark(
            glucose,
            haemoglobin,
            cholesterol,
            risk_text
        )

        return Response({
            "risk": risk_text,
            "ml_prediction": int(ml_prediction),
            "summary": ai_result.get(
                "summary",
                "Health analysis generated."
            ),
            "severity": ai_result.get(
                "severity",
                risk_text.replace(" Risk", "")
            ),
            "findings": ai_result.get(
                "findings",
                []
            ),
            "recommendations": ai_result.get(
                "recommendations",
                []
            ),
            "diet_tips": ai_result.get(
                "diet_tips",
                []
            ),
            "lifestyle_tips": ai_result.get(
                "lifestyle_tips",
                []
            )
        })

    except Exception as e:
        return Response(
            {"error": str(e)},
            status=500
        )