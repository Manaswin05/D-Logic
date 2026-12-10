import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('D-LOGIC render error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', height: '100vh', background: '#0A0A0A',
          color: '#fff', fontFamily: 'monospace', gap: '12px', padding: '24px',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '32px' }}>⚠️</span>
          <h2 style={{ margin: 0 }}>D-LOGIC failed to load</h2>
          <p style={{ color: '#888', margin: 0 }}>
            {this.state.error?.message || 'An unexpected error occurred'}
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: '8px', padding: '8px 20px', background: '#22c55e',
              border: 'none', borderRadius: '6px', color: '#fff',
              cursor: 'pointer', fontSize: '14px'
            }}
          >
            Reload
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
)
