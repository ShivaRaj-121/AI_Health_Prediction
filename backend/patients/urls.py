from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import PatientViewSet, predict_view

router = DefaultRouter()
router.register(r'patients', PatientViewSet)

urlpatterns = router.urls + [
    path(
        'predict/',
        predict_view,
        name='predict'
    ),
]