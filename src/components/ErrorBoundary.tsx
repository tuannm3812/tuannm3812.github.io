import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false, error: null };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="band">
          <div role="alert">
            <h2>Something went wrong.</h2>
            <p className="lead mt-4">{this.state.error?.message || 'Please reload this page.'}</p>
            <button type="button" onClick={() => window.location.reload()} className="btn mt-6">
              Reload the page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
