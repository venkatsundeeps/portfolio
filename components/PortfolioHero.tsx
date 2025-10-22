import React from "react";

export default function PortfolioHero() {
  return (
    <header className="py-20">
      <div className="mx-auto max-w-6xl px-6 text-center sm:text-left">
        <h1 className="text-4xl font-bold leading-tight text-gray-900 dark:text-white">
          Hi, I'm Vekat Sundeep
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
          I build modern websites, MVPs, and AI-powered solutions for
          businesses. Let's launch your next big idea together.
        </p>

        <div className="mt-6 flex items-center justify-center gap-4 sm:justify-start">
          <a
            href="https://github.com/venkatsundeeps"
            aria-label="GitHub"
            className="inline-flex items-center gap-2 rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* Placeholder GitHub icon */}
            <span className="h-4 w-4 bg-white text-black rounded-sm flex items-center justify-center text-xs font-bold">
              GH
            </span>
            GitHub
          </a>
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200"
          >
            Download Resume
          </a>
        </div>
      </div>
    </header>
  );
}
