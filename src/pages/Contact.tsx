import React from 'react';
import { Briefcase, Code2, Mail, MessageCircle, MapPin } from 'lucide-react';
import PortfolioButton from '@/components/portfolio/PortfolioButton';
import SectionTitle from '@/components/portfolio/SectionTitle';
import { profile } from '@/config/profile';

const contacts = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
    { label: 'LinkedIn', value: 'Profil LinkedIn', href: profile.linkedin, icon: Briefcase },
    { label: 'GitHub', value: 'Repositories GitHub', href: profile.github, icon: Code2 },
    { label: 'WhatsApp', value: 'Echanger sur WhatsApp', href: profile.whatsapp, icon: MessageCircle },
];

const Contact: React.FC = () => {
    return (
        <main className="bg-[#050814] px-5 pb-24 pt-36 text-white sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
                <SectionTitle
                    eyebrow="Contact"
                    title="Travaillons ensemble"
                    description="Vous avez un projet, une opportunite ou souhaitez simplement echanger ? N'hesitez pas a me contacter."
                />
                <div className="mt-12 grid gap-5 lg:grid-cols-4">
                    {contacts.map((contact) => {
                        const Icon = contact.icon;
                        return (
                            <a
                                key={contact.label}
                                href={contact.href}
                                target={contact.href.startsWith('http') ? '_blank' : undefined}
                                rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
                                className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-300/40 hover:bg-white/[0.055] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
                            >
                                <Icon className="mb-8 h-6 w-6 text-sky-300" aria-hidden="true" />
                                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">{contact.label}</p>
                                <p className="mt-3 break-words text-base font-semibold text-white">{contact.value}</p>
                            </a>
                        );
                    })}
                </div>
                <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.035] p-8">
                    <MapPin className="mb-4 h-5 w-5 text-violet-300" aria-hidden="true" />
                    <p className="text-sm font-semibold text-white">{profile.location}</p>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">
                        Disponible pour echanger autour de projets logiciels, data, cloud ou d'opportunites academiques et techniques.
                    </p>
                    <div className="mt-6">
                        <PortfolioButton href={`mailto:${profile.email}`}>Envoyer un email</PortfolioButton>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Contact;


