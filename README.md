# MediPredict — AI-Powered Disease Prediction System

> ⚠️ **Medical Disclaimer**: MediPredict is for informational purposes only and does not constitute medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional.

MediPredict is a full-stack medical application that uses machine learning to predict potential diseases based on user-reported symptoms. It features separate portals for patients and doctors, secure report uploads with OCR, and clinical review workflows.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Environment Variables](#environment-variables)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)

---

## Features

| Feature | Description |
|---|---|
| 🩺 **Symptom Checker** | Interactive multi-select interface with instant AI-powered predictions |
| 📄 **Medical Report Upload** | Upload PDF/image lab reports with automated data extraction via OCR |
| 👨‍⚕️ **Doctor Portal** | Clinical review system for healthcare professionals to confirm or override diagnoses |
| 🔐 **Role-Based Access** | Secure JWT authentication with separate Patient and Doctor roles |

---

## Tech Stack

**Frontend**
- [React.js](https://reactjs.org/) — UI framework
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first styling
- [Framer Motion](https://www.framer.com/motion/) — Animations
- [Lucide React](https://lucide.dev/) — Icon library

**Backend**
- [FastAPI](https://fastapi.tiangolo.com/) — Python web framework
- [SQLAlchemy](https://www.sqlalchemy.org/) — ORM
- [JWT](https://jwt.io/) — Authentication

**Infrastructure & ML**
- [PostgreSQL](https://www.postgresql.org/) — Database
- [scikit-learn](https://scikit-learn.org/) — ML model (Random Forest Classifier)
- [Pytesseract](https://pypi.org/project/pytesseract/) — OCR engine
- [Cloudinary](https://cloudinary.com/) — Media storage

---

## Project Structure

```
medipredictapp/
├── backend/                  # FastAPI backend
│   ├── main.py               # Application entry point
│   ├── routes/               # API endpoint definitions
│   ├── ml/                   # Machine learning logic & model training
│   ├── models/               # SQLAlchemy database models
│   ├── schemas/              # Pydantic request/response schemas
│   └── requirements.txt
└── frontend/                 # React frontend
    ├── src/
    │   ├── pages/            # Application pages (Patient, Doctor portals)
    │   ├── components/       # Reusable UI components
    │   └── hooks/            # Custom React hooks
    └── package.json
```

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- **Python** 3.9+
- **Node.js** 18+
- **PostgreSQL** 14+
- **Tesseract OCR** — [Installation guide](https://tesseract-ocr.github.io/tessdoc/Installation.html)

---

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create and activate a virtual environment:**
   ```bash
   python -m venv venv

   # macOS/Linux
   source venv/bin/activate

   # Windows
   venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your values (see [Environment Variables](#environment-variables)).

5. **Train the ML model:**
   ```bash
   python ml/train_model.py
   ```

6. **Start the development server:**
   ```bash
   uvicorn main:app --reload
   ```
   The API will be available at `http://localhost:8000`. Interactive docs at `http://localhost:8000/docs`.

---

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

---

## Environment Variables

Create a `.env` file in the `backend/` directory by copying `.env.example`. The required variables are:

| Variable | Description | Example |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost/medipredict` |
| `SECRET_KEY` | JWT signing secret (use a long random string) | `your-secret-key-here` |
| `CLOUDINARY_URL` | Cloudinary credentials URL | `cloudinary://api_key:api_secret@cloud_name` |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | `your-cloud-name` |

> **Tip:** Generate a secure `SECRET_KEY` with:
> ```bash
> python -c "import secrets; print(secrets.token_hex(32))"
> ```

---

## Usage

Once both servers are running:

1. Open `http://localhost:5173` in your browser.
2. **Register** as a Patient or Doctor.
3. As a **Patient**: navigate to the Symptom Checker, select your symptoms, and view AI predictions. Optionally upload lab reports.
4. As a **Doctor**: access the clinical review portal to view patient cases and confirm or override predictions.

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

Please make sure your code follows the existing style and that all tests pass before submitting.

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.