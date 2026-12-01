import React from 'react';
import { type SkillCategory } from '@/data/skills';
import { useLanguage } from '@/context/LanguageContext';

const SkillCard: React.FC<{ skill: SkillCategory }> = ({ skill }) => {
    const Icon = skill.icon;
    const { copy } = useLanguage();
    const details = copy.skillDetails[skill.title];
    const technologyLabels: Record<string, string> = copy.technologyLabels;

    return (
        <article className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-300/40 hover:bg-white/[0.055]">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-sky-300/20 bg-sky-300/10 text-sky-200">
                <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-white">{details?.title ?? skill.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{details?.description ?? skill.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
                {skill.technologies.map((technology) => (
                    <span key={technology} className="rounded-full border border-white/10 bg-slate-950/40 px-3 py-1 text-xs text-slate-300">
                        {technologyLabels[technology] ?? technology}
                    </span>
                ))}
            </div>
        </article>
    );
};

export default SkillCard;
