import os
import joblib

current_dir = os.path.dirname(__file__)

model_path = os.path.join(
    current_dir,
    "health_model.pkl"
)

model = joblib.load(model_path)


def predict_health(
    glucose,
    haemoglobin,
    cholesterol
):
    prediction = model.predict([
        [
            glucose,
            haemoglobin,
            cholesterol
        ]
    ])

    return prediction[0]