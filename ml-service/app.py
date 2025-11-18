from fastapi import FastAPI
import numpy as np
import pickle

app = FastAPI()  # ✅ This is the object uvicorn needs

# Load your trained ML model
model = pickle.load(open("crop_model.pkl", "rb"))

@app.post("/predict")
def predict_crop(data: dict):
    features = np.array([[
        data["N"],
        data["P"],
        data["K"],
        data["temperature"],
        data["humidity"],
        data["ph"],
        data["rainfall"]
    ]])
    pred = model.predict(features)[0]
    return {"crop": pred}
