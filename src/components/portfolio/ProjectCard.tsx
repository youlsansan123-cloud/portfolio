import React from 'react';
import { ArrowUpRight, Code2, ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { type Project } from '@/data/projects';
import PortfolioButton from './PortfolioButton';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
    const { copy } = useLanguage();
    const details = copy.projectDetails[project.id];

    return (
        <article className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] transition duration-300 hover:-translate-y-1 hover:border-sky-300/40 hover:bg-white/[0.055] hover:shadow-[0_22px_70px_rgba(56,189,248,0.10)] motion-reduce:transform-none">
            <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl bg-slate-900">
                {project.image ? (
                    <img
                        src={project.image}
                        alt={`${copy.projectCard.imageAlt} ${project.title}`}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        loading="lazy"
                    />
                ) : project.imagePlaceholder ? (
                    <div className="flex h-full w-full items-center justify-center border border-white/10 bg-[radial-gradient(circle_at_25%_20%,rgba(56,189,248,0.18),transparent_32%),linear-gradient(135deg,rgba(15,23,42,0.98),rgba(30,41,59,0.82))] p-6 transition duration-700 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                        <div className="w-full max-w-sm rounded-2xl border border-dashed border-sky-300/30 bg-white/[0.04] p-5 text-center">
                            <ImageIcon className="mx-auto h-8 w-8 text-sky-200" aria-hidden="true" />
                            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-sky-100">{copy.projectCard.screenshot}</p>
                            <p className="mt-2 text-xs leading-5 text-slate-400">{copy.projectCard.addImage}: {project.imagePlaceholder}</p>
                        </div>
                    </div>
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.20),transparent_34%),linear-gradient(135deg,rgba(15,23,42,0.95),rgba(30,41,59,0.72))]">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-sky-200">
                            <ImageIcon className="h-7 w-7" aria-hidden="true" />
                        </div>
                    </div>
                )}
            </div>
            <div className="p-6">
                <div className="mb-4 flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                    <span className="shrink-0">{project.category}</span>
                    {project.completion !== undefined && (
                        <div className="flex flex-1 items-center gap-3">
                            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${project.completion}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: "easeOut" }}
                                    className={cn(
                                        "h-full rounded-full",
                                        project.completion === 100 ? "bg-emerald-500" : "bg-sky-500"
                                    )}
                                />
                            </div>
                            <span className="shrink-0 text-[9px] font-black text-slate-500">{project.completion}%</span>
                        </div>
                    )}
                    <span className="shrink-0 text-sky-300">{project.number}</span>
                </div>
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                {details.subtitle && (
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                        {details.subtitle}
                    </p>
                )}
                <p className="mt-3 text-sm leading-7 text-slate-300">{details.description}</p>

                {details.achievements.length > 0 && (
                    <div className="mt-5 space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">{copy.projectCard.achievements}</p>
                        <ul className="space-y-1.5">
                            {details.achievements.map((achievement, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-xs leading-5 text-slate-400">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-500/50" />
                                    {achievement}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                        <span key={technology} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300">
                            {technology}
                        </span>
                    ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                    {project.github && (
                        <PortfolioButton href={project.github} variant="secondary" external>
                            <Code2 className="h-4 w-4" aria-hidden="true" />
                            GitHub
                        </PortfolioButton>
                    )}
                    {project.demo ? (
                        <PortfolioButton href={project.demo} variant="primary">
                            {copy.projectCard.viewProject}
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </PortfolioButton>
                    ) : (
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/5 bg-white/[0.02] text-[10px] font-black uppercase tracking-widest text-slate-500 cursor-default">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                            {copy.projectCard.inProgress}
                        </span>
                    )}
                </div>
            </div>
        </article>
    );
};

export default ProjectCard;
