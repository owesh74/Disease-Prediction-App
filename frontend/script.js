const API_URL = 'http://127.0.0.1:5000';

document.addEventListener('DOMContentLoaded', () => {

    // --- Navigation Handling ---
    const navButtons = document.querySelectorAll('.nav-btn');
    const formContainers = document.querySelectorAll('.form-container');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetFormId = button.getAttribute('data-form');
            const targetForm = document.getElementById(`${targetFormId}-form`);

            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            formContainers.forEach(form => form.classList.remove('active'));
            targetForm.classList.add('active');
        });
    });

    // --- Form Submission Handling ---

    // 1. Diabetes Form
    const diabetesForm = document.getElementById('diabetes-prediction-form');
    const diabetesResult = document.getElementById('diabetes-result');

    diabetesForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const data = {
            Pregnancies: document.getElementById('Pregnancies').value,
            Glucose: document.getElementById('Glucose').value,
            BloodPressure: document.getElementById('BloodPressure').value,
            SkinThickness: document.getElementById('SkinThickness').value,
            Insulin: document.getElementById('Insulin').value,
            BMI: document.getElementById('BMI').value,
            DiabetesPedigreeFunction: document.getElementById('DiabetesPedigreeFunction').value,
            Age: document.getElementById('Age').value,
        };
        
        await handlePrediction(
            `${API_URL}/predict/diabetes`, 
            data, 
            diabetesResult
        );
    });

    // 2. Heart Disease Form
    const heartForm = document.getElementById('heart-prediction-form');
    const heartResult = document.getElementById('heart-result');

    heartForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const data = {
            age: document.getElementById('age').value,
            sex: document.getElementById('sex').value,
            cp: document.getElementById('cp').value,
            trestbps: document.getElementById('trestbps').value,
            chol: document.getElementById('chol').value,
            fbs: document.getElementById('fbs').value,
            restecg: document.getElementById('restecg').value,
            thalach: document.getElementById('thalach').value,
            exang: document.getElementById('exang').value,
            oldpeak: document.getElementById('oldpeak').value,
            slope: document.getElementById('slope').value,
            ca: document.getElementById('ca').value,
            thal: document.getElementById('thal').value,
        };

        await handlePrediction(
            `${API_URL}/predict/heart`, 
            data, 
            heartResult
        );
    });

    // 3. Parkinson's Form
    const parkinsonsForm = document.getElementById('parkinsons-prediction-form');
    const parkinsonsResult = document.getElementById('parkinsons-result');

    parkinsonsForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const data = {
            fo: document.getElementById('fo').value,
            fhi: document.getElementById('fhi').value,
            flo: document.getElementById('flo').value,
            Jitter_percent: document.getElementById('Jitter_percent').value,
            Jitter_Abs: document.getElementById('Jitter_Abs').value,
            RAP: document.getElementById('RAP').value,
            PPQ: document.getElementById('PPQ').value,
            DDP: document.getElementById('DDP').value,
            Shimmer: document.getElementById('Shimmer').value,
            Shimmer_dB: document.getElementById('Shimmer_dB').value,
            APQ3: document.getElementById('APQ3').value,
            APQ5: document.getElementById('APQ5').value,
            APQ: document.getElementById('APQ').value,
            DDA: document.getElementById('DDA').value,
            NHR: document.getElementById('NHR').value,
            HNR: document.getElementById('HNR').value,
            RPDE: document.getElementById('RPDE').value,
            DFA: document.getElementById('DFA').value,
            spread1: document.getElementById('spread1').value,
            spread2: document.getElementById('spread2').value,
            D2: document.getElementById('D2').value,
            PPE: document.getElementById('PPE').value,
        };
        
        await handlePrediction(
            `${API_URL}/predict/parkinsons`, 
            data, 
            parkinsonsResult
        );
    });

    // --- Reusable Prediction Function ---
    async function handlePrediction(url, data, resultElement) {
        resultElement.textContent = '';
        resultElement.className = 'result-box'; // Reset classes

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.error || 'An error occurred.');
            }

            const result = await response.json();
            
            resultElement.textContent = result.diagnosis;
            resultElement.classList.add('success');
            
        } catch (error) {
            resultElement.textContent = `Error: ${error.message}`;
            resultElement.classList.add('error');
        }
    }
});