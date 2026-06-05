import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib

data = {
    "glucose":[80,95,110,140,180],
    "haemoglobin":[15,14,13,11,10],
    "cholesterol":[150,180,190,240,280],
    "risk":[0,0,0,1,1]
}

df = pd.DataFrame(data)

X = df[
    ["glucose","haemoglobin","cholesterol"]
]

y = df["risk"]

model = RandomForestClassifier()

model.fit(X,y)

joblib.dump(
    model,
    "health_model.pkl"
)