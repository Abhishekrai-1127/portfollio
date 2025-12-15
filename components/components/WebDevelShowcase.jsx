"use client";

import React, { useState } from "react";

const WebDevelShowcase = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeNav, setActiveNav] = useState("Home");

  const projects = [
    {
      year: "2025",
      title: "E-Commerce Platform",
      category: "Full-Stack",
      image:
        "https://picsum.photos/seed/ecommerce/800/600",
    },
    {
      year: "2025",
      title: "Mobile Banking App",
      category: "React Native",
      image:
        "https://picsum.photos/seed/banking/800/600",
    },
    {
      year: "2025",
      title: "Real Estate Portal",
      category: "Web Development",
      image:
        "https://picsum.photos/seed/realestate/800/600",
    },
    {
      year: "2025",
      title: "Fitness Tracker",
      category: "Mobile App",
      image:
        "https://picsum.photos/seed/fitness/800/600",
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
    { name: "Hover", icon: "🎯", type: "hover" },
    { name: "Click", icon: "💡", type: "click" },
    { name: "Loop", icon: "🔄", type: "loop" },
    { name: "Drag", icon: "📦", type: "drag" },
  ];

  const [clickedAnim, setClickedAnim] = useState(null);
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isHoveringTarget, setIsHoveringTarget] = useState(false);
  const [isHoveringLoop, setIsHoveringLoop] = useState(false);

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
          <a className="text-purple-400 font-semibold hover:text-purple-300 cursor-pointer">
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
          <div className="md:col-span-2 bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 overflow-hidden p-6">
            <h3 className="text-white text-xl font-bold mb-4">Tech Stack</h3>
            <div className="grid grid-cols-4 gap-3">
              {technologies.map((tech, i) => (
                <div
                  key={i}
                  className="aspect-square flex flex-col items-center justify-center bg-black/50 rounded-xl border border-gray-700 hover:border-purple-500 transition group cursor-pointer"
                >
                  <div className="text-3xl group-hover:scale-110 transition">
                    {tech.icon}
                  </div>
                  <span className="text-xs text-gray-400 mt-2 group-hover:text-purple-400 transition">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Collaborate */}
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 p-6 flex flex-col justify-between relative overflow-hidden">
            <div>
              <h3 className="text-white text-xl font-bold mb-3">Collaborate</h3>
              <p className="text-gray-400 text-sm">
                Designing spaces where ideas meet and collaboration thrives.
              </p>
            </div>
            <button className="mt-6 relative bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-5 py-3 rounded-full font-semibold w-fit transition-all duration-300 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/80 hover:shadow-2xl animate-pulse backdrop-blur-sm border border-purple-400/30 group overflow-hidden">
              {/* Glass effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-full"></div>
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-full"></div>
              <span className="relative z-10">▶ Abhishek</span>
            </button>
            {/* Ambient glow behind button */}
            <div className="absolute bottom-4 left-6 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full"></div>
          </div>

          {/* Navigation */}
          <div className="row-span-2 bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 overflow-hidden relative flex flex-col h-full">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-900/50 to-gray-900/50 px-6 py-4 border-b border-gray-700 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                  N
                </div>
                <div>
                  <h3 className="text-white text-lg font-bold">Navigation</h3>
                  <p className="text-gray-400 text-xs">Site Menu</p>
                </div>
              </div>
              
              {/* Close Button */}
              <button className="w-8 h-8 rounded-full bg-gray-800 hover:bg-red-500 text-gray-400 hover:text-white flex items-center justify-center transition-all duration-300">
                <span className="text-lg leading-none">×</span>
              </button>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col">
              <p className="text-gray-400 text-sm mb-4 flex-shrink-0">
                Visually structure your pages and link to them easily.
              </p>

              <div className="space-y-2 flex-1 overflow-y-auto">
                {["Home", "About", "Portfolio", "Services", "Blog"].map((item) => (
                  <div
                    key={item}
                    onClick={() => setActiveNav(item)}
                    className={`
                      px-4 py-3 rounded-lg cursor-pointer transition-all duration-300
                      ${activeNav === item 
                        ? "bg-purple-500 text-white shadow-lg shadow-purple-500/50" 
                        : "bg-gray-800/50 text-gray-400 hover:bg-gray-800 hover:text-white"
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{item}</span>
                      <span className="text-xs">→</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Purple gradient shades */}
            <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-purple-500/10 to-transparent pointer-events-none" />
          </div>

          {/* Global Reach */}
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 p-6">
            <h3 className="text-white text-xl font-bold mb-3">Global Reach</h3>
            <p className="text-gray-400 text-sm mb-4">
              Design that connects you globally.
            </p>

            <div className="relative h-40 w-full rounded-xl overflow-hidden bg-gradient-to-br from-purple-900/30 to-cyan-900/30">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full border-4 border-purple-500/30 animate-ping absolute"></div>
                  <div className="w-20 h-20 rounded-full border-4 border-purple-500 flex items-center justify-center text-4xl">
                    🌍
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Animations */}
          <div className="md:col-span-2 bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 p-6">
            <h3 className="text-white text-xl font-bold mb-6">
              Animation & Effects
            </h3>
            <div className="grid grid-cols-4 gap-4">
              {animations.map((anim, i) => {
                // Hover animation
                if (anim.type === "hover") {
                  return (
                    <div
                      key={i}
                      className="aspect-square flex flex-col items-center justify-center bg-black rounded-xl border-2 border-gray-700 transition-all duration-500 cursor-pointer relative overflow-hidden"
                    >
                      <div 
                        onMouseEnter={() => setIsHoveringTarget(true)}
                        onMouseLeave={() => setIsHoveringTarget(false)}
                        className={`text-4xl transition-all duration-500 relative z-10 ${
                          isHoveringTarget 
                            ? "scale-150 rotate-12 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" 
                            : ""
                        }`}
                      >
                        {anim.icon}
                      </div>
                      <span className={`text-xs mt-1 font-semibold transition-colors duration-300 ${
                        isHoveringTarget ? "text-cyan-400" : "text-gray-400"
                      }`}>
                        {anim.name}
                      </span>
                      {isHoveringTarget && (
                        <div className="absolute inset-0 bg-cyan-500/20 animate-pulse rounded-xl" />
                      )}
                    </div>
                  );
                }
                
                // Click animation
                if (anim.type === "click") {
                  return (
                    <div
                      key={i}
                      onClick={() => {
                        setClickedAnim(i);
                        setTimeout(() => setClickedAnim(null), 600);
                      }}
                      className={`aspect-square flex flex-col items-center justify-center bg-black rounded-xl border-2 border-gray-700 hover:border-cyan-400 transition-all duration-300 cursor-pointer ${
                        clickedAnim === i ? "scale-75 bg-yellow-500/50 border-yellow-400" : ""
                      }`}
                    >
                      <div className={`text-4xl transition-all duration-300 ${clickedAnim === i ? "scale-150 rotate-180" : ""}`}>
                        {anim.icon}
                      </div>
                      <span className={`text-xs mt-1 transition font-semibold ${clickedAnim === i ? "text-yellow-400 font-bold" : "text-gray-400"}`}>
                        {anim.name}
                      </span>
                    </div>
                  );
                }
                
                // Loop animation (spin only on hover)
                if (anim.type === "loop") {
                  return (
                    <div
                      key={i}
                      onMouseEnter={() => setIsHoveringLoop(true)}
                      onMouseLeave={() => setIsHoveringLoop(false)}
                      className="aspect-square flex flex-col items-center justify-center bg-black rounded-xl border-2 border-gray-700 hover:border-cyan-400 transition cursor-pointer"
                    >
                      <div className={`text-4xl transition-all ${isHoveringLoop ? "animate-spin" : ""}`}>
                        {anim.icon}
                      </div>
                      <span className={`text-xs mt-1 font-semibold transition ${isHoveringLoop ? "text-cyan-400" : "text-gray-400"}`}>
                        {anim.name}
                      </span>
                    </div>
                  );
                }
                
                // Drag animation
                if (anim.type === "drag") {
                  return (
                    <div
                      key={i}
                      draggable
                      onDragStart={(e) => {
                        setIsDragging(true);
                      }}
                      onDragEnd={(e) => {
                        setIsDragging(false);
                      }}
                      className={`aspect-square flex flex-col items-center justify-center bg-black rounded-xl border-2 border-gray-700 hover:border-cyan-400 transition cursor-move ${
                        isDragging ? "opacity-50 scale-110 rotate-12" : ""
                      }`}
                    >
                      <div className="text-4xl">
                        {anim.icon}
                      </div>
                      <span className="text-xs text-gray-400 mt-1 font-semibold">
                        {anim.name}
                      </span>
                    </div>
                  );
                }
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebDevelShowcase;