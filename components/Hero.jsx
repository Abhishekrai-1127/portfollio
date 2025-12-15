"use client";

import { motion } from "framer-motion";
import Signature from "./Signature";
import SVG from "./components/SVG";

const container = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function Hero() {
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: -550,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          animation: "floatBG 12s ease-in-out infinite",
        }}
      >
        <SVG icon="background" className="w-full h-full object-cover" />
      </div>

      {/* Main Content */}
      <motion.section
        className="w-full flex flex-col items-center justify-center text-center py-32 px-4 sm:px-6 lg:px-8 mt-16"
        id="top"
        initial="hidden"
        animate="show"
        variants={container}
      >
        <div className="w-full max-w-4xl mx-auto">
          {/* Sub-heading */}
          <motion.p
            className="text-xs sm:text-sm tracking-[0.25em] uppercase text-blue-400 mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Design in Details
          </motion.p>

          {/* Big Title */}
          <motion.div
            className="relative"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
          >
            {/* Glow (behind everything) */}
            <div
              aria-hidden
              className="absolute inset-[-120px] mx-auto rounded-full pointer-events-none"
              style={{
                background: "rgba(56,189,248,0.12)", // subtle sky glow
                filter: "blur(120px)",
                zIndex: -30,
              }}
            />

            {/* Decorative circle overlay (kept behind) */}
            <motion.div
              aria-hidden
              className="absolute inset-0 flex items-center justify-center"
              initial={{ rotate: -10, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.6, ease: "easeOut" }}
              style={{ zIndex: -20 }}
            >
              <div
                style={{
                  width: "55%",
                  aspectRatio: "3 / 4",
                  position: "relative",
                  opacity: 0.28, // soften so it never blocks text
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "9999px",
                    border: "1px solid rgba(148,163,184,0.12)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: "10%",
                    borderRadius: "9999px",
                    border: "1px solid rgba(226,232,240,0.08)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: "20%",
                    borderRadius: "9999px",
                    background: "rgba(241,245,249,0.06)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "3.25rem",
                    fontWeight: 900,
                    color: "rgba(0,0,0,0.45)",
                  }}
                >
                  P
                </span>
              </div>
            </motion.div>

            <div className="relative w-full flex justify-center">
              <div className="relative inline-block">
                <h1
                  className="relative z-50 font-Bartle font-normal tracking-[0.01em] leading-none"
                  style={{
                    fontSize: "15vw",
                    lineHeight: 1,
                    color: "#ffffff",
                    textShadow:
                      "0 12px 30px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.45)",
                  }}
                >
                  Portfolio
                  {/* Signature at bottom-right */}
                  <div
                    className="absolute"
                    style={{
                      bottom: " -75px",
                      right: "15px",
                    }}
                  >
                    <Signature />
                  </div>
                </h1>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
