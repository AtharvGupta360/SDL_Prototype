import React, { useState } from 'react';
import axios from 'axios';

const Analysis = ({ uploadedFile, testData, onAnalysisComplete, analysisResult }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!uploadedFile) {
      setError('Please upload a code file first.');
      return;
    }

    setAnalyzing(true);
    setError('');

    try {
      const response = await axios.post('/api/analyze', {
        filename: uploadedFile.filename
      });

      if (response.data.success) {
        onAnalysisComplete(response.data.analysis);
      } else {
        setError('Analysis failed: ' + response.data.error);
      }
    } catch (err) {
      setError('Analysis failed: ' + (err.response?.data?.error || err.message));
    } finally {
      setAnalyzing(false);
    }
  };

  const renderCodeViewer = () => {
    if (!analysisResult) return null;

    const lines = analysisResult.code_content.split('\n');
    const faultMap = {};
    
    // Create a map of line numbers to fault data
    analysisResult.faults.forEach(fault => {
      faultMap[fault.line_number] = fault;
    });

    return (
      <div className="code-viewer">
        {lines.map((line, index) => {
          const lineNumber = index + 1;
          const fault = faultMap[lineNumber];
          const isFaultLine = !!fault;
          
          return (
            <div
              key={lineNumber}
              className={`code-line ${isFaultLine ? `fault-line ${fault.severity.toLowerCase()}-severity` : ''}`}
              data-tooltip={isFaultLine ? `${fault.fault_type} (${fault.confidence}% confidence)` : ''}
            >
              <div className="line-number">{lineNumber}</div>
              <div className="line-content">
                {line}
                {isFaultLine && (
                  <span style={{ 
                    marginLeft: '10px', 
                    fontSize: '12px', 
                    color: '#dc3545',
                    fontWeight: 'bold'
                  }}>
                    ⚠️ {fault.fault_type}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const getSeverityColor = (severity) => {
    switch (severity.toLowerCase()) {
      case 'high': return '#dc3545';
      case 'medium': return '#ffc107';
      case 'low': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity.toLowerCase()) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  return (
    <div>
      <div className="card">
        <h2>🔍 Fault Analysis</h2>
        <p>
          Run AI-powered fault analysis on your uploaded code. The system will identify 
          potential fault-prone lines and provide confidence scores for each prediction.
        </p>
      </div>

      {/* Analysis Controls */}
      <div className="card">
        <h3>⚙️ Analysis Configuration</h3>
        
        <div className="grid grid-2">
          <div>
            <h4>📄 Source Code</h4>
            {uploadedFile ? (
              <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '4px' }}>
                <div><strong>File:</strong> {uploadedFile.filename}</div>
                <div><strong>Lines:</strong> {uploadedFile.lines}</div>
                <div style={{ color: '#28a745', marginTop: '5px' }}>✅ Ready for analysis</div>
              </div>
            ) : (
              <div style={{ backgroundColor: '#fff3cd', padding: '15px', borderRadius: '4px', color: '#856404' }}>
                ⚠️ No code file uploaded. Please upload a file first.
              </div>
            )}
          </div>

          <div>
            <h4>🧪 Test Data</h4>
            {testData ? (
              <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '4px' }}>
                <div><strong>File:</strong> {testData.filename}</div>
                <div style={{ color: '#28a745', marginTop: '5px' }}>✅ Available for enhanced analysis</div>
              </div>
            ) : (
              <div style={{ backgroundColor: '#e2e3e5', padding: '15px', borderRadius: '4px', color: '#6c757d' }}>
                ℹ️ No test data uploaded. Analysis will use code patterns only.
              </div>
            )}
          </div>
        </div>

        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button
            className="btn btn-primary"
            onClick={handleAnalyze}
            disabled={!uploadedFile || analyzing}
            style={{ fontSize: '16px', padding: '12px 24px' }}
          >
            {analyzing ? '🔄 Analyzing...' : '🚀 Run Fault Analysis'}
          </button>
        </div>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}
      </div>

      {/* Analysis Progress */}
      {analyzing && (
        <div className="card">
          <h3>⏳ Analysis in Progress</h3>
          <div className="loading">
            <p>AI is analyzing your code for potential faults...</p>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: '100%', animation: 'progress 3s ease-in-out' }}
            ></div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '10px', fontSize: '14px', color: '#666' }}>
            Scanning for: Null pointers, Logic errors, Resource leaks, Type mismatches, Boundary errors
          </div>
        </div>
      )}

      {/* Analysis Results */}
      {analysisResult && (
        <>
          {/* Summary Card */}
          <div className="card">
            <h3>📊 Analysis Summary</h3>
            <div className="grid grid-2">
              <div>
                <div style={{ fontSize: '14px', marginBottom: '15px' }}>
                  <strong>File:</strong> {analysisResult.filename}<br />
                  <strong>Analysis Date:</strong> {new Date(analysisResult.analysis_time).toLocaleString()}<br />
                  <strong>Total Lines:</strong> {analysisResult.total_lines}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '24px', textAlign: 'center', marginBottom: '10px' }}>
                  <span style={{ color: '#dc3545', fontWeight: 'bold' }}>
                    {analysisResult.total_faults}
                  </span>
                  <div style={{ fontSize: '14px', color: '#666' }}>Total Faults Detected</div>
                </div>
              </div>
            </div>

            <div className="grid grid-3" style={{ marginTop: '20px' }}>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#f8d7da', borderRadius: '4px' }}>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#dc3545' }}>
                  {analysisResult.summary.high_severity}
                </div>
                <div style={{ fontSize: '12px' }}>🔴 High Severity</div>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#fff3cd', borderRadius: '4px' }}>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#856404' }}>
                  {analysisResult.summary.medium_severity}
                </div>
                <div style={{ fontSize: '12px' }}>🟡 Medium Severity</div>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#d4edda', borderRadius: '4px' }}>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#155724' }}>
                  {analysisResult.summary.low_severity}
                </div>
                <div style={{ fontSize: '12px' }}>🟢 Low Severity</div>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '15px', padding: '10px', backgroundColor: '#e3f2fd', borderRadius: '4px' }}>
              <strong>Average Confidence: {analysisResult.summary.avg_confidence}%</strong>
            </div>
          </div>

          {/* Fault List */}
          <div className="card">
            <h3>🚨 Detected Faults</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Line</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Fault Type</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>Severity</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>Confidence</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {analysisResult.faults.map((fault, index) => (
                    <tr key={index} style={{ borderBottom: '1px solid #dee2e6' }}>
                      <td style={{ padding: '12px', fontWeight: 'bold' }}>
                        {fault.line_number}
                      </td>
                      <td style={{ padding: '12px' }}>
                        {fault.fault_type}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        <span style={{ color: getSeverityColor(fault.severity) }}>
                          {getSeverityIcon(fault.severity)} {fault.severity}
                        </span>
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        <span 
                          style={{ 
                            backgroundColor: fault.confidence > 0.8 ? '#d4edda' : fault.confidence > 0.6 ? '#fff3cd' : '#f8d7da',
                            color: fault.confidence > 0.8 ? '#155724' : fault.confidence > 0.6 ? '#856404' : '#721c24',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '12px',
                            fontWeight: 'bold'
                          }}
                        >
                          {(fault.confidence * 100).toFixed(0)}%
                        </span>
                      </td>
                      <td style={{ padding: '12px' }}>
                        {fault.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Code Viewer */}
          <div className="card">
            <h3>📝 Code with Highlighted Faults</h3>
            <p style={{ marginBottom: '15px', color: '#666' }}>
              Click on highlighted lines to see fault details. Colors indicate severity levels.
            </p>
            {renderCodeViewer()}
            
            <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
              <div><span style={{ color: '#dc3545' }}>🔴 Red:</span> High severity faults</div>
              <div><span style={{ color: '#ffc107' }}>🟡 Yellow:</span> Medium severity faults</div>
              <div><span style={{ color: '#28a745' }}>🟢 Green:</span> Low severity faults</div>
            </div>
          </div>
        </>
      )}

      {/* Next Steps */}
      {analysisResult && (
        <div className="card">
          <h3>🎯 Next Steps</h3>
          <div className="grid grid-2">
            <div>
              <h4>📋 Recommended Actions</h4>
              <ul style={{ marginLeft: '20px' }}>
                <li>Review high-severity faults first</li>
                <li>Focus on lines with confidence &gt; 80%</li>
                <li>Add unit tests for detected fault areas</li>
                <li>Consider code refactoring for complex sections</li>
              </ul>
            </div>
            <div>
              <h4>📊 Generate Report</h4>
              <p style={{ fontSize: '14px', marginBottom: '15px' }}>
                Create a detailed report with all findings for documentation and team review.
              </p>
              <a href="/reports" className="btn btn-success">
                📄 View & Download Report
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analysis;