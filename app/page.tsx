import React from "react";
import PortfolioNav from "../components/PortfolioNav";
import PortfolioHero from "../components/PortfolioHero";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import AboutMe from "../components/AboutMe";
import PortfolioFooter from "../components/PortfolioFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black text-gray-900 dark:text-gray-100">
      <PortfolioNav />

      <main className="mx-auto max-w-6xl px-6">
        <PortfolioHero />
        <Projects />
        <Skills />
        <AboutMe />
      </main>

      <PortfolioFooter />

      {/* WhatsApp Floating Icon */}
      <a
        href="https://wa.me/9550540545"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-green-500 shadow-lg hover:bg-green-600 transition"
        aria-label="Chat on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="white"
          width="28"
          height="28"
        >
          <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.832 4.584 2.236 6.393L4 29l7.824-2.206C13.416 27.168 14.684 27.5 16 27.5c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22c-1.18 0-2.334-.207-3.422-.613l-.244-.09-4.646 1.31 1.242-4.51-.16-.23C7.23 18.13 6.5 16.6 6.5 15c0-5.238 4.262-9.5 9.5-9.5s9.5 4.262 9.5 9.5-4.262 9.5-9.5 9.5zm5.07-7.13c-.277-.139-1.637-.809-1.89-.902-.253-.093-.437-.139-.62.14-.184.278-.712.902-.872 1.088-.16.185-.32.208-.597.07-.277-.139-1.17-.431-2.23-1.375-.824-.735-1.38-1.64-1.542-1.917-.16-.278-.017-.428.122-.567.126-.125.278-.325.417-.488.139-.163.185-.278.278-.463.093-.185.047-.347-.023-.486-.07-.139-.62-1.497-.85-2.05-.224-.54-.453-.466-.62-.475l-.528-.01c-.162 0-.425.06-.648.278-.223.217-.85.832-.85 2.03 0 1.198.87 2.355.99 2.52.122.163 1.71 2.61 4.15 3.557.58.199 1.032.318 1.385.407.582.148 1.112.127 1.53.077.467-.056 1.637-.668 1.87-1.312.232-.645.232-1.197.162-1.312-.07-.116-.253-.185-.53-.324z" />
        </svg>
      </a>
    </div>
  );
}
