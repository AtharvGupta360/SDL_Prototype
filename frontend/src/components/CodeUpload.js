import React, { useState } from 'react';
import axios from 'axios';

const CodeUpload = ({ onFileUploaded, currentFile }) => {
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
      const response = await axios.post('/api/upload-code', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.success) {
        setMessage('File uploaded successfully!');
        onFileUploaded(response.data);
      } else {
        setMessage('Upload failed: ' + response.data.error);
      }
    } catch (error) {
      setMessage('Upload failed: ' + (error.response?.data?.error || error.message));
    } finally {
      setUploading(false);
    }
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
        <h2>📤 Upload Source Code</h2>
        <p>Upload your source code file for fault analysis. Supported formats: .py, .java, .cpp, .c, .js, .ts</p>
      </div>

      {currentFile && (
        <div className="card">
          <h3>📄 Current File</h3>
          <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '4px' }}>
            <div><strong>Name:</strong> {currentFile.filename}</div>
            <div><strong>Size:</strong> {currentFile.size} bytes</div>
            <div><strong>Lines:</strong> {currentFile.lines}</div>
          </div>
        </div>
      )}

      <div className="card">
        <h3>🆕 Upload New File</h3>
        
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
          onClick={() => document.getElementById('file-input').click()}
        >
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>📁</div>
          <div style={{ fontSize: '18px', marginBottom: '10px' }}>
            {file ? file.name : 'Drop your file here or click to browse'}
          </div>
          <div style={{ color: '#666', fontSize: '14px' }}>
            Supported: .py, .java, .cpp, .c, .js, .ts (Max 16MB)
          </div>
          {file && (
            <div style={{ marginTop: '10px', color: '#007bff' }}>
              📊 Size: {formatFileSize(file.size)}
            </div>
          )}
        </div>

        <input
          id="file-input"
          type="file"
          accept=".py,.java,.cpp,.c,.js,.ts,.txt"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button 
            className="btn btn-primary"
            onClick={handleUpload}
            disabled={!file || uploading}
          >
            {uploading ? 'Uploading...' : '📤 Upload File'}
          </button>
          
          {file && (
            <button 
              className="btn btn-secondary"
              onClick={() => {
                setFile(null);
                setMessage('');
                document.getElementById('file-input').value = '';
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

      {/* Sample Files Section */}
      <div className="card">
        <h3>📋 Sample Files</h3>
        <p>Don't have a file ready? Use one of these sample files to test the tool:</p>
        
        <div className="grid grid-3">
          <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }}>
            <h4>🐍 calculator.py</h4>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Simple calculator with potential division by zero issues
            </p>
            <button 
              className="btn btn-secondary"
              style={{ fontSize: '12px' }}
              onClick={() => {
                // In a real app, this would fetch the sample file
                const sampleFile = new File(['# Sample Python calculator\ndef divide(a, b):\n    return a / b  # Potential division by zero\n\nresult = divide(10, 0)'], 'calculator.py', { type: 'text/plain' });
                setFile(sampleFile);
              }}
            >
              Use Sample
            </button>
          </div>

          <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }}>
            <h4>☕ LinkedList.java</h4>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Linked list with null pointer vulnerabilities
            </p>
            <button 
              className="btn btn-secondary"
              style={{ fontSize: '12px' }}
              onClick={() => {
                const sampleFile = new File(['// Sample Java LinkedList\npublic class Node {\n    int data;\n    Node next;\n    \n    public void traverse() {\n        Node current = this;\n        while(current != null) {\n            System.out.println(current.data);\n            current = current.next; // Potential null pointer\n        }\n    }\n}'], 'LinkedList.java', { type: 'text/plain' });
                setFile(sampleFile);
              }}
            >
              Use Sample
            </button>
          </div>

          <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }}>
            <h4>⚙️ array_utils.cpp</h4>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Array utilities with boundary check issues
            </p>
            <button 
              className="btn btn-secondary"
              style={{ fontSize: '12px' }}
              onClick={() => {
                const sampleFile = new File(['// Sample C++ array utilities\n#include <iostream>\n\nint getElement(int arr[], int index, int size) {\n    return arr[index]; // No boundary check\n}\n\nint main() {\n    int data[5] = {1,2,3,4,5};\n    int value = getElement(data, 10, 5); // Out of bounds\n    return 0;\n}'], 'array_utils.cpp', { type: 'text/plain' });
                setFile(sampleFile);
              }}
            >
              Use Sample
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeUpload;