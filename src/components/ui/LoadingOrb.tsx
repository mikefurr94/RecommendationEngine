"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const loadingMessages = [
  "Digging through your taste...",
  "Finding hidden gems...",
  "Matching vibes...",
  "Curating something special...",
  "Almost there...",
];

export default function LoadingOrb() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((i) => (i + 1) % loadingMessages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center gap-8 py-20">
      <div className="relative w-32 h-32">
        {/* Outer glow */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Main orb */}
        <motion.div
          className="absolute inset-4 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(167, 139, 250, 0.9), rgba(99, 102, 241, 0.7), rgba(79, 70, 229, 0.5))",
            boxShadow: "0 0 60px rgba(139, 92, 246, 0.4)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            borderRadius: ["50%", "45%", "50%"],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Inner shimmer */}
        <motion.div
          className="absolute inset-8 rounded-full bg-white/20"
          animate={{
            scale: [1, 0.8, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <motion.p
        key={messageIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="text-white/50 text-base font-light"
      >
        {loadingMessages[messageIndex]}
      </motion.p>
    </div>
  );
}
