# ml-service/train_dummy_model.py
import pickle
from sklearn.ensemble import RandomForestClassifier
import numpy as np

# Dummy training data
X = np.array([[10, 10, 10, 25, 50, 6.5, 100],
              [20, 15, 15, 30, 60, 6.0, 200]])
y = ["Wheat", "Rice"]

# Train model
model = RandomForestClassifier()
model.fit(X, y)

# Save to pickle
with open("crop_model.pkl", "wb") as f:
    pickle.dump(model, f)

print("Dummy model saved as crop_model.pkl")
