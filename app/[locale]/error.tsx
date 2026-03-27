'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-navy text-white flex flex-col items-center justify-center p-6 relative overflow-hidden grain-overlay">
      <div className="text-center z-10 relative">
        <h1 className="text-display font-sora font-black leading-none text-error opacity-90 mb-6">
          System Error
        </h1>
        <p className="text-h3 md:text-h2 font-sora mb-8 text-text-primary">
          Something went wrong.
        </p>
        <p className="text-body-lg text-text-secondary max-w-md mx-auto mb-12">
          An unexpected error occurred in the application. We've been notified and are looking into it.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" size="lg" onClick={() => reset()}>
            Try Again
          </Button>
          <Button variant="secondary" size="lg" href="/">
            Return Home
          </Button>
        </div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-error/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />
      <div className="absolute inset-0 grid-lines opacity-50 pointer-events-none" />
    </div>
  );
}
