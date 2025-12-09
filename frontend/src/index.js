import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App'
import { startMockServer } from './mocks/startMockServer'

if (import.meta.env.DEV) {
  startMockServer()
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

