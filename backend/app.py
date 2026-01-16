from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from catboost import CatBoostClassifier
import shap

app = Flask(__name__)
CORS(app)  # Enable Cross-Origin Resource Sharing for React

# Load the trained model
# Ensure 'formal_employment_model.cbm' is in the same folder as app.py
model = CatBoostClassifier()
try:
    model.load_model("formal_employment_model.cbm")
    print("Model loaded successfully.")
except Exception as e:
    print(f"Error loading model: {e}")

# Define feature names exactly as they were used during training
FEATURE_NAMES = ['SECTOR', 'SEX', 'AGE', 'EDU', 'Q62']
CAT_FEATURES = ['SECTOR', 'SEX', 'EDU', 'Q62']

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        
        # 1. Prepare input DataFrame
        input_data = {
            'SECTOR': str(data.get('SECTOR')),
            'SEX': str(data.get('SEX')),
            'AGE': float(data.get('AGE')),
            'EDU': str(data.get('EDU')),
            'Q62': str(data.get('Q62'))
        }
        
        df = pd.DataFrame([input_data])
        
        # 2. Make Prediction
        # CatBoost .predict() returns [0] or [1]
        prediction_class = model.predict(df)[0]
        # .predict_proba() returns [[prob_0, prob_1]]
        prediction_prob = model.predict_proba(df)[0][1] 

        result = "Formal" if prediction_class == 1 else "Informal"
        
        # 3. Calculate SHAP values for local explainability
        explainer = shap.TreeExplainer(model)
        shap_values = explainer.shap_values(df)
        
        # Map SHAP values to feature names for the frontend chart
        shap_data = []
        for name, value in zip(FEATURE_NAMES, shap_values[0]):
            shap_data.append({"feature": name, "impact": round(value, 4)})

        # Sort SHAP impact by absolute value magnitude
        shap_data.sort(key=lambda x: abs(x['impact']), reverse=True)

        return jsonify({
            "status": "success",
            "prediction": result,
            "probability": round(prediction_prob * 100, 2),
            "shap_values": shap_data
        })

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)