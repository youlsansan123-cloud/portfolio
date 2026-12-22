import React from 'react';
import { type SkillCategory } from '@/data/skills';
import { useLanguage } from '@/context/LanguageContext';
import SpotlightCard from './SpotlightCard';

const categoryAccents: Record<SkillCategory['title'], { badge: string; spotlight: string }> = {
    Backend: {
        badge: 'border-sky-400/25 bg-sky-400/10 text-sky-300',
        spotlight: 'rgba(56, 189, 248, 0.14)',
    },
    Frontend: {
        badge: 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300',
        spotlight: 'rgba(34, 211, 238, 0.14)',
    },
    'Database & Data': {
        badge: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300',
        spotlight: 'rgba(16, 185, 129, 0.14)',
    },
    'Big Data': {
        badge: 'border-violet-400/25 bg-violet-400/10 text-violet-300',
        spotlight: 'rgba(139, 92, 246, 0.14)',
    },
    'Cloud & DevOps': {
        badge: 'border-amber-400/25 bg-amber-400/10 text-amber-300',
        spotlight: 'rgba(245, 158, 11, 0.14)',
    },
    Conception: {
        badge: 'border-indigo-400/25 bg-indigo-400/10 text-indigo-300',
        spotlight: 'rgba(99, 102, 241, 0.14)',
    },
};

const SkillCard: React.FC<{ skill: SkillCategory }> = ({ skill }) => {
    const Icon = skill.icon;
    const { copy } = useLanguage();
    const details = copy.skillDetails[skill.title];
    const technologyLabels: Record<string, string> = copy.technologyLabels;
    const accent = categoryAccents[skill.title];

    return (
        <SpotlightCard spotlightColor={accent.spotlight} className="flex h-full flex-col p-6">
            <div className="mb-5 flex items-center justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${accent.badge}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-400">
                    {String(skill.technologies.length).padStart(2, '0')}
                </span>
            </div>
            <h3 className="text-lg font-semibold text-white">{details?.title ?? skill.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{details?.description ?? skill.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
                {skill.technologies.map((technology) => (
                    <span
                        key={technology}
                        className="rounded-full border border-white/10 bg-slate-950/40 px-3 py-1 font-mono text-[11px] text-slate-300"
                    >
                        {technologyLabels[technology] ?? technology}
                    </span>
                ))}
            </div>
        </SpotlightCard>
    );
};

export default SkillCard;
