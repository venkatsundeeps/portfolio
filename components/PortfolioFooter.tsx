import React from "react";

export default function PortfolioFooter() {
  return (
    <footer className="border-t border-gray-200 bg-white py-8 text-center text-sm text-gray-600 dark:border-gray-700 dark:bg-black dark:text-gray-400">
      <div className="mx-auto max-w-6xl px-6">
        <p>Built with Next.js</p>
        <p className="mt-2">
          © {new Date().getFullYear()} Vekat Sundeep. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
