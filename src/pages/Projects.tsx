import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { projects, type Project } from '@/data/projects';
import ProjectCard from '@/components/portfolio/ProjectCard';
import SectionTitle from '@/components/portfolio/SectionTitle';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';

const availableCategories: Array<Project['category']> = Array.from(
    new Set(projects.map((project) => project.category)),
);
const filters: Array<'all' | Project['category']> = ['all', ...availableCategories];

const Projects: React.FC = () => {
    const { copy } = useLanguage();
    const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('all');
    const visibleProjects = useMemo(
        () => (activeFilter === 'all' ? projects : projects.filter((project) => project.category === activeFilter)),
        [activeFilter],
    );
    const filterLabels: Record<(typeof filters)[number], string> = {
        all: copy.projectsPage.all,
        Web: 'Web',
        Mobile: 'Mobile',
        Data: 'Data',
        AI: 'AI',
    };

    return (
        <main className="bg-[#050814] px-5 pb-24 pt-36 text-white sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
                <SectionTitle
                    eyebrow={copy.projectsPage.eyebrow}
                    title={copy.projectsPage.title}
                    description={copy.projectsPage.description}
                />
                <div className="mt-8 flex flex-wrap gap-2">
                    {filters.map((filter) => {
                        const isActive = activeFilter === filter;
                        return (
                            <button
                                key={filter}
                                type="button"
                                onClick={() => setActiveFilter(filter)}
                                className={cn(
                                    'relative cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300',
                                    isActive
                                        ? 'border-sky-300 text-slate-950'
                                        : 'border-white/10 bg-white/[0.035] text-slate-300 hover:border-sky-300/40',
                                )}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="activeProjectFilter"
                                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                        className="absolute inset-0 z-0 rounded-full bg-sky-300"
                                    />
                                )}
                                <span className="relative z-10">{filterLabels[filter]}</span>
                            </button>
                        );
                    })}
                </div>
                <motion.div layout className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {visibleProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </motion.div>
            </div>
        </main>
    );
};

export default Projects;
