import { Component, ErrorInfo, ReactNode } from 'react';
import { ItsLifeLogo } from './ItsLifeLogo';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected rendering error.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ItsLife ErrorBoundary caught:', error, info);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-dvh items-center justify-center bg-[#FAF8F5] px-6 text-[#18181B]">
          <div className="tactile-surface max-w-md rounded-3xl p-7 text-center space-y-4">
            <div className="flex justify-center">
              <ItsLifeLogo className="h-12 w-12" />
            </div>
            <p className="meta-label text-[10px] font-bold text-[#B45309]">
              ITSLIFE // RECOVERY
            </p>
            <h1 className="display-heading text-2xl font-bold text-[#18181B]">
              Halaman sempat terputus
            </h1>
            <p className="text-xs leading-relaxed text-[#52525B]">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="tactile-btn-primary rounded-xl px-5 py-2.5 text-xs font-bold"
            >
              Muat Ulang / Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
