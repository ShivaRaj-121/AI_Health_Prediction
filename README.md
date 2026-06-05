# AI Health Prediction & Patient Management System

## Overview

This project is a full-stack healthcare application that predicts patient health risk using Machine Learning and generates AI-based health assessments using Google Gemini.

## Features

* Patient Registration
* Health Data Management
* Machine Learning Risk Prediction
* AI Generated Health Assessment
* REST API with Django REST Framework
* React Frontend
* MySQL Database

## Technologies Used

### Frontend

* React.js
* Axios
* Bootstrap
* HTML/CSS

### Backend

* Django
* Django REST Framework
* MySQL

### AI & ML

* Scikit-Learn
* Google Gemini API
* Joblib

## Setup

### Backend

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

POST /api/predict/

GET /api/patients/

POST /api/patients/

PUT /api/patients/{id}/

DELETE /api/patients/{id}/

## Future Improvements

* Dashboard Analytics
* Authentication
* PDF Health Reports
* Email Notifications
