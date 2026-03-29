import React from 'react'
import { AlertTriangle } from 'lucide-react'

export default class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center p-6">
          <div className="crystal-card p-6 text-center max-w-sm w-full">
            <div className="w-14 h-14 rounded-2xl bg-vf-warn/10 flex items-center justify-center mx-auto mb-3">
              <AlertTriangle size={28} className="text-vf-warn" />
            </div>
            <h2 className="text-lg font-display font-bold text-vf-text mb-2">Something went wrong</h2>
            <p className="text-sm text-vf-dim mb-4 leading-relaxed">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="px-6 py-3 rounded-xl bg-vf-accent text-vf-bg font-display font-bold text-sm tap-bounce"
            >
              Try Again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
