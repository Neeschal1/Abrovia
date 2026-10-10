import React from "react";

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Page crashed:", error, info?.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center gap-3 bg-background px-6 text-center">
          <p className="text-xl font-bold text-text">Something went wrong</p>
          <p className="max-w-md text-[13px] leading-6 text-mutedtext">
            {this.state.error?.message || "An unexpected error stopped this page."}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="h-11 cursor-pointer rounded-[20px] bg-primary px-6 text-[13px] font-semibold text-white transition hover:bg-primarydark"
            >
              Reload Page
            </button>
            <a
              href="/"
              className="flex h-11 items-center rounded-[20px] border border-border px-6 text-[13px] font-semibold text-text transition hover:border-primary hover:text-primary"
            >
              Go Home
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
