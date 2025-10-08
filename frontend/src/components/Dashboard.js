import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = ({ uploadedFile, testData, analysisResult }) => {
  const getStepStatus = (condition) => {
    return condition ? '✅' : '⏳';
  };

  const getStepClass = (condition) => {
    return condition ? 'btn-success' : 'btn-secondary';
  };

  return (
    <div>
      <div className="card">
        <h2>📊 Project Dashboard</h2>
        <p>Welcome to the AI-Assisted Fault Localization Tool. Follow the workflow below to analyze your code for potential faults.</p>
      </div>

      <div className="grid grid-2">
        {/* Workflow Steps */}
        <div className="card">
          <h3>🔄 Analysis Workflow</h3>
          <div style={{ marginTop: '20px' }}>
            <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '18px' }}>{getStepStatus(uploadedFile)}</span>
              <span>1. Upload Source Code</span>
              <Link 
                to="/upload-code" 
                className={`btn ${getStepClass(uploadedFile)}`}
                style={{ marginLeft: 'auto', fontSize: '12px', padding: '5px 10px' }}
              >
                {uploadedFile ? 'Update' : 'Upload'}
              </Link>
            </div>

            <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '18px' }}>{getStepStatus(testData)}</span>
              <span>2. Upload Test Data (Optional)</span>
              <Link 
                to="/upload-testdata" 
                className={`btn ${getStepClass(testData)}`}
                style={{ marginLeft: 'auto', fontSize: '12px', padding: '5px 10px' }}
              >
                {testData ? 'Update' : 'Upload'}
              </Link>
            </div>

            <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '18px' }}>{getStepStatus(uploadedFile)}</span>
              <span>3. Run Fault Analysis</span>
              <Link 
                to="/analysis" 
                className={`btn ${uploadedFile ? 'btn-primary' : 'btn-secondary'}`}
                style={{ marginLeft: 'auto', fontSize: '12px', padding: '5px 10px' }}
              >
                Analyze
              </Link>
            </div>

            <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '18px' }}>{getStepStatus(analysisResult)}</span>
              <span>4. View Results & Generate Report</span>
              <Link 
                to="/reports" 
                className={`btn ${getStepClass(analysisResult)}`}
                style={{ marginLeft: 'auto', fontSize: '12px', padding: '5px 10px' }}
              >
                Reports
              </Link>
            </div>
          </div>
        </div>

        {/* Project Status */}
        <div className="card">
          <h3>📈 Project Status</h3>
          <div style={{ marginTop: '20px' }}>
            {uploadedFile ? (
              <div style={{ marginBottom: '15px' }}>
                <strong>📄 Current File:</strong>
                <div style={{ marginTop: '5px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                  <div>Name: {uploadedFile.filename}</div>
                  <div>Size: {uploadedFile.size} bytes</div>
                  <div>Lines: {uploadedFile.lines}</div>
                </div>
              </div>
            ) : (
              <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
                No code file uploaded yet
              </div>
            )}

            {testData && (
              <div style={{ marginBottom: '15px' }}>
                <strong>🧪 Test Data:</strong>
                <div style={{ marginTop: '5px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                  <div>File: {testData.filename}</div>
                </div>
              </div>
            )}

            {analysisResult && (
              <div style={{ marginBottom: '15px' }}>
                <strong>🔍 Last Analysis:</strong>
                <div style={{ marginTop: '5px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                  <div>Total Faults: {analysisResult.total_faults}</div>
                  <div>High Severity: {analysisResult.summary.high_severity}</div>
                  <div>Avg Confidence: {analysisResult.summary.avg_confidence}%</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3>⚡ Quick Actions</h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '15px' }}>
          <Link to="/upload-code" className="btn btn-primary">
            📤 Upload New Code
          </Link>
          {uploadedFile && (
            <Link to="/analysis" className="btn btn-success">
              🔍 Run Analysis
            </Link>
          )}
          {analysisResult && (
            <Link to="/reports" className="btn btn-secondary">
              📊 View Report
            </Link>
          )}
        </div>
      </div>

      {/* About Section */}
      <div className="card">
        <h3>ℹ️ About This Tool</h3>
        <p>
          This AI-Assisted Fault Localization Tool helps developers identify potential fault-prone 
          areas in their source code. The tool uses machine learning algorithms to analyze code 
          patterns and highlight lines that may contain bugs or vulnerabilities.
        </p>
        <div style={{ marginTop: '15px' }}>
          <strong>Supported Languages:</strong> Python (.py), Java (.java), C++ (.cpp), C (.c), JavaScript (.js), TypeScript (.ts)
        </div>
        <div style={{ marginTop: '10px' }}>
          <strong>Analysis Types:</strong> Null Pointer Detection, Logic Errors, Resource Leaks, Type Mismatches, Boundary Errors
        </div>
      </div>
    </div>
  );
};

export default Dashboard;