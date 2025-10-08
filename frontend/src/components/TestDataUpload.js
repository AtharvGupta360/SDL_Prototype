import React, { useState } from 'react';
import axios from 'axios';

const TestDataUpload = ({ onTestDataUploaded, currentTestData }) => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setMessage('');
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setMessage('');
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage('Please select a file first.');
      return;
    }

    setUploading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('/api/upload-testdata', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.success) {
        setMessage('Test data uploaded successfully!');
        onTestDataUploaded(response.data);
      } else {
        setMessage('Upload failed: ' + response.data.error);
      }
    } catch (error) {
      setMessage('Upload failed: ' + (error.response?.data?.error || error.message));
    } finally {
      setUploading(false);
    }
  };

  const createSampleTestData = (type) => {
    let content = '';
    let filename = '';

    switch (type) {
      case 'coverage':
        content = `Line,Coverage,Tests_Hit
1,true,test_basic_addition
2,true,test_basic_addition
3,false,
4,true,test_division
5,false,
6,true,test_division
7,true,test_edge_cases
8,false,
9,true,test_edge_cases
10,false,`;
        filename = 'coverage_report.csv';
        break;
      case 'unittest':
        content = `Test Name,Status,Duration,Error Message
test_basic_addition,PASS,0.001,
test_basic_subtraction,PASS,0.002,
test_division_by_zero,FAIL,0.003,ZeroDivisionError: division by zero
test_multiplication,PASS,0.001,
test_negative_numbers,FAIL,0.004,AssertionError: Expected -10 but got 10
test_edge_cases,PASS,0.005,`;
        filename = 'unittest_results.csv';
        break;
      case 'performance':
        content = `Function,Execution_Time_ms,Memory_Usage_MB,CPU_Usage_Percent
calculate_sum,12.5,2.1,15.3
process_array,45.2,8.7,32.1
validate_input,3.1,0.5,5.2
generate_report,156.8,25.4,45.7
cleanup_resources,8.9,1.2,8.1`;
        filename = 'performance_metrics.csv';
        break;
      default:
        return;
    }

    const sampleFile = new File([content], filename, { type: 'text/csv' });
    setFile(sampleFile);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div>
      <div className="card">
        <h2>🧪 Upload Test Data</h2>
        <p>
          Upload test coverage reports, unit test results, or performance metrics to enhance fault analysis. 
          This step is optional but helps improve prediction accuracy.
        </p>
      </div>

      {currentTestData && (
        <div className="card">
          <h3>📄 Current Test Data</h3>
          <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '4px' }}>
            <div><strong>File:</strong> {currentTestData.filename}</div>
            <div style={{ marginTop: '10px', color: '#28a745' }}>
              ✅ Test data is available for analysis
            </div>
          </div>
        </div>
      )}

      <div className="card">
        <h3>📁 Upload Test File</h3>
        
        {/* Drag and Drop Area */}
        <div
          className={`upload-area ${dragActive ? 'drag-active' : ''}`}
          style={{
            border: '2px dashed #ccc',
            borderRadius: '8px',
            padding: '40px',
            textAlign: 'center',
            marginBottom: '20px',
            backgroundColor: dragActive ? '#f0f8ff' : '#fafafa',
            borderColor: dragActive ? '#007bff' : '#ccc',
            cursor: 'pointer'
          }}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById('test-file-input').click()}
        >
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>🧪</div>
          <div style={{ fontSize: '18px', marginBottom: '10px' }}>
            {file ? file.name : 'Drop your test data file here or click to browse'}
          </div>
          <div style={{ color: '#666', fontSize: '14px' }}>
            Supported formats: .csv, .json, .txt, .xml (Coverage reports, Test results, etc.)
          </div>
          {file && (
            <div style={{ marginTop: '10px', color: '#007bff' }}>
              📊 Size: {formatFileSize(file.size)}
            </div>
          )}
        </div>

        <input
          id="test-file-input"
          type="file"
          accept=".csv,.json,.txt,.xml,.log"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button 
            className="btn btn-primary"
            onClick={handleUpload}
            disabled={!file || uploading}
          >
            {uploading ? 'Uploading...' : '📤 Upload Test Data'}
          </button>
          
          {file && (
            <button 
              className="btn btn-secondary"
              onClick={() => {
                setFile(null);
                setMessage('');
                document.getElementById('test-file-input').value = '';
              }}
            >
              Clear
            </button>
          )}
        </div>

        {message && (
          <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}
      </div>

      {/* Sample Test Data */}
      <div className="card">
        <h3>📋 Sample Test Data</h3>
        <p>Need test data? Generate sample files to see how test data enhances fault detection:</p>
        
        <div className="grid grid-3">
          <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }}>
            <h4>📊 Code Coverage</h4>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Line-by-line coverage data showing which code was executed during tests
            </p>
            <button 
              className="btn btn-secondary"
              style={{ fontSize: '12px' }}
              onClick={() => createSampleTestData('coverage')}
            >
              Generate Sample
            </button>
          </div>

          <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }}>
            <h4>🧩 Unit Test Results</h4>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Test execution results with pass/fail status and error messages
            </p>
            <button 
              className="btn btn-secondary"
              style={{ fontSize: '12px' }}
              onClick={() => createSampleTestData('unittest')}
            >
              Generate Sample
            </button>
          </div>

          <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }}>
            <h4>⚡ Performance Metrics</h4>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Execution time and resource usage data for performance analysis
            </p>
            <button 
              className="btn btn-secondary"
              style={{ fontSize: '12px' }}
              onClick={() => createSampleTestData('performance')}
            >
              Generate Sample
            </button>
          </div>
        </div>
      </div>

      {/* Information Section */}
      <div className="card">
        <h3>ℹ️ Supported Test Data Types</h3>
        <div className="grid grid-2">
          <div>
            <h4>📈 Coverage Reports</h4>
            <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
              <li>Line coverage data</li>
              <li>Branch coverage information</li>
              <li>Function coverage metrics</li>
              <li>Test execution traces</li>
            </ul>
          </div>
          <div>
            <h4>🧪 Test Results</h4>
            <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
              <li>Unit test outcomes</li>
              <li>Integration test results</li>
              <li>Error logs and stack traces</li>
              <li>Performance benchmarks</li>
            </ul>
          </div>
        </div>
        
        <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#e3f2fd', borderRadius: '4px' }}>
          <strong>💡 Pro Tip:</strong> Higher quality test data leads to more accurate fault predictions. 
          Include both passing and failing test cases for best results.
        </div>
      </div>
    </div>
  );
};

export default TestDataUpload;