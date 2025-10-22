import React from "react";

export default function PortfolioNav() {
  return (
    <nav className="w-full bg-white/60 backdrop-blur-sm py-4 px-6 dark:bg-black/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-semibold">
            VS
          </div>
          <span className="font-semibold text-lg">Vekat Sundeep</span>
        </div>

        <div className="hidden sm:flex items-center gap-6 text-sm">
          <a
            href="#"
            className="text-gray-700 hover:text-gray-900 dark:text-gray-200"
          >
            Home
          </a>
          <a
            href="#projects"
            className="text-gray-700 hover:text-gray-900 dark:text-gray-200"
          >
            Projects
          </a>
          <a
            href="#about"
            className="text-gray-700 hover:text-gray-900 dark:text-gray-200"
          >
            About
          </a>
          <a
            href="#contact"
            className="text-gray-700 hover:text-gray-900 dark:text-gray-200"
          >
            Contact
          </a>
          <a
            href="/resume.pdf"
            download
            className="text-gray-700 hover:text-gray-900 dark:text-gray-200"
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}
