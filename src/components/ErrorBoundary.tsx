import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(_error: Error, _errorInfo: ErrorInfo): void {
    // Handled gracefully by fallback UI
  }

  private handleRecover = () => {
    this.setState({ hasError: false });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#1C1917] text-[#FBF9F5] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-xl border border-[#44403C] bg-[#24201E] p-6 space-y-4 text-center">
            <h2 className="font-serif text-xl font-semibold text-[#FDE68A]">
              Đã xảy ra sự cố hiển thị
            </h2>
            <p className="text-sm text-[#D6CEBE]">
              Tiến trình chơi vẫn được giữ nguyên. Nhấn để tiếp tục.
            </p>
            <button
              type="button"
              onClick={this.handleRecover}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-sm font-medium text-[#FBF9F5] cursor-pointer min-h-[42px]"
            >
              <RotateCcw className="w-4 h-4" />
              Tiếp tục
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
