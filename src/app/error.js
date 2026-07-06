'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }) {
  useEffect(() => {
    // Log the error to console
    console.error("Runtime application error caught by boundary:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-gray-50/50">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="size-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <i className="fa-solid fa-triangle-exclamation text-3xl"></i>
        </div>
        <h1 className="text-2xl font-bold text-dark mb-2">Something went wrong!</h1>
        <p className="text-gray-500 mb-8 leading-relaxed text-sm">
          An unexpected error occurred while loading this page. Please try again or go back to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto btn btn-primary1 py-2.5 px-6 font-bold"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-gray-200 text-gray-700 bg-white hover:bg-gray-50 py-3 px-6 rounded-xl font-bold transition-all duration-300 shadow-sm text-sm"
          >
            Go To Home
            <i className="fa-solid fa-arrow-right text-xs"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}
