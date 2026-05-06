# MediPredict — AI-Powered Disease Prediction System

MediPredict is a full-stack medical application that uses machine learning to predict potential diseases based on user-reported symptoms. It features separate portals for patients and doctors, secure report uploads with OCR, and clinical review workflows.

## Tech Stack

- **Frontend**: React.js, Tailwind CSS, Lucide React, Framer Motion
- **Backend**: Python FastAPI, SQLAlchemy ORM, JWT Authentication
- **Database**: PostgreSQL
- **ML**: scikit-learn (Random Forest Classifier)
- **OCR**: Pytesseract
- **Storage**: Cloudinary

## Project Structure

```
medipredictapp/
├── backend/            # FastAPI Backend
│   ├── routes/         # API Endpoints
│   ├── ml/             # Machine Learning logic
│   └── ...
└── frontend/           # React Frontend
    ├── src/pages/      # Application Pages
    ├── src/components/ # Reusable UI Components
    └── ...
```

## Setup Instructions

### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment and install dependencies:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   pip install -r requirements.txt
   ```
3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update `DATABASE_URL` and `SECRET_KEY`
4. Train the ML model:
   ```bash
   python ml/train_model.py
   ```
5. Run the server:
   ```bash
   uvicorn main:app --reload
   ```

### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Key Features

- **Symptom Checker**: Interactive multi-select for symptoms with instant AI predictions.
- **Medical Reports**: Upload PDF/Image lab reports with automated data extraction via OCR.
- **Doctor Portal**: Clinical review system for healthcare professionals to confirm diagnoses.
- **Role-Based Access**: Secure JWT-based authentication for Patients and Doctors.

## Disclaimer

MediPredict is an AI-powered tool for informational purposes only. It does not provide medical diagnoses. Always consult with a qualified healthcare professional for medical advice.
