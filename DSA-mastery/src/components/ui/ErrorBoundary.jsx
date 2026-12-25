import { Component } from 'react'
import { AlertTriangle, Home, RotateCcw } from 'lucide-react'
import Button from './Button.jsx'

/**
 * Production React Error Boundary to gracefully catch runtime errors
 * and offer instant recovery without leaving a blank screen.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.',
    }
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught:', error, info)
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children
    }

    return (
      <div className="min-h-dvh flex items-center justify-center p-4 bg-[#050a18] text-slate-100">
        <div className="surface-card max-w-md w-full rounded-2xl p-6 sm:p-8 text-center space-y-5">
          <div className="size-12 mx-auto rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-300">
            <AlertTriangle className="size-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-slate-100">Something went wrong</h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your saved progress in local storage is completely safe. Reload this page or return to the Dashboard.
            </p>
            {this.state.message && (
              <p className="text-xs font-mono text-rose-300/90 bg-slate-950/70 border border-slate-800 rounded-lg p-2 mt-2 break-words">
                {this.state.message}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <Button
              variant="primary"
              size="sm"
              onClick={() => window.location.reload()}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Reload Page
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                this.setState({ hasError: false, message: '' })
                window.location.assign('/')
              }}
            >
              <Home className="size-4" aria-hidden="true" />
              Go to Dashboard
            </Button>
          </div>
        </div>
      </div>
    )
  }
}
