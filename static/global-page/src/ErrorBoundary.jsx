import React from 'react';

export class ErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  // Deliberately do not log error objects or component props: later views may
  // contain sensitive investigation context. Use redacted event codes if added.
  render() {
    if (this.state.failed) {
      return (
        <main className="render-error" role="alert">
          <p className="eyebrow">AFTER SHOCK / VIEW UNAVAILABLE</p>
          <h1>The workspace could not be rendered.</h1>
          <p>No operational action was performed. Reload to try again.</p>
          <button type="button" onClick={() => window.location.reload()}>Reload workspace</button>
        </main>
      );
    }
    return this.props.children;
  }
}
