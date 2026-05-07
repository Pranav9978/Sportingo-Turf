// Utility to test backend connectivity
export const testBackendConnection = async () => {
  const endpoints = [
    '/slots',
    '/bookings',
    '/payments',
    '/api/slots',
    '/api/bookings',
    '/api/payments'
  ];

  console.log('Testing backend connectivity...');
  
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(`http://localhost:8080${endpoint}`);
      console.log(`✓ ${endpoint}: ${response.status} ${response.statusText}`);
    } catch (error) {
      console.log(`✗ ${endpoint}: ${error.message}`);
    }
  }
};

export const checkServerStatus = () => {
  return fetch('http://localhost:8080')
    .then(response => {
      console.log('Server is running:', response.status);
      return true;
    })
    .catch(error => {
      console.log('Server is not running:', error.message);
      return false;
    });
};

// Make this available globally for debugging
if (typeof window !== 'undefined') {
  window.testBackend = testBackendConnection;
  window.checkServer = checkServerStatus;
}
