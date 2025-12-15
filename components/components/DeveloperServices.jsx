"use client";

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const services = [
    "WEB DEVELOPMENT",
    "MOBILE APPLICATIONS",
    "FULL-STACK ENGINEERING",
    "SCALABLE SYSTEMS",
    "MODERN DIGITAL SOLUTIONS",
  ];

  const marqueeWrapperRefs = useRef([]);
  const marqueeInnerRefs = useRef([]);
  const containerRef = useRef(null);
  const sectionRef = useRef(null);

  const [isTouch, setIsTouch] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  /* ----------------------------------
     Detect touch & mobile
  ---------------------------------- */
  useEffect(() => {
    const touch =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;

    setIsTouch(touch);
    setIsMobile(window.innerWidth < 768);
  }, []);

  /* ----------------------------------
     Initial state
  ---------------------------------- */
  useEffect(() => {
    marqueeWrapperRefs.current.forEach((el) => {
      if (el) gsap.set(el, { opacity: 0 });
    });
  }, []);

  /* ----------------------------------
     Scroll reveal animation
  ---------------------------------- */
  useEffect(() => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) return;

  const items = containerRef.current.querySelectorAll("h2");

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 30%",
        toggleActions: "play reverse play reverse", // 👈 KEY
      },
    });

    tl.fromTo(
      items,
      {
        y: isMobile ? 30 : 60,
        scale: isMobile ? 1 : 0.95,
        opacity: 0,
        filter: isMobile ? "none" : "blur(8px)",
      },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        duration: isMobile ? 0.7 : 1.1,
        ease: "power4.out",
        stagger: isMobile ? 0.08 : 0.12,
      }
    );

    if (!isMobile) {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=40%",
        pin: true,
        pinSpacing: true,
      });
    }
  }, sectionRef);

  return () => ctx.revert();
}, [isMobile]);

  /* ----------------------------------
     Hover handlers (EDGE → EDGE)
  ---------------------------------- */
  const handleEnter = (index) => {
    if (isTouch) return;

    const wrapper = marqueeWrapperRefs.current[index];
    const inner = marqueeInnerRefs.current[index];

    if (!wrapper || !inner) return;

    gsap.killTweensOf(inner);

    gsap.set(inner, { x: "100vw" });

    gsap.to(wrapper, {
      opacity: 1,
      duration: 0.25,
      ease: "power2.out",
    });

    gsap.to(inner, {
      x: "-100%",
      duration: 16, // 👈 slower (try 18–22 if you want luxury feel)
      ease: "none",
      repeat: -1,
    });
  };

  const handleLeave = (index) => {
    if (isTouch) return;

    const wrapper = marqueeWrapperRefs.current[index];
    const inner = marqueeInnerRefs.current[index];

    if (!wrapper || !inner) return;

    gsap.killTweensOf(inner);

    gsap.to(wrapper, {
      opacity: 0,
      duration: 0.25,
      ease: "power2.inOut",
    });
  };

  /* ----------------------------------
     JSX
  ---------------------------------- */
  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden"
    >
      <div ref={containerRef} className="w-full max-w-6xl">
        {services.map((service, index) => (
          <div
            key={index}
            onMouseEnter={() => handleEnter(index)}
            onMouseLeave={() => handleLeave(index)}
            className="relative overflow-hidden cursor-pointer"
          >
            {/* MARQUEE */}
            <div
              ref={(el) => (marqueeWrapperRefs.current[index] = el)}
              className={`absolute inset-0 z-10 flex items-center pointer-events-none bg-white-400 ${
                !isTouch ? "mix-blend-difference" : ""
              }`}
            >
              <div
                ref={(el) => (marqueeInnerRefs.current[index] = el)}
                className="flex whitespace-nowrap"
              >
                {Array.from({ length: 18 }).map((_, i) => (
                  <span
                    key={i}
                    className={`mx-6 text-sm font-semibold tracking-widest ${
                      isTouch
                        ? "text-cyan-400/80"
                        : "text-white"
                    }`}
                  >
                    [ VIEW PROJECTS ]
                  </span>
                ))}
              </div>
            </div>

            {/* TEXT */}
            <h2 className="relative z-20 text-center font-anton uppercase text-gray-300 text-4xl md:text-6xl lg:text-7xl leading-none transition-colors duration-300 hover:text-white will-change-transform">
              {service}
            </h2>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
