from django.db import models

class Patient(models.Model):

    full_name = models.CharField(max_length=200)

    dob = models.DateField()

    email = models.EmailField()

    glucose = models.FloatField()

    haemoglobin = models.FloatField()

    cholesterol = models.FloatField()

    remarks = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)