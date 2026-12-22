import React, { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Code2, Rocket, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { type Project } from '@/data/projects';
import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';
import PortfolioButton from './PortfolioButton';
import ProjectPreview from './ProjectPreview';

interface ProjectModalProps {
    project: Project | null;
    onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
    const { copy } = useLanguage();

    useEffect(() => {
        if (!project) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [project, onClose]);

    const details = project
        ? (copy.projectDetails[project.id] as {
              title?: string;
              subtitle?: string;
              description: string;
              achievements: readonly string[];
              demoLabel?: string;
              githubLabel?: string;
          })
        : null;

    return (
        <AnimatePresence>
            {project && details && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md sm:p-6"
                    onClick={onClose}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="project-modal-title"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 12 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(event) => event.stopPropagation()}
                        className="project-modal-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/12 bg-[#090f22] text-white shadow-2xl shadow-black/50"
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label={copy.projectCard.close}
                            className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-slate-950/75 text-white backdrop-blur-md transition hover:border-sky-300/50 hover:bg-slate-900"
                        >
                            <X className="h-5 w-5" aria-hidden="true" />
                        </button>

                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                            {project.video ? (
                                <video
                                    src={project.video}
                                    poster={project.image ?? undefined}
                                    controls
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    className="h-full w-full object-cover bg-slate-950"
                                />
                            ) : (
                                <ProjectPreview project={project} />
                            )}
                        </div>

                        <div className="p-6 sm:p-8">
                            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                                <span>{project.category}</span>
                                <span className="text-sky-300">#{project.number}</span>
                            </div>

                            <h3 id="project-modal-title" className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                                {details.title ?? project.title}
                            </h3>
                            {details.subtitle && (
                                <p className="mt-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                                    {details.subtitle}
                                </p>
                            )}

                            {project.completion !== undefined && (
                                <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                                    <div className="mb-2 flex items-center justify-between font-mono text-xs">
                                        <span className="text-slate-400">{copy.projectCard.progress}</span>
                                        <span className="font-bold text-white">{project.completion}%</span>
                                    </div>
                                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                                        <div
                                            style={{ width: `${project.completion}%` }}
                                            className={cn(
                                                'h-full rounded-full',
                                                project.completion === 100 ? 'bg-emerald-500' : 'bg-sky-500',
                                            )}
                                        />
                                    </div>
                                </div>
                            )}

                            <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">{details.description}</p>

                            {details.achievements.length > 0 && (
                                <div className="mt-6">
                                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                                        {copy.projectCard.achievements}
                                    </p>
                                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                                        {details.achievements.map((achievement) => (
                                            <li
                                                key={achievement}
                                                className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.025] p-3 text-xs leading-5 text-slate-300"
                                            >
                                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                                                <span>{achievement}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="mt-6">
                                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                                    {copy.projectCard.stack}
                                </p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {project.technologies.map((technology) => (
                                        <span
                                            key={technology}
                                            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                                        >
                                            {technology}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                                {project.demo ? (
                                    <PortfolioButton href={project.demo} variant="primary" external>
                                        {details.demoLabel ? <Rocket className="h-4 w-4" aria-hidden="true" /> : null}
                                        {details.demoLabel ?? copy.projectCard.viewProject}
                                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                    </PortfolioButton>
                                ) : (
                                    <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                                        {copy.projectCard.inProgress}
                                    </span>
                                )}
                                {project.github && (
                                    <PortfolioButton href={project.github} variant="secondary" external>
                                        <Code2 className="h-4 w-4" aria-hidden="true" />
                                        {details.githubLabel ?? 'GitHub'}
                                    </PortfolioButton>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ProjectModal;
