# 🚀 Quick Setup Guide

## AI-Assisted Fault Localization Tool Prototype

This guide will help you set up and run the prototype quickly.

### 📋 Prerequisites

Before starting, ensure you have:

1. **Python 3.7+** 
   - Download from: https://python.org/downloads/
   - ✅ Check installation: `python --version`

2. **Node.js 14+**
   - Download from: https://nodejs.org/
   - ✅ Check installation: `node --version`

### 🔧 Installation Steps

#### Option 1: Automatic Setup (Recommended)
1. Open VS Code
2. Press `Ctrl+Shift+P` (Windows) or `Cmd+Shift+P` (Mac)
3. Type "Tasks: Run Task"
4. Select "Setup Complete Project"
5. Wait for dependencies to install

#### Option 2: Manual Setup

**Backend Setup:**
```powershell
cd backend
pip install -r requirements.txt
```

**Frontend Setup:**
```powershell
cd frontend
npm install
```

### ▶️ Running the Application

#### Option 1: VS Code Tasks (Recommended)
1. Press `Ctrl+Shift+P`
2. Type "Tasks: Run Task"
3. Select "Start Both Servers"
4. Both backend and frontend will start automatically

#### Option 2: Manual Start

**Terminal 1 - Backend:**
```powershell
cd backend
python app.py
```
Backend runs on: http://localhost:5000

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm start
```
Frontend runs on: http://localhost:3000

### 🌐 Access the Application

1. Open your browser
2. Navigate to: **http://localhost:3000**
3. Login with any username/password (demo mode)
4. Start exploring the fault localization tool!

### 🧪 Demo Workflow

1. **Login** - Use any credentials (e.g., admin/admin)
2. **Upload Code** - Use provided sample files or upload your own
3. **Upload Test Data** (Optional) - Use sample test data
4. **Run Analysis** - Click analyze to see fault predictions
5. **View Results** - See highlighted code and fault reports
6. **Generate Report** - Download comprehensive analysis report

### 📁 Sample Files Available

- `calculator.py` - Python calculator with division by zero issues
- `LinkedList.java` - Java linked list with null pointer vulnerabilities  
- `array_utils.cpp` - C++ array utilities with boundary check issues

### 🛠️ Troubleshooting

**Python not found:**
- Install Python from python.org
- Add Python to system PATH
- Restart VS Code

**npm not found:**
- Install Node.js from nodejs.org
- Restart terminal/VS Code

**Port already in use:**
- Backend: Change port in `backend/app.py` (line with `app.run`)
- Frontend: Set `PORT=3001` environment variable

**CORS errors:**
- Ensure backend is running on port 5000
- Check Flask-CORS is installed

### 🎯 What This Prototype Demonstrates

✅ **Complete User Workflow:**
- Authentication (simulated)
- File upload (code and test data)
- AI analysis (simulated with random fault generation)
- Results visualization
- Report generation

✅ **Visual Features:**
- Code highlighting with fault indicators
- Severity-based color coding
- Confidence scores and statistics
- Interactive tables and charts

✅ **System Architecture:**
- RESTful API backend (Flask)
- Modern frontend (React)
- Component-based UI design
- Responsive layouts

### 🔗 Project Structure

```
prototype/
├── backend/           # Flask API server
├── frontend/          # React web application
├── sample_data/       # Demo files for testing
├── uploads/           # Temporary file storage
├── reports/           # Generated analysis reports
└── .vscode/          # VS Code tasks and settings
```

### 📞 Next Steps

This prototype demonstrates the complete workflow. For a production system:
- Integrate real AI/ML models
- Add user authentication and database
- Support multiple programming languages
- Implement advanced visualization
- Add project management features

---

**Ready to explore? Start the servers and visit http://localhost:3000!** 🚀