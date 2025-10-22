import React from "react";

const skills = [
  { name: "Next.js" },
  { name: "React" },
  { name: "TypeScript" },
  { name: "JavaScript" },
  { name: "AI Integration" },
  { name: "MVP Development" },
  { name: "UI/UX Design" },
  { name: "Digital Marketing" },
  { name: "SEO" },
  { name: "APIs & Integrations" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 bg-zinc-50 dark:bg-zinc-900">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8">
          Skills
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="rounded-lg bg-white dark:bg-zinc-800 shadow p-4 text-center text-gray-800 dark:text-gray-100 font-medium"
            >
              {skill.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
