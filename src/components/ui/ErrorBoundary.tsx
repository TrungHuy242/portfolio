import { Component, type ReactNode, type ErrorInfo } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100svh',
            background: 'var(--color-paper)',
            color: 'var(--color-ink)',
            display: 'grid',
            placeItems: 'center',
            padding: 'var(--gutter)',
          }}
        >
          <div className="index-box" style={{ padding: 'var(--space-xl)', maxWidth: '32rem' }}>
            <h1 style={{ fontSize: 'var(--text-section)', marginBottom: 'var(--space-md)' }}>
              KHÔNG THỂ HIỂN THỊ TRANG
            </h1>
            <p style={{ marginBottom: 'var(--space-lg)' }}>
              Trình duyệt gặp lỗi khi dựng giao diện. Hãy tải lại trang để khôi phục phiên làm việc.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn btn--ink"
            >
              Tải lại trang
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
