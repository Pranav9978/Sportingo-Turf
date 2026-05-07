import React, { useState } from 'react';
import { testBackendConnection, checkServerStatus } from '../utils/backendTest';

function DebugPanel() {
  const [testing, setTesting] = useState(false);
  const [results, setResults] = useState([]);

  const runTests = async () => {
    setTesting(true);
    setResults([]);
    
    // Check server status
    const serverRunning = await checkServerStatus();
    setResults(prev => [...prev, `Server Status: ${serverRunning ? 'Running' : 'Not Running'}`]);
    
    // Test endpoints
    await testBackendConnection();
    setTesting(false);
  };

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      background: 'white',
      border: '1px solid #ccc',
      padding: '10px',
      borderRadius: '5px',
      zIndex: 1000,
      fontSize: '12px',
      maxWidth: '300px'
    }}>
      <h4>Backend Debug Panel</h4>
      <button 
        onClick={runTests} 
        disabled={testing}
        style={{
          background: testing ? '#ccc' : '#007bff',
          color: 'white',
          border: 'none',
          padding: '5px 10px',
          borderRadius: '3px',
          cursor: testing ? 'not-allowed' : 'pointer'
        }}
      >
        {testing ? 'Testing...' : 'Test Backend'}
      </button>
      
      <div style={{ marginTop: '10px', fontSize: '11px' }}>
        <strong>Console Commands:</strong><br/>
        • testBackend() - Test all endpoints<br/>
        • checkServer() - Check server status
      </div>
    </div>
  );
}

export default DebugPanel;
