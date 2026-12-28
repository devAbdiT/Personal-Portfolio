import { useEffect, useMemo, useState, ComponentType } from 'react';
import { ExternalLink, Github, Info, X } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { motion } from 'motion/react';
import {
  MediCareThumb,
  DevOverflowThumb,
  LuminaShopThumb,
  HabitTrackerThumb,
  TypeRaceThumb,
} from './ProjectThumbs';
import { projects, projectMatchesSkill, type ProjectItem } from '../data/projects';
import { ProjectDetailsModal } from './ProjectDetailsModal';

const thumbMap: Record<string, ComponentType> = {
  typerace: TypeRaceThumb,
  medicare: MediCareThumb,
  'habit-tracker': HabitTrackerThumb,
  devoverflow: DevOverflowThumb,
  'lumina-shop': LuminaShopThumb,
};

interface ProjectsProps {
  selectedSkill?: string | null;
  onClearSkill?: () => void;
}

export function Projects({ selectedSkill = null, onClearSkill }: ProjectsProps) {
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  // Allow terminal `open <project>` command to open a project's details modal
  useEffect(() => {
    const handleOpenDetails = (e: Event) => {
      const slug = (e as CustomEvent<{ slug: string }>).detail?.slug;
      if (!slug) return;
      const found = projects.find((p) => p.slug === slug);
      if (found) {
        setSelectedTech('All');
        setActiveProject(found);
      }
    };
    window.addEventListener('open-project-details', handleOpenDetails);
    return () => window.removeEventListener('open-project-details', handleOpenDetails);
  }, []);

  // Ensure all projects are visible when highlighting by a skill
  useEffect(() => {
    if (selectedSkill) setSelectedTech('All');
  }, [selectedSkill]);

  const matchedCount = useMemo(() => {
    if (!selectedSkill) return 0;
    return projects.filter((p) => projectMatchesSkill(p, selectedSkill)).length;
  }, [selectedSkill]);

  const filterOptions = useMemo(() => {
    const tagSet = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
    return ['All', ...Array.from(tagSet)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedTech === 'All') return projects;
    return projects.filter((p) => p.tags.includes(selectedTech));
  }, [selectedTech]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="projects" className="min-h-screen py-24 px-6 relative">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={itemVariants} className="mb-10">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-500 mb-4">
              Featured Projects
            </h2>
            <p className="text-slate-400 font-mono text-sm uppercase tracking-widest pl-1 border-l-2 border-primary-500">
              Full-Stack First • Selected Works
            </p>
          </motion.div>

          {/* Technology Filters */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-2 mb-10"
            role="group"
            aria-label="Filter projects by technology"
          >
            {filterOptions.map((tech) => {
              const isActive = selectedTech === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedTech(tech)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-primary-500 text-slate-950 border-primary-400 font-semibold shadow-[0_0_15px_rgba(var(--primary-glow),0.4)]'
                      : 'bg-slate-900/60 text-slate-300 border-slate-700/80 hover:border-primary-500/50 hover:text-primary-300'
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </motion.div>

          {/* Skill highlight banner */}
          {selectedSkill && onClearSkill && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-primary-500/10 border border-primary-500/40 text-sm">
              <span className="text-slate-200">
                Highlighting projects using{' '}
                <strong className="text-primary-300 font-mono">{selectedSkill}</strong> ({matchedCount} of {projects.length})
              </span>
              <button
                type="button"
                onClick={onClearSkill}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 hover:border-primary-400 hover:text-primary-300 text-xs font-mono uppercase tracking-wider cursor-pointer transition-colors"
              >
                <X size={13} /> Clear
              </button>
            </div>
          )}

          <motion.div
            key={selectedTech}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000"
          >
            {filteredProjects.map((project) => {
              const ThumbComponent = thumbMap[project.slug];
              const isHighlighted = selectedSkill ? projectMatchesSkill(project, selectedSkill) : false;
              const isDimmed = selectedSkill ? !isHighlighted : false;
              return (
                <motion.div
                  variants={itemVariants}
                  key={project.id}
                  className={`h-full transition-opacity duration-300 ${isDimmed ? 'opacity-35' : 'opacity-100'}`}
                >
                  <TiltCard className="h-full">
                    <div
                      className={`h-full bg-slate-900/40 backdrop-blur-md rounded-2xl border overflow-hidden flex flex-col group relative preserve-3d transition-colors duration-500 ${
                        isHighlighted
                          ? 'border-primary-400 ring-2 ring-primary-500/50 shadow-[0_0_25px_rgba(var(--primary-glow),0.3)]'
                          : 'border-white/10 hover:border-primary-500/50'
                      }`}
                    >
                      {/* Card Image */}
                      <div
                        className={`h-48 w-full ${project.image} relative isolate overflow-hidden`}
                        style={{ transform: 'translateZ(30px)' }}
                      >
                        {ThumbComponent && <ThumbComponent />}
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity mix-blend-overlay pointer-events-none" />

                        <span className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-sm border border-primary-500/40 text-primary-300">
                          {project.category}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex-grow flex flex-col preserve-3d relative">
                        <h3
                          className="text-xl font-bold font-display text-slate-100 mb-3"
                          style={{ transform: 'translateZ(40px)' }}
                        >
                          {project.title}
                        </h3>

                        <p
                          className="text-slate-400 text-sm mb-6 flex-grow"
                          style={{ transform: 'translateZ(20px)' }}
                        >
                          {project.description}
                        </p>

                        {/* Tags */}
                        <div
                          className="flex flex-wrap gap-2 mb-6"
                          style={{ transform: 'translateZ(30px)' }}
                        >
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 bg-slate-800 text-primary-300 rounded border border-primary-500/20"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Links */}
                        <div
                          className="flex flex-wrap justify-between items-center gap-3 pt-4 border-t border-slate-700/50"
                          style={{ transform: 'translateZ(10px)' }}
                        >
                          <div className="flex items-center gap-4">
                            <a
                              href={project.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-slate-300 hover:text-primary-400 transition-colors flex items-center gap-1 text-sm font-medium"
                            >
                              <Github size={16} /> Repo
                            </a>
                            {project.demo && (
                              <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-300 hover:text-secondary-400 transition-colors flex items-center gap-1 text-sm font-medium"
                              >
                                <ExternalLink size={16} /> Live
                              </a>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 hover:border-primary-400 hover:text-primary-300 transition-colors cursor-pointer"
                          >
                            <Info size={14} /> Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      <ProjectDetailsModal
        project={activeProject}
        ThumbComponent={activeProject ? thumbMap[activeProject.slug] : undefined}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
