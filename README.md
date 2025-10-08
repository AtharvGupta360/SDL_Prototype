# AI-Assisted Fault Localization Tool - Prototype

A prototype for an AI-assisted fault localization tool designed for large-scale software projects. This tool helps developers identify fault-prone code sections through static analysis and test coverage data.

## Project Structure

```
prototype/
├── backend/                 # Flask backend API
│   ├── app.py              # Main Flask application
│   ├── routes/             # API routes
│   ├── models/             # Data models
│   ├── services/           # Business logic
│   └── requirements.txt    # Python dependencies
├── frontend/               # React frontend
│   ├── src/                # React source code
│   ├── public/             # Static assets
│   └── package.json        # Node.js dependencies
├── uploads/                # Temporary file storage
├── reports/                # Generated reports
└── sample_data/            # Sample code and test files
```

## Features (Prototype)

### ⚠️ IMPORTANT: This is a Prototype with Simulated AI
**The fault detection is NOT real AI** - it uses random number generation to simulate AI predictions for demonstration purposes.

### Core Workflow
1. **Login/Authentication** - Simple login form with dummy credentials
2. **Code Upload** - Upload single source files (.py, .java, .cpp)
3. **Test Data Upload** - Upload dummy coverage files
4. **Fault Analysis** - **SIMULATED**: Randomly highlight 5-10 lines as "faulty" 
5. **Visualization** - Display highlighted code with simulated fault indicators
6. **Report Generation** - Generate summary reports with dummy data

### What This Prototype Shows
✅ **Complete UI/UX** - How the final system would look and feel
✅ **User Workflow** - End-to-end process from upload to report
✅ **Visual Design** - Code highlighting, confidence scores, severity levels
✅ **System Architecture** - REST API backend + React frontend
✅ **Report Generation** - Downloadable analysis summaries

### What This Prototype Does NOT Have
❌ **Real AI/ML Models** - Uses `random.randint()` for predictions
❌ **Actual Static Analysis** - No real code parsing or analysis
❌ **True Fault Detection** - Results are randomly generated
❌ **Pattern Recognition** - No learning from code patterns

### Technology Stack
- **Backend**: Flask (Python)
- **Frontend**: React.js with modern UI components
- **Styling**: CSS with responsive design
- **Data**: Temporary file storage (no database for prototype)

## Setup Instructions

### Prerequisites
- Python 3.7+ (Download from https://python.org)
- Node.js 14+ (Download from https://nodejs.org)
- Git (optional, for cloning)

### Backend Setup
1. Open terminal in project root
2. Navigate to backend: `cd backend`
3. Install Python dependencies: `pip install -r requirements.txt`
4. Run Flask server: `python app.py`
5. Backend runs on `http://localhost:5000`

### Frontend Setup
1. Open new terminal in project root
2. Navigate to frontend: `cd frontend`
3. Install Node dependencies: `npm install`
4. Start React development server: `npm start`
5. Frontend runs on `http://localhost:3000`

### Quick Start (Windows PowerShell)
```powershell
# Terminal 1 - Backend
cd backend
pip install -r requirements.txt
python app.py

# Terminal 2 - Frontend  
cd frontend
npm install
npm start
```

## Usage

1. Open the application in your browser
2. Login with dummy credentials (any username/password)
3. Upload a source code file
4. Upload test coverage data (optional)
5. Click "Analyze" to see fault predictions
6. View highlighted code and confidence scores
7. Download sample report

## Demo Data

The prototype includes sample data to demonstrate functionality:
- Sample Python, Java, and C++ files
- Mock test coverage files
- Dummy fault analysis results

## Next Steps for Full Implementation

- Integrate real AI/ML models for fault prediction
- Add secure authentication and user management
- Implement database storage for project history
- Support multiple file uploads and project-level analysis
- Add advanced visualization with heatmaps and charts
- Implement real test data parsing and analysis

## License

This is a prototype for educational purposes.