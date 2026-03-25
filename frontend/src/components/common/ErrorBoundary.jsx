import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught runtime error:", error, errorInfo);
    this.setState({ error, errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-rose-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl border border-rose-100">
            <div className="flex items-center gap-3 mb-4 border-b border-rose-100 pb-4">
              <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center text-rose-600">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-rose-900">Application Error</h1>
                <p className="text-rose-600 font-medium">Something went wrong while rendering this page.</p>
              </div>
            </div>
            
            <div className="bg-slate-900 p-4 rounded-xl overflow-auto text-rose-300 text-sm font-mono max-h-64 mt-4 shadow-inner">
              <p className="font-bold text-rose-400 mb-2">{this.state.error && this.state.error.toString()}</p>
              <p className="text-slate-400 whitespace-pre-wrap">{this.state.errorInfo && this.state.errorInfo.componentStack}</p>
            </div>
            
            <div className="mt-6 flex justify-end gap-3">
              <button 
                onClick={() => window.location.href = '/'} 
                className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-rose-600/20"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
