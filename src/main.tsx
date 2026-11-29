import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class RootErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            backgroundColor: '#0C1736',
            color: '#DCE8FF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            fontFamily: 'IBM Plex Mono, monospace',
          }}
        >
          <div style={{ maxWidth: '420px', textAlign: 'center' }}>
            <p style={{ fontSize: '12px', letterSpacing: '0.16em', opacity: 0.7 }}>
              AN / 001 — APANSHULA ANI
            </p>
            <p style={{ marginTop: '12px', fontSize: '14px', lineHeight: 1.6 }}>
              Something interrupted the interactive view. Reload the page to restore it.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                marginTop: '20px',
                padding: '8px 18px',
                border: '1px solid #93C5FD',
                background: '#2B59C3',
                color: '#EFF6FF',
                cursor: 'pointer',
                fontSize: '11px',
                letterSpacing: '0.14em',
              }}
            >
              RELOAD
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

(window as unknown as { __AN_MOUNTED__?: boolean }).__AN_MOUNTED__ = true;

createRoot(document.getElementById('root')!).render(
  <RootErrorBoundary>
    <App />
  </RootErrorBoundary>
);
