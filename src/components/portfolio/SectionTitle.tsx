import React from 'react';

interface SectionTitleProps {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: 'left' | 'center';
}

const SectionTitle: React.FC<SectionTitleProps> = ({ eyebrow, title, description, align = 'left' }) => {
    return (
        <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
            {eyebrow && (
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-sky-300/80">
                    {eyebrow}
                </p>
            )}
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
            {description && <p className="mt-4 text-base leading-8 text-slate-300">{description}</p>}
        </div>
    );
};

export default SectionTitle;
