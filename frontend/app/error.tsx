'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global Error:', error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container-padded text-center max-w-2xl">
        {/* Error Icon */}
        <div className="mb-8">
          <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto bg-red-500/20 rounded-full flex items-center justify-center mb-6">
            <svg 
              className="w-10 h-10 sm:w-12 sm:h-12 text-red-500" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Oops! Terjadi Kesalahan
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-md mx-auto">
            Konten tidak tersedia saat ini. Silakan coba lagi atau kembali ke halaman utama.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={reset}
            className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 min-h-[44px]"
          >
            Coba Lagi
          </button>
          
          <Link 
            href="/"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 px-8 py-3 rounded-full font-medium transition-all duration-300 min-h-[44px] flex items-center justify-center"
          >
            Kembali ke Beranda
          </Link>
        </div>

        {/* Error Details (Development) */}
        {process.env.NODE_ENV === 'development' && (
          <details className="mt-8 text-left bg-red-500/10 border border-red-500/20 rounded-lg p-4">
            <summary className="text-red-400 cursor-pointer font-medium mb-2">
              Error Details (Development Mode)
            </summary>
            <pre className="text-xs sm:text-sm text-red-300 overflow-x-auto whitespace-pre-wrap break-words">
              {error.message}
              {error.stack && (
                <>
                  <br />
                  <br />
                  Stack Trace:
                  <br />
                  {error.stack}
                </>
              )}
            </pre>
          </details>
        )}
      </div>
    </main>
  );
}
