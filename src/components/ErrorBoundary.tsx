import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error?.message || 'Unexpected application error.' };
  }

  componentDidCatch(error: Error) {
    console.error('LEGACY AI ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#070A12] text-[#F1F5F9] p-6">
          <div className="max-w-lg w-full glass-panel rounded-xl p-8 border border-[#D4AF37]/30">
            <h1 className="font-display text-2xl text-[#D4AF37] mb-3">Something went wrong</h1>
            <p className="text-sm text-slate-300 leading-relaxed mb-6 break-words">
              {this.state.message}
            </p>
            <button
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] transition-colors"
            >
              Reload View
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
