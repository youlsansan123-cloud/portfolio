import React from 'react';
import { Briefcase, Code2, Mail } from 'lucide-react';
import { profile } from '@/config/profile';
import { useLanguage } from '@/context/LanguageContext';

const Footer: React.FC = () => {
    const year = new Date().getFullYear();
    const { copy } = useLanguage();

    return (
        <footer className="border-t border-white/10 bg-[#050814] px-5 py-10 text-white sm:px-8 lg:px-10">
            <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div>
                    <p className="text-base font-semibold">{profile.name}</p>
                    <p className="mt-2 text-sm text-slate-400">{copy.profile.subtitle}</p>
                    <p className="mt-4 text-xs text-slate-500">© {year} - {profile.name}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-slate-300 hover:border-sky-300/40 hover:text-white" aria-label="LinkedIn">
                        <Briefcase className="h-4 w-4" />
                    </a>
                    <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-slate-300 hover:border-sky-300/40 hover:text-white" aria-label="GitHub">
                        <Code2 className="h-4 w-4" />
                    </a>
                    <a href={`mailto:${profile.email}`} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-slate-300 hover:border-sky-300/40 hover:text-white" aria-label="Email">
                        <Mail className="h-4 w-4" />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;


