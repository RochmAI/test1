import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy text-white flex flex-col items-center justify-center p-6 relative overflow-hidden grain-overlay">
      <div className="text-center z-10 relative">
        <h1 className="text-[12rem] md:text-[20rem] font-sora font-black leading-none bg-clip-text text-transparent bg-gradient-to-br from-sapphire to-cyan animate-float-404 opacity-80">
          404
        </h1>
        <p className="text-h3 md:text-h2 font-sora mt-[-2rem] md:mt-[-4rem] mb-8 text-text-primary">
          Page Not Found
        </p>
        <p className="text-body-lg text-text-secondary max-w-md mx-auto mb-12">
          The link you followed may be broken, or the page may have been removed.
        </p>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center rounded-md bg-sapphire px-8 text-btn-lg text-white hover:bg-sapphire-light transition-colors shadow-glow"
        >
          Return Home
        </Link>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-glow-sapphire blur-[120px] rounded-full opacity-30 mix-blend-screen pointer-events-none" />
      <div className="absolute inset-0 grid-lines opacity-50 pointer-events-none" />
    </div>
  );
}
