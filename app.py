from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import pandas as pd

app = Flask(__name__)
CORS(app)

# Load model (ONLY model, not dictionary)
with open("model.pkl", "rb") as file:
    model = pickle.load(file)

# Manually define columns (since they were not saved)
model_columns = ["G1", "G2", "studytime", "failures", "absences"]

@app.route("/")
def home():
    return "ML API Running 🚀"

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        input_df = pd.DataFrame([data])
        input_df = input_df[model_columns]

        prediction = model.predict(input_df)

        return jsonify({
            "prediction": round(float(prediction[0]), 2)
        })

    except Exception as e:
        return jsonify({"error": str(e)})

if __name__ == "__main__":
    app.run(port=5001, debug=True)