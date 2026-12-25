import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="page" style={{ padding: 40 }}>
          <div className="card" style={{ padding: 32, textAlign: 'center' }}>
            <h1>Something went wrong</h1>
            <p style={{ color: 'var(--c-text-muted)' }}>
              {String(this.state.error?.message || this.state.error)}
            </p>
            <button
              className="button button-primary"
              onClick={() => { this.setState({ error: null }); window.location.reload() }}
            >
              Reload page
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}