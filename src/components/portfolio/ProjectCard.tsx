import React, { useState } from 'react';
import { ArrowUpRight, Code2, Eye, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { type Project } from '@/data/projects';
import PortfolioButton from './PortfolioButton';
import ProjectPreview from './ProjectPreview';
import ProjectModal from './ProjectModal';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
    const { copy } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [spot, setSpot] = useState({ x: 0, y: 0, opacity: 0 });
    const details = copy.projectDetails[project.id] as {
        title?: string;
        subtitle?: string;
        description: string;
        achievements: readonly string[];
        demoLabel?: string;
        githubLabel?: string;
    };
    const displayTitle = details.title ?? project.title;

    const handleMove = (e: React.MouseEvent<HTMLElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, opacity: 1 });
    };

    return (
        <>
            <motion.article
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onMouseMove={handleMove}
                onMouseLeave={() => setSpot((s) => ({ ...s, opacity: 0 }))}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] transition duration-300 hover:-translate-y-1 hover:border-sky-300/40 hover:bg-white/[0.055] hover:shadow-[0_22px_70px_rgba(56,189,248,0.10)] motion-reduce:transform-none"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-px z-10 rounded-2xl transition-opacity duration-300"
                    style={{
                        opacity: spot.opacity,
                        background: `radial-gradient(340px circle at ${spot.x}px ${spot.y}px, rgba(56,189,248,0.11), transparent 65%)`,
                    }}
                />
                <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-t-2xl bg-slate-900 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sky-300"
                    aria-label={`${copy.projectCard.details} — ${project.title}`}
                >
                    <ProjectPreview project={project} />
                </button>

                <div className="flex flex-1 flex-col p-5">
                    <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                        <span className="shrink-0">{project.category}</span>
                        {project.completion !== undefined && (
                            <div className="flex flex-1 items-center gap-3">
                                <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${project.completion}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.0, ease: 'easeOut' }}
                                        className={cn(
                                            'h-full rounded-full',
                                            project.completion === 100 ? 'bg-emerald-500' : 'bg-sky-500',
                                        )}
                                    />
                                </div>
                                <span className="shrink-0 text-[10px] font-bold text-slate-400">{project.completion}%</span>
                            </div>
                        )}
                        <span className="shrink-0 text-sky-300">{project.number}</span>
                    </div>

                    <h3 className="text-base font-semibold leading-snug text-white sm:text-lg">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(true)}
                            className="cursor-pointer text-left transition hover:text-sky-300"
                        >
                            {displayTitle}
                        </button>
                    </h3>
                    {details.subtitle && (
                        <p className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-300">
                            {details.subtitle}
                        </p>
                    )}
                    <p className="mt-2.5 line-clamp-3 text-xs leading-6 text-slate-300 sm:text-sm">{details.description}</p>

                    {details.achievements.length > 0 && (
                        <div className="mt-4 space-y-1.5">
                            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                                {copy.projectCard.achievements}
                            </p>
                            <ul className="space-y-1">
                                {details.achievements.slice(0, 2).map((achievement) => (
                                    <li key={achievement} className="flex items-start gap-2 text-xs leading-5 text-slate-400">
                                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-500/60" />
                                        <span className="line-clamp-2">{achievement}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 5).map((technology) => (
                            <span
                                key={technology}
                                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300"
                            >
                                {technology}
                            </span>
                        ))}
                        {project.technologies.length > 5 && (
                            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-sky-300">
                                +{project.technologies.length - 5}
                            </span>
                        )}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                        {project.demo ? (
                            <PortfolioButton href={project.demo} variant="primary" external>
                                {details.demoLabel ? <Rocket className="h-4 w-4" aria-hidden="true" /> : null}
                                {details.demoLabel ?? copy.projectCard.viewProject}
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </PortfolioButton>
                        ) : (
                            <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500">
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

                        <button
                            type="button"
                            onClick={() => setIsModalOpen(true)}
                            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-sky-300/50 hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
                        >
                            <Eye className="h-4 w-4" aria-hidden="true" />
                            {copy.projectCard.details}
                        </button>
                    </div>
                </div>
            </motion.article>

            <ProjectModal project={isModalOpen ? project : null} onClose={() => setIsModalOpen(false)} />
        </>
    );
};

export default ProjectCard;
