"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const overlayRef = useRef(null);
  const slidersContainerRef = useRef(null);

  // Swiper instances
  const swiper1 = useRef(null);
  const swiper2 = useRef(null);
  const swiper3 = useRef(null);

  const images = [
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
    "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&q=80",
    "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80",
    "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800&q=80",
    "https://images.unsplash.com/photo-1561070791-36c11767b26a?w=800&q=80",
  ];

  useEffect(() => {
    // Text animation
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      }
    );

    // Hide sliders initially
    gsap.set(slidersContainerRef.current, { opacity: 0 });

    // Main scroll controller
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "center center",
      end: "+=160%",
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        const move = progress * window.innerWidth * 1.2;

        // Fade in sliders
        gsap.to(slidersContainerRef.current, {
          opacity: progress,
          overwrite: true,
        });

        // Move swipers
        if (swiper1.current) {
          swiper1.current.setTranslate(-move);
        }

        if (swiper2.current) {
          swiper2.current.setTranslate(move);
        }

        if (swiper3.current) {
          swiper3.current.setTranslate(-move * 0.8);
        }

        // Lighten overlay
        gsap.to(overlayRef.current, {
          opacity: 0.65 - progress * 0.35,
          overwrite: true,
        });
      },
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  const swiperProps = {
    slidesPerView: "auto",
    spaceBetween: 24,
    loop: true,
    loopedSlides: 8,
    speed: 0,
    allowTouchMove: false,
    watchSlidesProgress: true,
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-black overflow-hidden"
    >
      {/* Dark overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black z-20 pointer-events-none"
        style={{ opacity: 0.65 }}
      />

      {/* SLIDERS */}
      <div 
        ref={slidersContainerRef}
        className="absolute inset-0 z-10 flex flex-col justify-center gap-8 py-8"
      >
        <div className="w-full h-1/3">
          <Swiper 
            {...swiperProps} 
            onSwiper={(s) => (swiper1.current = s)}
            className="h-full"
          >
            {images.map((img, i) => (
              <SwiperSlide key={i} className="!w-72">
                <div
                  className="w-full h-full rounded-2xl bg-cover bg-center shadow-2xl"
                  style={{ backgroundImage: `url(${img})` }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="w-full h-1/3">
          <Swiper 
            {...swiperProps} 
            onSwiper={(s) => (swiper2.current = s)}
            className="h-full"
          >
            {images.map((img, i) => (
              <SwiperSlide key={i} className="!w-72">
                <div
                  className="w-full h-full rounded-2xl bg-cover bg-center shadow-2xl"
                  style={{ backgroundImage: `url(${img})` }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="w-full h-1/3">
          <Swiper 
            {...swiperProps} 
            onSwiper={(s) => (swiper3.current = s)}
            className="h-full"
          >
            {images.map((img, i) => (
              <SwiperSlide key={i} className="!w-72">
                <div
                  className="w-full h-full rounded-2xl bg-cover bg-center shadow-2xl"
                  style={{ backgroundImage: `url(${img})` }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* CENTER CONTENT */}
      <div className="relative z-30 min-h-screen flex items-center justify-center px-6">
        <div ref={textRef} className="max-w-4xl text-center">
          <h3 className="text-cyan-400 text-lg md:text-xl font-light mb-6 tracking-wider">
            About Me
          </h3>
          <h1 className="text-white text-5xl md:text-7xl font-bold mb-8 leading-tight">
            Hi There!
          </h1>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-12">
            I'm <span className="text-cyan-400 font-semibold">Abhii</span>, a seasoned web and mobile developer focused on building scalable, high-performance applications. With strong experience in <span className="text-cyan-400 font-semibold">React</span>, <span className="text-cyan-400 font-semibold">Next.js</span>, and <span className="text-cyan-400 font-semibold">React Native</span>, alongside backend systems using <span className="text-cyan-400 font-semibold">Node.js</span>, <span className="text-cyan-400 font-semibold">MongoDB</span>, and <span className="text-cyan-400 font-semibold">Firebase</span>, I specialize in developing end-to-end solutions with clean architecture, secure APIs, and optimized performance while following modern development standards.
          </p>
          <div className="space-y-4">
            <p className="text-gray-300 text-base">Want to know more about me!</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-300 font-medium">
                Let's Connect
              </button>
              <button className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-300 font-medium">
                Blog
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;