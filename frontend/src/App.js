import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import CodeUpload from './components/CodeUpload';
import TestDataUpload from './components/TestDataUpload';
import Analysis from './components/Analysis';
import Reports from './components/Reports';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [testData, setTestData] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);

  useEffect(() => {
    // Check if user is already logged in (in a real app, check token validity)
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setUploadedFile(null);
    setTestData(null);
    setAnalysisResult(null);
    localStorage.removeItem('user');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <div className="App">
        <Header user={user} onLogout={handleLogout} />
        <div className="container">
          <Routes>
            <Route 
              path="/" 
              element={
                <Dashboard 
                  uploadedFile={uploadedFile}
                  testData={testData}
                  analysisResult={analysisResult}
                />
              } 
            />
            <Route 
              path="/upload-code" 
              element={
                <CodeUpload 
                  onFileUploaded={setUploadedFile}
                  currentFile={uploadedFile}
                />
              } 
            />
            <Route 
              path="/upload-testdata" 
              element={
                <TestDataUpload 
                  onTestDataUploaded={setTestData}
                  currentTestData={testData}
                />
              } 
            />
            <Route 
              path="/analysis" 
              element={
                <Analysis 
                  uploadedFile={uploadedFile}
                  testData={testData}
                  onAnalysisComplete={setAnalysisResult}
                  analysisResult={analysisResult}
                />
              } 
            />
            <Route 
              path="/reports" 
              element={
                <Reports 
                  analysisResult={analysisResult}
                />
              } 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;