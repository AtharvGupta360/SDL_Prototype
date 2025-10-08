import React, { useState } from 'react';
import axios from 'axios';

const Reports = ({ analysisResult }) => {
  const [generatingReport, setGeneratingReport] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(null);
  const [error, setError] = useState('');

  const handleGenerateReport = async () => {
    if (!analysisResult) {
      setError('No analysis data available. Please run analysis first.');
      return;
    }

    setGeneratingReport(true);
    setError('');

    try {
      const response = await axios.post('/api/generate-report', {
        analysis: analysisResult
      });

      if (response.data.success) {
        setReportGenerated(response.data);
      } else {
        setError('Report generation failed: ' + response.data.error);
      }
    } catch (err) {
      setError('Report generation failed: ' + (err.response?.data?.error || err.message));
    } finally {
      setGeneratingReport(false);
    }
  };

  const downloadReport = (filename) => {
    window.open(`/api/download-report/${filename}`, '_blank');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSeverityStats = () => {
    if (!analysisResult) return { high: 0, medium: 0, low: 0 };
    return {
      high: analysisResult.summary.high_severity,
      medium: analysisResult.summary.medium_severity,
      low: analysisResult.summary.low_severity
    };
  };

  const getFaultsByType = () => {
    if (!analysisResult) return {};
    const faultTypes = {};
    analysisResult.faults.forEach(fault => {
      faultTypes[fault.fault_type] = (faultTypes[fault.fault_type] || 0) + 1;
    });
    return faultTypes;
  };

  const renderFaultDistributionChart = () => {
    const stats = getSeverityStats();
    const total = stats.high + stats.medium + stats.low;
    
    if (total === 0) return null;

    const highPercent = (stats.high / total) * 100;
    const mediumPercent = (stats.medium / total) * 100;
    const lowPercent = (stats.low / total) * 100;

    return (
      <div style={{ height: '20px', display: 'flex', borderRadius: '4px', overflow: 'hidden', marginTop: '10px' }}>
        {highPercent > 0 && (
          <div 
            style={{ 
              backgroundColor: '#dc3545', 
              width: `${highPercent}%`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '12px',
              fontWeight: 'bold'
            }}
          >
            {highPercent > 15 && `${Math.round(highPercent)}%`}
          </div>
        )}
        {mediumPercent > 0 && (
          <div 
            style={{ 
              backgroundColor: '#ffc107', 
              width: `${mediumPercent}%`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'black',
              fontSize: '12px',
              fontWeight: 'bold'
            }}
          >
            {mediumPercent > 15 && `${Math.round(mediumPercent)}%`}
          </div>
        )}
        {lowPercent > 0 && (
          <div 
            style={{ 
              backgroundColor: '#28a745', 
              width: `${lowPercent}%`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '12px',
              fontWeight: 'bold'
            }}
          >
            {lowPercent > 15 && `${Math.round(lowPercent)}%`}
          </div>
        )}
      </div>
    );
  };

  return (
    <div>
      <div className="card">
        <h2>📊 Analysis Reports</h2>
        <p>
          Generate and download comprehensive reports of your fault analysis results. 
          Reports include detailed findings, statistics, and recommendations.
        </p>
      </div>

      {!analysisResult ? (
        <div className="card">
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>📋</div>
            <h3>No Analysis Data Available</h3>
            <p>Please run fault analysis first to generate reports.</p>
            <a href="/analysis" className="btn btn-primary">
              🔍 Go to Analysis
            </a>
          </div>
        </div>
      ) : (
        <>
          {/* Report Summary */}
          <div className="card">
            <h3>📈 Report Summary</h3>
            <div className="grid grid-2">
              <div>
                <h4>📄 Analysis Details</h4>
                <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '4px' }}>
                  <div><strong>File:</strong> {analysisResult.filename}</div>
                  <div><strong>Date:</strong> {formatDate(analysisResult.analysis_time)}</div>
                  <div><strong>Total Lines:</strong> {analysisResult.total_lines}</div>
                  <div><strong>Faults Found:</strong> {analysisResult.total_faults}</div>
                  <div><strong>Avg Confidence:</strong> {analysisResult.summary.avg_confidence}%</div>
                </div>
              </div>
              <div>
                <h4>🎯 Severity Breakdown</h4>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span>🔴 High Severity:</span>
                    <strong>{getSeverityStats().high}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span>🟡 Medium Severity:</span>
                    <strong>{getSeverityStats().medium}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span>🟢 Low Severity:</span>
                    <strong>{getSeverityStats().low}</strong>
                  </div>
                  {renderFaultDistributionChart()}
                </div>
              </div>
            </div>
          </div>

          {/* Fault Types Analysis */}
          <div className="card">
            <h3>🔍 Fault Types Distribution</h3>
            <div className="grid grid-3">
              {Object.entries(getFaultsByType()).map(([type, count]) => (
                <div key={type} style={{ 
                  padding: '15px', 
                  border: '1px solid #dee2e6', 
                  borderRadius: '4px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff' }}>
                    {count}
                  </div>
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    {type}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Priority Faults */}
          <div className="card">
            <h3>⚠️ Top Priority Faults</h3>
            <p>High-confidence faults that require immediate attention:</p>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Priority</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Line</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Type</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>Confidence</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Action Required</th>
                  </tr>
                </thead>
                <tbody>
                  {analysisResult.faults
                    .filter(fault => fault.confidence > 0.7)
                    .slice(0, 5)
                    .map((fault, index) => (
                      <tr key={index} style={{ borderBottom: '1px solid #dee2e6' }}>
                        <td style={{ padding: '12px' }}>
                          <span style={{ 
                            backgroundColor: index < 2 ? '#dc3545' : '#ffc107',
                            color: 'white',
                            padding: '2px 6px',
                            borderRadius: '3px',
                            fontSize: '12px',
                            fontWeight: 'bold'
                          }}>
                            {index < 2 ? 'URGENT' : 'HIGH'}
                          </span>
                        </td>
                        <td style={{ padding: '12px', fontWeight: 'bold' }}>
                          {fault.line_number}
                        </td>
                        <td style={{ padding: '12px' }}>
                          {fault.fault_type}
                        </td>
                        <td style={{ padding: '12px', textAlign: 'center' }}>
                          <span style={{ 
                            color: fault.confidence > 0.8 ? '#155724' : '#856404',
                            fontWeight: 'bold'
                          }}>
                            {(fault.confidence * 100).toFixed(0)}%
                          </span>
                        </td>
                        <td style={{ padding: '12px' }}>
                          <span style={{ fontSize: '12px', color: '#666' }}>
                            Review and fix immediately
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Report Generation */}
          <div className="card">
            <h3>📄 Generate Detailed Report</h3>
            <div className="grid grid-2">
              <div>
                <h4>📋 Report Contents</h4>
                <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
                  <li>Executive summary with key findings</li>
                  <li>Detailed fault list with line numbers</li>
                  <li>Severity and confidence analysis</li>
                  <li>Fault type distribution statistics</li>
                  <li>Recommendations for remediation</li>
                  <li>Code quality assessment</li>
                </ul>
              </div>
              <div>
                <h4>💾 Download Options</h4>
                <div style={{ marginTop: '15px' }}>
                  <button
                    className="btn btn-primary"
                    onClick={handleGenerateReport}
                    disabled={generatingReport}
                    style={{ width: '100%', marginBottom: '10px' }}
                  >
                    {generatingReport ? '🔄 Generating...' : '📄 Generate Text Report'}
                  </button>
                  
                  {reportGenerated && (
                    <button
                      className="btn btn-success"
                      onClick={() => downloadReport(reportGenerated.report_filename)}
                      style={{ width: '100%' }}
                    >
                      💾 Download Report
                    </button>
                  )}
                </div>
              </div>
            </div>

            {error && (
              <div className="alert alert-error">
                {error}
              </div>
            )}

            {reportGenerated && (
              <div className="alert alert-success">
                ✅ Report generated successfully! File: {reportGenerated.report_filename}
              </div>
            )}
          </div>

          {/* Recommendations */}
          <div className="card">
            <h3>💡 Recommendations</h3>
            <div className="grid grid-2">
              <div>
                <h4>🎯 Immediate Actions</h4>
                <ol style={{ marginLeft: '20px' }}>
                  <li>Address all high-severity faults (confidence &gt; 80%)</li>
                  <li>Review null pointer access patterns</li>
                  <li>Add input validation for boundary conditions</li>
                  <li>Implement proper error handling</li>
                </ol>
              </div>
              <div>
                <h4>🚀 Long-term Improvements</h4>
                <ol style={{ marginLeft: '20px' }}>
                  <li>Increase unit test coverage</li>
                  <li>Implement static code analysis in CI/CD</li>
                  <li>Regular code quality reviews</li>
                  <li>Team training on secure coding practices</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Metrics Dashboard */}
          <div className="card">
            <h3>📊 Quality Metrics</h3>
            <div className="grid grid-3">
              <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#dc3545' }}>
                  {((analysisResult.total_faults / analysisResult.total_lines) * 100).toFixed(1)}%
                </div>
                <div style={{ fontSize: '14px', color: '#666' }}>Fault Density</div>
                <div style={{ fontSize: '12px', marginTop: '5px' }}>Faults per 100 lines</div>
              </div>
              
              <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#28a745' }}>
                  {analysisResult.summary.avg_confidence}%
                </div>
                <div style={{ fontSize: '14px', color: '#666' }}>Avg Confidence</div>
                <div style={{ fontSize: '12px', marginTop: '5px' }}>Prediction accuracy</div>
              </div>
              
              <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#007bff' }}>
                  {Math.round((analysisResult.total_lines - analysisResult.total_faults) / analysisResult.total_lines * 100)}%
                </div>
                <div style={{ fontSize: '14px', color: '#666' }}>Clean Code</div>
                <div style={{ fontSize: '12px', marginTop: '5px' }}>Lines without faults</div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Reports;