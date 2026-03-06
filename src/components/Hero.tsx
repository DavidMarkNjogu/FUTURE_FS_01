"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

export default function Hero() {
  const headline = "Building Secure, Scalable Digital Experiences.";
  const words = headline.split(" ");

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background atmospheric gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white flex flex-wrap justify-center gap-x-4 gap-y-2">
            {words.map((word, index) => (
              <motion.span key={index} variants={item} className={word.includes("Digital") ? "text-emerald-400" : ""}>
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.p 
            variants={item}
            className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10"
          >
            I specialize in high-performance web applications using modern technologies like Next.js, Framer Motion, and Tailwind CSS.
          </motion.p>
          <motion.div variants={item} className="flex items-center justify-center gap-4">
            <a href="#work" className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-full transition-all emerald-glow">
              View My Work
            </a>
            <a href="#contact" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-full transition-colors backdrop-blur-sm">
              Contact Me
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
