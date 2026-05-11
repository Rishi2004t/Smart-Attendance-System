# 🎓 Smart Attendance System | AI-Powered Recognition

![Face Recognition](https://img.shields.io/badge/AI-Face%20Recognition-emerald?style=for-the-badge&logo=pytorch)
![React](https://img.shields.io/badge/Frontend-React%2018-blue?style=for-the-badge&logo=react)
![Flask](https://img.shields.io/badge/Backend-Flask-lightgrey?style=for-the-badge&logo=flask)

A professional, full-stack real-time attendance system that leverages **Deep Learning (Face Embeddings)** to identify students and log attendance automatically. This project combines a high-performance Python AI engine with a modern React dashboard.

---

## 🌟 Key Features

### 🧠 Advanced AI Core
- **128-d Face Embeddings**: Uses ResNet-based deep learning to convert faces into mathematical vectors, ensuring high accuracy even with changes in lighting or angles.
- **Dlib Recognition Engine**: Industry-standard recognition with a 60%+ confidence threshold for marking attendance.
- **Real-time Detection**: Processes live camera frames and matches them instantly against the student dataset.

### 💻 Modern Dashboard
- **Live Sync**: The UI auto-refreshes every 3 seconds to show new detections from the background AI process.
- **Premium UI/UX**: Built with React, Tailwind CSS, and Lucide icons featuring a glassmorphism dark theme.
- **Attendance Logs**: Real-time table view of all marked students with precise timestamps.

### ⚙️ Backend Intelligence
- **Duplicate Prevention**: Smart logic ensures a student is only marked **once per day**.
- **RESTful Architecture**: Seamless communication between the AI script, Flask server, and React frontend.
- **Auto-Exit**: The recognition script automatically closes after a successful API call to save system resources.

---

## 🛠️ Technology Stack

| Component | Technology |
| :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS, Lucide React |
| **Backend** | Python, Flask, Flask-CORS |
| **AI/CV** | OpenCV, Dlib, face_recognition, NumPy |
| **Data Flow** | REST API (JSON) |

---

## 🚀 Getting Started

### 1. Prerequisites
- Python 3.11+
- Node.js (v18+)
- C++ Compiler (for Dlib) or use pre-compiled wheels.

### 2. Backend Setup
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Running the Project
1. **Start the Backend Server**:
   ```bash
   # In backend folder
   python app.py
   ```
2. **Start the Frontend Dashboard**:
   ```bash
   # In frontend folder
   npm run dev
   ```
3. **Launch Face Recognition**:
   ```bash
   # In backend folder (with venv active)
   python ml_model/simple_face_recognition.py
   ```

---

## 📁 Project Structure

```text
Smart-Attendance-System/
├── backend/
│   ├── dataset/             # Student images (Format: Name_ID)
│   ├── ml_model/            # AI Logic (Embeddings & Recognition)
│   ├── controllers/         # Backend Business Logic
│   └── app.py               # Flask Entry Point
├── frontend/
│   ├── src/
│   │   ├── components/      # UI Components
│   │   ├── pages/           # Dashboard & Attendance Views
│   │   └── services/        # API Integration
│   └── tailwind.config.js
└── README.md
```

---

## 🧪 How it Works (Technical)

1. **Preprocessing**: The system scans the `dataset` folder and generates unique **128-dimensional vectors** for each student using a pre-trained ResNet model.
2. **Comparison**: When a face is detected in the webcam, its vector is compared against all saved vectors using **Euclidean Distance**.
3. **Validation**: The system calculates a confidence score. If `Confidence >= 60%`, the system triggers an API call.
4. **Attendance Marking**: The Flask server validates the student and stores the record with a timestamp, which is then fetched by the React dashboard via auto-polling.

---

## 👨‍💻 Author
**Rishi**  
*Computer Science & AI Enthusiast*

---

## 📜 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
