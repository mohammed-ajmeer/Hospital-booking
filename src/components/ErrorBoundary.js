import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    this.setState({ info });
    // You can also log the error to an external service here
    console.error('ErrorBoundary caught an error', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{padding: 24, color: '#2D3748'}}>
          <h2>Something went wrong</h2>
          <p style={{whiteSpace: 'pre-wrap', background: '#fff', padding: 12, borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.08)'}}>
            {String(this.state.error)}
          </p>
          {this.state.info && (
            <details style={{marginTop: 12}}>
              {this.state.info.componentStack}
            </details>
          )}
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;