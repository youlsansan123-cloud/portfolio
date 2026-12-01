import React from 'react';
import SkillCard from '@/components/portfolio/SkillCard';
import SectionTitle from '@/components/portfolio/SectionTitle';
import { skillCategories } from '@/data/skills';
import { useLanguage } from '@/context/LanguageContext';

const Skills: React.FC = () => {
    const { copy } = useLanguage();

    return (
        <main className="bg-[#050814] px-5 pb-24 pt-36 text-white sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
                <SectionTitle
                    eyebrow={copy.skillsPage.eyebrow}
                    title={copy.skillsPage.title}
                    description={copy.skillsPage.description}
                />
                <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {skillCategories.map((skill) => (
                        <SkillCard key={skill.title} skill={skill} />
                    ))}
                </div>
            </div>
        </main>
    );
};

export default Skills;
