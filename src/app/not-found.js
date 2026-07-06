'use client';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <img src="/assets/images/all-images/error-img1.png" alt="" width={300} />
      <h1 className="text-5xl font-bold text-primary mb-4">404 - Page Not Found</h1>
      <p className="text-lg text-gray-600 mb-6">
        Sorry, the page you are looking for doesn't exist.
      </p>
      <div className="mt-4 flex flex-wrap gap-2 relative">
                <Link href="/" className="group btn btn-primary1">
                  Go To Home
                  <span className="btn-primary1-icon">
                    <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </Link>
              </div>
    </div>
  );
}
