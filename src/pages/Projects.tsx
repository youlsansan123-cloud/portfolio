import React, { useMemo, useState } from 'react';
import { projects, type Project } from '@/data/projects';
import ProjectCard from '@/components/portfolio/ProjectCard';
import SectionTitle from '@/components/portfolio/SectionTitle';
import { cn } from '@/lib/utils';

const filters: Array<'Tous' | Project['category']> = ['Tous', 'Web', 'Mobile', 'Data', 'AI'];

const Projects: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('Tous');
    const visibleProjects = useMemo(
        () => (activeFilter === 'Tous' ? projects : projects.filter((project) => project.category === activeFilter)),
        [activeFilter],
    );

    return (
        <main className="bg-[#050814] px-5 pb-24 pt-36 text-white sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
                <SectionTitle
                    eyebrow="Portfolio"
                    title="Projets selectionnes"
                    description="Une vue complete des projets presentes, alimentee par les donnees centralisees du portfolio."
                />
                <div className="mt-8 flex flex-wrap gap-2">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            onClick={() => setActiveFilter(filter)}
                            className={cn(
                                'rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300',
                                activeFilter === filter
                                    ? 'border-sky-300 bg-sky-300 text-slate-950'
                                    : 'border-white/10 bg-white/[0.035] text-slate-300 hover:border-sky-300/40',
                            )}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
                <div className="mt-12 grid gap-6 lg:grid-cols-3">
                    {visibleProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </main>
    );
};

export default Projects;
