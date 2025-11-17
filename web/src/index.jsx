import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Clear any existing content first
const rootElement = document.getElementById('root')
if (rootElement) {
  rootElement.innerHTML = ''
}

// Only create root once
if (!rootElement._reactRoot) {
  rootElement._reactRoot = ReactDOM.createRoot(rootElement)
}

rootElement._reactRoot.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)