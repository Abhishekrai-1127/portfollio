"use client";

import React, { useState } from "react";

const WebDevelShowcase = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const projects = [
    {
      year: "2024",
      title: "E-Commerce Platform",
      category: "Full-Stack",
      image:
        "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    },
    {
      year: "2024",
      title: "Mobile Banking App",
      category: "React Native",
      image:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    },
    {
      year: "2024",
      title: "Real Estate Portal",
      category: "Web Development",
      image:
        "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80",
    },
    {
      year: "2024",
      title: "Fitness Tracker",
      category: "Mobile App",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    },
  ];

  const technologies = [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "Node.js", icon: "🟢" },
    { name: "MongoDB", icon: "🍃" },
    { name: "React Native", icon: "📱" },
    { name: "Firebase", icon: "🔥" },
    { name: "TypeScript", icon: "TS" },
    { name: "Tailwind", icon: "💨" },
  ];

  const animations = [
    { name: "Hover", icon: "🎯" },
    { name: "Click", icon: "💡" },
    { name: "Loop", icon: "🔄" },
    { name: "Drag", icon: "📦" },
  ];

  return (
    <section className="relative min-h-screen bg-black py-20 px-6 md:px-12">
      {/* Hero */}
      <div className="max-w-7xl mx-auto mb-20 text-center space-y-6">
        <h3 className="text-purple-400 text-lg tracking-wide">
          Full-Stack Development
        </h3>
        <h1 className="text-white text-4xl md:text-6xl font-bold">
          Build, Scale, and Innovate.
        </h1>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          I develop scalable web and mobile applications using modern
          technologies.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-white text-3xl font-bold">Featured Projects</h2>
          <a className="text-purple-400 font-semibold hover:text-purple-300">
            All Sites →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Projects */}
          {projects.map((project, index) => (
            <div
              key={index}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-black border border-gray-800 hover:border-purple-500 transition">
                <div className="relative h-48">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <span className="absolute top-4 left-4 text-sm text-gray-300">
                    {project.year}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="text-white text-xl font-bold">
                    {project.title}
                  </h3>
                  <div className="flex justify-between items-center">
                    <span className="text-purple-400 text-sm">
                      {project.category}
                    </span>
                    <span className="text-purple-400 text-sm">Live →</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Tech Grid */}
          <div className="md:col-span-2 bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 overflow-hidden">
            <div className="grid grid-cols-4">
              {technologies.map((tech, i) => (
                <div
                  key={i}
                  className="aspect-square flex flex-col items-center justify-center border border-gray-800 hover:border-purple-500 transition group"
                >
                  <div className="text-2xl group-hover:scale-110 transition">
                    {tech.icon}
                  </div>
                  <span className="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Collaborate */}
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-white text-xl font-bold mb-3">Collaborate</h3>
              <p className="text-gray-400 text-sm">
                Designing spaces where ideas meet and collaboration thrives.
              </p>
            </div>
            <button className="mt-6 bg-purple-500 hover:bg-purple-600 text-white px-5 py-3 rounded-full font-semibold w-fit">
              ▶ Abhishek
            </button>
          </div>

          {/* Navigation */}
          <div className="row-span-2 bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 p-6 relative overflow-hidden">
            <h3 className="text-white text-xl font-bold mb-3">Navigation</h3>
            <p className="text-gray-400 text-sm">
              Visually structure your pages and link to them easily.
            </p>

            <div className="absolute right-0 bottom-0 w-32 h-full bg-gradient-to-l from-purple-500/30 to-transparent flex items-center justify-center">
              <div className="space-y-2 text-sm text-white font-semibold">
                <div>Home</div>
                <div>About</div>
                <div>Portfolio</div>
                <div>Services</div>
                <div>Blog</div>
              </div>
            </div>
          </div>

          {/* 🌍 GLOBAL REACH — FIXED VIDEO */}
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 p-6">
            <h3 className="text-white text-xl font-bold mb-3">Global Reach</h3>
            <p className="text-gray-400 text-sm mb-4">
              Design that connects you globally.
            </p>

            <div className="relative h-40 w-full rounded-xl overflow-hidden bg-black">
  <video
    muted
    loop
    autoPlay
    playsInline
    preload="metadata"
    poster="../public/videos/globePoster.jpg"   // <-- IMPORTANT
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source src="../public/videos/globeResearch.mp4" type="video/mp4" />
  </video>

  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
</div>
          </div>

          {/* Animations */}
          <div className="md:col-span-2 bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 p-6">
            <h3 className="text-white text-xl font-bold mb-6">
              Animation & Effects
            </h3>
            <div className="grid grid-cols-4 gap-4">
              {animations.map((anim, i) => (
                <div
                  key={i}
                  className="aspect-square flex flex-col items-center justify-center bg-black rounded-xl border border-gray-700 hover:border-cyan-400 transition hover:scale-105"
                >
                  <div className="text-4xl">{anim.icon}</div>
                  <span className="text-xs text-gray-400 mt-1">
                    {anim.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebDevelShowcase;
