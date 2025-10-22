"use client";
import React, { useState } from "react";

const projects = [
  {
    id: 1,
    title: "The Cozy Bean",
    description: "A modern cafe web app. Built with Next.js.",
    liveUrl: "https://cafe-two-xi.vercel.app/#home",
    githubUrl: "https://github.com/venkatsundeeps",
    imageUrl:
      "https://res.cloudinary.com/drkquyjdt/image/upload/v1761150664/Screenshot_2025-10-22_220046_kmg6ok.png",
  },
  {
    id: 2,
    title: "Plumbing Services",
    description: "A plumbing services platform. Built with Next.js.",
    liveUrl: "https://localservice-one.vercel.app/",
    githubUrl: "https://github.com/venkatsundeeps",
    imageUrl:
      "https://res.cloudinary.com/drkquyjdt/image/upload/v1761150297/Blue_Yellow_Modern_Plumbing_Repair_Discount_Facebook_Ad_hrogw9.png",
  },
];

export default function Projects() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <section id="projects" className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          My Projects
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <article
              key={p.id}
              className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-zinc-900"
            >
              {p.imageUrl ? (
                <img
                  src={p.imageUrl}
                  alt={p.title + " thumbnail"}
                  className="h-40 w-full object-cover rounded-md"
                  style={{ background: "#f3f4f6" }}
                />
              ) : (
                <div className="h-40 w-full rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                  Image
                </div>
              )}
              <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                {p.description}
              </p>

              <div className="mt-4 flex gap-3">
                <a
                  className="text-sm text-blue-600 hover:underline"
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </a>
                <a
                  className="text-sm text-gray-600 hover:underline"
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            className="rounded-md bg-blue-600 px-6 py-2 text-white font-medium hover:bg-blue-700 transition"
            onClick={() => setSidebarOpen(true)}
          >
            Show More
          </button>
        </div>

        {/* Sidebar overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 flex">
            <div
              className="fixed inset-0 bg-black/40"
              onClick={() => setSidebarOpen(false)}
            ></div>
            <aside className="relative ml-auto h-full w-80 bg-white dark:bg-zinc-900 shadow-xl p-8 z-50 flex flex-col">
              <button
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
              >
                ×
              </button>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                Contact Me
              </h3>
              <p className="mb-6 text-gray-600 dark:text-gray-300">
                Want to work together or have a question? Reach out!
              </p>
              <a
                href="mailto:venkatsundeeps@gmail.com"
                className="rounded bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 transition text-center"
              >
                Email Me
              </a>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
