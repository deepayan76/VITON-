# 🪄 VITON — Virtual Clothing Try-On

A simple, clean, mobile-first web app that simulates an AI-powered virtual try-on experience. Designed for local clothing shop owners.

## 📁 Project Structure

```
VITON/
├── frontend/          # React + Vite + Tailwind CSS
│   └── src/
│       ├── components/
│       │   ├── HomeScreen.jsx
│       │   ├── ImageUpload.jsx
│       │   ├── TryOnResult.jsx
│       │   └── LoadingSpinner.jsx
│       ├── App.jsx
│       └── main.jsx
│
├── backend/           # FastAPI (Python)
│   ├── main.py
│   ├── requirements.txt
│   └── sample_outputs/    # Pre-loaded result images
│
└── README.md
```

---

## 🚀 How to Run

### Prerequisites
- **Node.js** (v16+) — for the frontend
- **Python** (v3.8+) — for the backend

### 1. Start the Backend

Open a terminal and run:

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The API will be available at: `http://localhost:8000`

### 2. Start the Frontend

Open a **second terminal** and run:

```bash
cd frontend
npm install
npm run dev
```

The app will open at: `http://localhost:5173`

---

## 📱 How to Use

1. **Open the app** in your browser (works best on mobile)
2. **Tap "Take Photo"** — Upload a customer's photo
3. **Tap "Select Cloth"** — Upload the clothing image
4. **Tap "✨ Try This"** — See the virtual try-on result!
5. **"Try Another Look"** — Get a different result
6. **"Start Over"** — Reset and try with new images

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite |
| Styling | Tailwind CSS v3 |
| Backend | FastAPI (Python) |
| API | REST (POST /tryon) |

---

## 📝 Notes

- This is an **MVP simulation** — no real AI processing
- The backend returns random pre-loaded sample images
- To add real AI, replace the logic in `backend/main.py`
