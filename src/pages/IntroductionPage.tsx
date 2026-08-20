import React from "react";

const teamMembers = [
  {
    name: "Vinnakota Raviteja",
    role: "React Developer",
    experience: "7 Years",
    initial: "R",
  },
  {
    name: "Bodigundla Ganesh Reddy",
    role: "Java Developer",
    experience: "3 Years",
    initial: "G",
  },
  {
    name: "N Mallikarjun",
    role: "Java Developer",
    experience: "3 Years",
    initial: "M",
  },
  {
    name: "Santwashree Chakraborty",
    role: "Java Developer",
    experience: "3 Years",
    initial: "S",
  },
  // {
  //   name: "Allam Satya Sri Srujana",
  //   role: "Java Developer",
  //   experience: "5 Years",
  //   initial: "A",
  // },
  // {
  //   name: "Tejavath Bhargavi",
  //   role: "Java Developer",
  //   experience: "5 Years",
  //   initial: "T",
  // },
];

const IntroductionPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-8 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-400">
            LTTS HACKATHON 2026
          </span>

          <h1 className="mt-6 text-5xl font-bold">
            Team Introduction
          </h1>

          <p className="mt-4 text-slate-400">
            Real-Time Alarm & Event Monitoring System
          </p>
        </div>

        {/* Project Card */}
        <div className="relative mb-10 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg">
          <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

          <h2 className="mb-4 text-2xl font-bold text-cyan-400">
            Project Title
          </h2>

          <p className="text-lg leading-8 text-slate-300">
            Design and Build a Real-Time Alarm/Event Monitoring System
            Using React and WebSocket.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-cyan-300">
              React
            </span>
            <span className="rounded-full bg-green-500/10 px-4 py-2 text-green-300">
              Java
            </span>
            <span className="rounded-full bg-purple-500/10 px-4 py-2 text-purple-300">
              WebSocket
            </span>
            <span className="rounded-full bg-orange-500/10 px-4 py-2 text-orange-300">
              Real-Time Monitoring
            </span>
          </div>
        </div>

        {/* Team */}
        <h2 className="mb-6 text-center text-3xl font-bold">
          Our Team
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/40"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 text-2xl font-bold">
                {member.initial}
              </div>

              <h3 className="text-xl font-semibold">
                {member.name}
              </h3>

              <p className="mt-2 text-cyan-400">
                {member.role}
              </p>

              <p className="mt-1 text-slate-400">
                {member.experience} Experience
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-slate-500">
          LTTS Hackathon • Team Innovation • Real-Time Monitoring Solution
        </div>
      </div>
    </div>
  );
};

export default IntroductionPage;