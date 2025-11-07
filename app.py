# app.py
import pickle
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS

# Create Flask app
app = Flask(__name__)
# Enable CORS (Cross-Origin Resource Sharing)
# This allows your frontend to make requests to your backend
CORS(app)

# --- Load the Models ---
# Make sure to update the path to your 'models' folder
diabetes_model = pickle.load(open('models/diabetes_model.sav', 'rb'))
heart_disease_model = pickle.load(open('models/heart_disease_model.sav','rb'))
parkinsons_model = pickle.load(open('models/parkinsons_model.sav', 'rb'))

# --- Helper Function to Convert Data ---
# Models expect numeric data. The frontend will send strings.
# This function converts all values to float.
def convert_to_float(data_list):
    return [float(value) for value in data_list]

# --- API Endpoints ---

@app.route('/')
def home():
    return "ML Model Prediction API is running!"

# Diabetes Prediction Endpoint
@app.route('/predict/diabetes', methods=['POST'])
def predict_diabetes():
    data = request.json
    
    # Extract features from the request in the correct order
    features = [
        data['Pregnancies'],
        data['Glucose'],
        data['BloodPressure'],
        data['SkinThickness'],
        data['Insulin'],
        data['BMI'],
        data['DiabetesPedigreeFunction'],
        data['Age']
    ]
    
    try:
        # Convert all features to float for the model
        final_features = [np.array(convert_to_float(features))]
        prediction = diabetes_model.predict(final_features)
        
        if prediction[0] == 1:
            diagnosis = 'The person is diabetic'
        else:
            diagnosis = 'The person is not diabetic'
            
        return jsonify({'diagnosis': diagnosis})

    except Exception as e:
        return jsonify({'error': str(e)}), 400


# Heart Disease Prediction Endpoint
@app.route('/predict/heart', methods=['POST'])
def predict_heart():
    data = request.json
    
    features = [
        data['age'], data['sex'], data['cp'], data['trestbps'],
        data['chol'], data['fbs'], data['restecg'], data['thalach'],
        data['exang'], data['oldpeak'], data['slope'], data['ca'], data['thal']
    ]
    
    try:
        final_features = [np.array(convert_to_float(features))]
        prediction = heart_disease_model.predict(final_features)
        
        if prediction[0] == 1:
            diagnosis = 'The person is having heart disease'
        else:
            diagnosis = 'The person does not have any heart disease'
            
        return jsonify({'diagnosis': diagnosis})

    except Exception as e:
        return jsonify({'error': str(e)}), 400


# Parkinson's Prediction Endpoint
@app.route('/predict/parkinsons', methods=['POST'])
def predict_parkinsons():
    data = request.json
    
    features = [
        data['fo'], data['fhi'], data['flo'], data['Jitter_percent'],
        data['Jitter_Abs'], data['RAP'], data['PPQ'], data['DDP'],
        data['Shimmer'], data['Shimmer_dB'], data['APQ3'], data['APQ5'],
        data['APQ'], data['DDA'], data['NHR'], data['HNR'], data['RPDE'],
        data['DFA'], data['spread1'], data['spread2'], data['D2'], data['PPE']
    ]
    
    try:
        final_features = [np.array(convert_to_float(features))]
        prediction = parkinsons_model.predict(final_features)
        
        if prediction[0] == 1:
            diagnosis = "The person has Parkinson's disease"
        else:
            diagnosis = "The person does not have Parkinson's disease"
            
        return jsonify({'diagnosis': diagnosis})

    except Exception as e:
        return jsonify({'error': str(e)}), 400


# Run the app
if __name__ == '__main__':
    # You can specify the port
    app.run(debug=True, port=5000)