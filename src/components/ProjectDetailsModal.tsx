import { useEffect, ComponentType } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Github, ExternalLink, Layers, Server, Database, AlertCircle, User, Lightbulb } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectDetailsModalProps {
  project: ProjectItem | null;
  ThumbComponent?: ComponentType;
  onClose: () => void;
}

export function ProjectDetailsModal({ project, ThumbComponent, onClose }: ProjectDetailsModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-details-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[180] flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-slate-900 border border-slate-700/80 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.75)] relative"
          >
            {/* Header preview */}
            <div className="relative h-44 sm:h-52 w-full overflow-hidden rounded-t-2xl">
              {ThumbComponent && <ThumbComponent />}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/80 border border-slate-700 text-slate-300 hover:text-white hover:border-primary-400 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-3 left-6">
                <span className="inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-slate-950/80 border border-primary-500/40 text-primary-300">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3
                  id="project-details-title"
                  className="text-2xl sm:text-3xl font-display font-bold text-slate-100 mb-2"
                >
                  {project.title}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 bg-slate-800/80 text-primary-300 rounded border border-primary-500/25"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Architecture grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="flex items-center gap-2 text-primary-400 text-xs font-mono uppercase tracking-wider mb-1.5">
                    <Layers size={14} /> Frontend
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">{project.details.frontend}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="flex items-center gap-2 text-secondary-400 text-xs font-mono uppercase tracking-wider mb-1.5">
                    <Server size={14} /> Backend
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">{project.details.backend}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-1.5">
                    <Database size={14} /> Database
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">{project.details.database}</p>
                </div>
              </div>

              {/* Optional narrative details */}
              {(project.details.problem || project.details.role || project.details.challenge) && (
                <div className="space-y-4 pt-2 border-t border-slate-800">
                  {project.details.problem && (
                    <div>
                      <div className="flex items-center gap-2 text-slate-200 text-sm font-semibold mb-1">
                        <Lightbulb size={15} className="text-amber-400" /> Problem
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">{project.details.problem}</p>
                    </div>
                  )}
                  {project.details.role && (
                    <div>
                      <div className="flex items-center gap-2 text-slate-200 text-sm font-semibold mb-1">
                        <User size={15} className="text-primary-400" /> My Role
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">{project.details.role}</p>
                    </div>
                  )}
                  {project.details.challenge && (
                    <div>
                      <div className="flex items-center gap-2 text-slate-200 text-sm font-semibold mb-1">
                        <AlertCircle size={15} className="text-secondary-400" /> Challenge &amp; Solution
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">{project.details.challenge}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Action links */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800">
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-sm font-medium transition-colors"
                >
                  <Github size={16} /> View Repository
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-500 hover:bg-primary-400 text-slate-950 text-sm font-medium transition-colors"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
