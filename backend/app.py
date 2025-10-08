from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import json
import random
from datetime import datetime
from werkzeug.utils import secure_filename

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Configuration
UPLOAD_FOLDER = 'uploads'
REPORTS_FOLDER = 'reports'
ALLOWED_EXTENSIONS = {'py', 'java', 'cpp', 'c', 'js', 'ts', 'txt', 'csv'}

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['REPORTS_FOLDER'] = REPORTS_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Create directories if they don't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(REPORTS_FOLDER, exist_ok=True)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def generate_dummy_faults(code_content):
    """Generate dummy fault predictions for prototype"""
    lines = code_content.split('\n')
    total_lines = len(lines)
    
    # Randomly select 5-10 lines as "faulty"
    num_faults = min(random.randint(5, 10), total_lines)
    fault_lines = random.sample(range(1, total_lines + 1), num_faults)
    
    faults = []
    fault_types = ['Null Pointer', 'Logic Error', 'Resource Leak', 'Type Mismatch', 'Boundary Error']
    
    for line_num in fault_lines:
        faults.append({
            'line_number': line_num,
            'confidence': round(random.uniform(0.6, 0.95), 2),
            'fault_type': random.choice(fault_types),
            'description': f'Potential fault detected on line {line_num}',
            'severity': random.choice(['High', 'Medium', 'Low'])
        })
    
    return sorted(faults, key=lambda x: x['confidence'], reverse=True)

@app.route('/')
def index():
    return jsonify({'message': 'AI-Assisted Fault Localization Tool API', 'status': 'running'})

@app.route('/api/login', methods=['POST'])
def login():
    """Dummy login endpoint - accepts any credentials for prototype"""
    data = request.get_json()
    username = data.get('username', '')
    password = data.get('password', '')
    
    if username and password:
        return jsonify({
            'success': True,
            'message': 'Login successful',
            'user': {
                'username': username,
                'role': 'developer'
            }
        })
    else:
        return jsonify({'success': False, 'message': 'Invalid credentials'}), 400

@app.route('/api/upload-code', methods=['POST'])
def upload_code():
    """Handle code file upload"""
    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Read file content for analysis
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
        
        return jsonify({
            'success': True,
            'message': 'Code file uploaded successfully',
            'filename': filename,
            'size': len(content),
            'lines': len(content.split('\n'))
        })
    
    return jsonify({'error': 'Invalid file type'}), 400

@app.route('/api/upload-testdata', methods=['POST'])
def upload_testdata():
    """Handle test data file upload"""
    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    if file:
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], f"test_{filename}")
        file.save(filepath)
        
        return jsonify({
            'success': True,
            'message': 'Test data uploaded successfully',
            'filename': filename
        })
    
    return jsonify({'error': 'Upload failed'}), 400

@app.route('/api/analyze', methods=['POST'])
def analyze_code():
    """Perform fault analysis on uploaded code"""
    data = request.get_json()
    filename = data.get('filename')
    
    if not filename:
        return jsonify({'error': 'No filename provided'}), 400
    
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    
    if not os.path.exists(filepath):
        return jsonify({'error': 'File not found'}), 404
    
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            code_content = f.read()
        
        # Generate dummy fault analysis
        faults = generate_dummy_faults(code_content)
        
        analysis_result = {
            'filename': filename,
            'total_lines': len(code_content.split('\n')),
            'total_faults': len(faults),
            'analysis_time': datetime.now().isoformat(),
            'faults': faults,
            'code_content': code_content,
            'summary': {
                'high_severity': len([f for f in faults if f['severity'] == 'High']),
                'medium_severity': len([f for f in faults if f['severity'] == 'Medium']),
                'low_severity': len([f for f in faults if f['severity'] == 'Low']),
                'avg_confidence': round(sum(f['confidence'] for f in faults) / len(faults), 2) if faults else 0
            }
        }
        
        return jsonify({
            'success': True,
            'analysis': analysis_result
        })
        
    except Exception as e:
        return jsonify({'error': f'Analysis failed: {str(e)}'}), 500

@app.route('/api/generate-report', methods=['POST'])
def generate_report():
    """Generate a summary report"""
    data = request.get_json()
    analysis_data = data.get('analysis')
    
    if not analysis_data:
        return jsonify({'error': 'No analysis data provided'}), 400
    
    # Create a simple text report
    report_content = f"""
AI-ASSISTED FAULT LOCALIZATION REPORT
=====================================

File: {analysis_data['filename']}
Analysis Date: {analysis_data['analysis_time']}
Total Lines: {analysis_data['total_lines']}
Total Faults Detected: {analysis_data['total_faults']}

SUMMARY
-------
High Severity Faults: {analysis_data['summary']['high_severity']}
Medium Severity Faults: {analysis_data['summary']['medium_severity']}
Low Severity Faults: {analysis_data['summary']['low_severity']}
Average Confidence: {analysis_data['summary']['avg_confidence']}

DETAILED FAULT LIST
-------------------
"""
    
    for fault in analysis_data['faults']:
        report_content += f"""
Line {fault['line_number']}: {fault['fault_type']} ({fault['severity']})
Confidence: {fault['confidence']}
Description: {fault['description']}
"""
    
    # Save report
    report_filename = f"report_{analysis_data['filename']}_{datetime.now().strftime('%Y%m%d_%H%M%S')}.txt"
    report_path = os.path.join(app.config['REPORTS_FOLDER'], report_filename)
    
    with open(report_path, 'w') as f:
        f.write(report_content)
    
    return jsonify({
        'success': True,
        'report_filename': report_filename,
        'message': 'Report generated successfully'
    })

@app.route('/api/download-report/<filename>')
def download_report(filename):
    """Download generated report"""
    return send_from_directory(app.config['REPORTS_FOLDER'], filename, as_attachment=True)

@app.route('/api/sample-files')
def get_sample_files():
    """Get list of sample files for demo"""
    sample_files = [
        {
            'name': 'calculator.py',
            'language': 'python',
            'description': 'Simple calculator with potential division by zero issues'
        },
        {
            'name': 'LinkedList.java',
            'language': 'java',
            'description': 'Linked list implementation with null pointer vulnerabilities'
        },
        {
            'name': 'array_utils.cpp',
            'language': 'cpp',
            'description': 'Array utilities with boundary check issues'
        }
    ]
    
    return jsonify({'sample_files': sample_files})

if __name__ == '__main__':
    print("Starting AI-Assisted Fault Localization Tool Backend...")
    print("Backend URL: http://localhost:5000")
    app.run(debug=True, host='0.0.0.0', port=5000)