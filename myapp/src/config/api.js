// Get backend URL from environment variable or auto-detect
export const getBackendURL = () => {
  // Priority 1: Use .env variable if set
  if (process.env.REACT_APP_API_URL && process.env.REACT_APP_API_URL.trim()) {
    console.log('✓ Using API URL from .env:', process.env.REACT_APP_API_URL);
    return process.env.REACT_APP_API_URL;
  }
  
  // Priority 2: For development, use localhost if on local machine
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:5000';
  }
  
  // Priority 3: For LAN access, use the hostname from the URL
  // This way, the frontend automatically uses the same IP as it's accessed from
  const protocol = window.location.protocol;
  const backendUrl = `${protocol}//${window.location.hostname}:5000`;
  console.log('🌐 Auto-detected backend URL:', backendUrl);
  return backendUrl;
};

export const BACKEND_URL = getBackendURL();

console.log('🌐 Backend URL:', BACKEND_URL);
