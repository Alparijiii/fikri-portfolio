"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Github } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Project {
  title: string;
  role: string;
  desc: string;
  tech: string[];
  impact: string;
  githubUrl?: string;
  deployUrl?: string;
  imageUrl?: string;
}

interface ProjectDialogProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
}

const Badge = ({ children, variant = "default", isDark }: { children: React.ReactNode, variant?: "default" | "outline" | "success", isDark: boolean }) => {
  const variants = {
    default: isDark ? "bg-neutral-800 text-neutral-300 border-transparent" : "bg-neutral-100 text-neutral-600 border-transparent",
    outline: isDark ? "border-neutral-700 text-neutral-400 bg-transparent" : "border-neutral-200 text-neutral-500 bg-transparent",
    success: isDark ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
  };

  return (
    <span className={cn("inline-flex items-center px-2 py-1 rounded text-[10px] font-mono font-medium border", variants[variant])}>
      {children}
    </span>
  );
};

export default function ProjectDialog({ project, isOpen, onClose, isDark }: ProjectDialogProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          
          {/* Dialog */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={cn(
                "relative w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl pointer-events-auto",
                "border transition-colors duration-300",
                isDark 
                  ? "bg-neutral-900 border-neutral-800" 
                  : "bg-white border-neutral-200"
              )}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className={cn(
                  "absolute top-4 right-4 z-10 p-2 rounded-full transition-all duration-200",
                  "hover:scale-110 active:scale-95",
                  isDark 
                    ? "bg-neutral-800/80 text-neutral-400 hover:text-white hover:bg-neutral-700" 
                    : "bg-neutral-100/80 text-neutral-600 hover:text-black hover:bg-neutral-200"
                )}
              >
                <X size={18} />
              </button>

              {/* Content */}
              <div className="flex flex-col h-full max-h-[90vh] overflow-y-auto">
                {/* Image Preview */}
                <div className="relative h-48 md:h-64 overflow-hidden">
                  <div className={cn(
                    "absolute inset-0 bg-linear-to-br",
                    isDark 
                      ? "from-blue-600/20 to-purple-600/20" 
                      : "from-blue-500/10 to-purple-500/10"
                  )} />
                  <img
                    src={project.imageUrl || "/api/placeholder/800/400"}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={cn(
                    "absolute inset-0",
                    isDark ? "bg-linear-to-t from-neutral-900 via-transparent" : "bg-linear-to-t from-white via-transparent"
                  )} />
                </div>

                {/* Project Details */}
                <div className="p-6 md:p-8 space-y-6">
                  {/* Title and Role */}
                  <div className="space-y-2">
                    <h3 className={cn(
                      "text-2xl md:text-3xl font-bold tracking-tight",
                      isDark ? "text-white" : "text-neutral-950"
                    )}>
                      {project.title}
                    </h3>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                      {project.role}
                    </p>
                  </div>

                  {/* Description */}
                  <div className="space-y-4">
                    <p className={cn(
                      "text-sm leading-relaxed",
                      isDark ? "text-neutral-400" : "text-neutral-600"
                    )}>
                      {project.desc}
                    </p>
                    
                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map(t => (
                        <Badge key={t} variant="outline" isDark={isDark}>
                          {t}
                        </Badge>
                      ))}
                    </div>

                    {/* Impact */}
                    <div className="flex items-center gap-2">
                      <Badge variant="success" isDark={isDark}>
                        {project.impact}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Action Bar */}
                <div className={cn(
                  "border-t p-6 md:p-8",
                  isDark ? "border-neutral-800 bg-neutral-900/50" : "border-neutral-200 bg-neutral-50/50"
                )}>
                  <div className="flex flex-col sm:flex-row gap-3">
                    {/* View Code Button */}
                    <a
                      href={project.githubUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200",
                        "hover:scale-105 active:scale-95 border",
                        isDark 
                          ? "bg-neutral-800 hover:bg-neutral-700 border-neutral-700 text-white" 
                          : "bg-white hover:bg-neutral-50 border-neutral-200 text-neutral-900"
                      )}
                    >
                      <Github size={18} />
                      View Code
                      <ArrowUpRight size={16} className="opacity-70" />
                    </a>

                    {/* Live Demo Button */}
                    {project.deployUrl ? (
                      <a
                        href={project.deployUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200",
                          "hover:scale-105 active:scale-95 border",
                          isDark 
                            ? "bg-blue-600 hover:bg-blue-500 border-blue-500 text-white" 
                            : "bg-blue-500 hover:bg-blue-600 border-blue-500 text-white"
                        )}
                      >
                        Live Demo
                        <ArrowUpRight size={16} className="opacity-70" />
                      </a>
                    ) : (
                      <button
                        disabled
                        className={cn(
                          "flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200",
                          "border cursor-not-allowed opacity-50",
                          isDark 
                            ? "bg-neutral-800 border-neutral-700 text-neutral-500" 
                            : "bg-neutral-100 border-neutral-200 text-neutral-400"
                        )}
                      >
                        Coming Soon
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
