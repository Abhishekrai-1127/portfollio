"use client";

import { motion } from "framer-motion";

export default function Signature() {
  return (
    <div className="inline-block ml-[150px]">
      <motion.div
        className="relative inline-block"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.6, ease: "easeOut" }}
      >
        <motion.div 
          className="origin-left group"
          initial={{ rotate: -15 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="relative inline-block">
            <span className="text-[1.25rem] sm:text-2xl text-yellow-300 font-signature relative pb-1 inline-block">
              Abhii !!
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-300 transform scale-x-100 transition-all duration-300" style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }} />
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
  