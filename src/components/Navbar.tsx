"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-black/50 border-b border-white/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tighter text-white">
          Portfolio<span className="text-emerald-500">.</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="#work" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">
            Work
          </Link>
          <Link href="#contact" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">
            Contact
          </Link>
        </nav>
      </div>
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="h-1 bg-emerald-500 origin-left"
        style={{ scaleX }}
      />
    </header>
  );
}
