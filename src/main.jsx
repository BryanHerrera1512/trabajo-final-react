import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

document.body.style.margin = 0;
document.body.style.fontFamily = "'Poppins', sans-serif";
document.body.style.backgroundColor = "#f8f9fa";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.minHeight = "100vh";

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
