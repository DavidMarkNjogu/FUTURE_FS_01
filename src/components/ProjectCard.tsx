"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

export interface ProjectType {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
}

export default function ProjectCard({ project, index }: { project: ProjectType; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass-card p-6 flex flex-col h-full emerald-glow transition-all duration-300"
    >
      <div className="flex-1">
        <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
        <p className="text-neutral-400 mb-6 line-clamp-3">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-300 rounded-full border border-emerald-500/20">
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/5">
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-white hover:text-emerald-400 transition-colors">
            <ExternalLink size={16} /> Live Demo
          </a>
        )}
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-neutral-400 hover:text-white transition-colors ml-auto">
            <Github size={16} /> Source
          </a>
        )}
      </div>
    </motion.div>
  );
}
