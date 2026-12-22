import React from 'react';
import { Cpu, ImageIcon, MapPin, Play, ScanLine, ShieldCheck, Wrench } from 'lucide-react';
import { type Project } from '@/data/projects';
import { useLanguage } from '@/context/LanguageContext';

interface ProjectPreviewProps {
    project: Project;
    className?: string;
}

const ProjectPreview: React.FC<ProjectPreviewProps> = ({ project, className = '' }) => {
    const { language, copy } = useLanguage();

    if (project.image && project.id === 'voyaci') {
        const videoBadge = language === 'fr' ? 'Démo vidéo' : 'Video demo';
        return (
            <div className="project-custom-preview relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.24),transparent_45%),radial-gradient(circle_at_85%_85%,rgba(99,102,241,0.24),transparent_48%),linear-gradient(145deg,#070d1f,#0d152a)] p-3 sm:p-4">
                <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/15 bg-slate-950/90 shadow-2xl shadow-black/50 transition duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                    <div className="flex items-center justify-between border-b border-white/10 bg-slate-900/90 px-3 py-1.5">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="truncate rounded-md border border-white/10 bg-slate-950/70 px-2.5 py-0.5 font-mono text-[9px] text-slate-300">
                            VoyaCI · Java TCP + Next.js
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[9px] text-sky-300">
                            <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                            {videoBadge}
                        </span>
                    </div>
                    <div className="relative flex-1 overflow-hidden bg-slate-950">
                        <img
                            src={project.image}
                            alt={`${copy.projectCard.imageAlt} ${project.title}`}
                            className={`h-full w-full object-cover object-top ${className}`}
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>
        );
    }

    if (project.image && project.id === 'dataflow360') {
        return (
            <div className="project-custom-preview relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.22),transparent_45%),radial-gradient(circle_at_85%_85%,rgba(124,58,237,0.22),transparent_48%),linear-gradient(145deg,#070d1f,#0d152a)] p-3 sm:p-4">
                <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/15 bg-slate-950/90 shadow-2xl shadow-black/50 transition duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                    <div className="flex items-center justify-between border-b border-white/10 bg-slate-900/90 px-3 py-1.5">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="truncate rounded-md border border-white/10 bg-slate-950/70 px-2.5 py-0.5 font-mono text-[9px] text-slate-300">
                            DataFlow 360 · Lambda Architecture
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[9px] text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                            Live
                        </span>
                    </div>
                    <div className="relative flex-1 overflow-hidden bg-white">
                        <img
                            src={project.image}
                            alt={`${copy.projectCard.imageAlt} ${project.title}`}
                            className={`h-full w-full object-cover object-top ${className}`}
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>
        );
    }

    if (project.image) {
        return (
            <img
                src={project.image}
                alt={`${copy.projectCard.imageAlt} ${project.title}`}
                className={`h-full w-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${className}`}
                loading="lazy"
            />
        );
    }

    if (project.id === 'agrosentinel') {
        const crops = language === 'fr' ? ['Cacao', 'Mangue', 'Tomate'] : ['Cocoa', 'Mango', 'Tomato'];
        const scanLabel = language === 'fr' ? 'Diagnostic foliaire IA' : 'AI Leaf Diagnostics';
        const confidenceLabel = language === 'fr' ? 'Confiance' : 'Confidence';

        return (
            <div className="project-custom-preview relative flex h-full w-full flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_20%_18%,rgba(16,185,129,0.28),transparent_42%),radial-gradient(circle_at_85%_85%,rgba(56,189,248,0.22),transparent_45%),linear-gradient(145deg,#07131e,#0b1929)] p-4 text-white">
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:22px_22px]" aria-hidden="true" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-200">
                        <Cpu className="h-3 w-3" aria-hidden="true" />
                        TensorFlow · Mobile AI
                    </span>
                    <span className="font-mono text-[10px] text-slate-300">OFFLINE SQLITE</span>
                </div>

                <div className="relative z-10 my-2 grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border border-white/10 bg-slate-950/65 p-3 backdrop-blur-md">
                    <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
                            <ScanLine className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{scanLabel}</span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                            {crops.map((crop, idx) => (
                                <span
                                    key={crop}
                                    className={
                                        idx === 0
                                            ? 'rounded-md border border-emerald-400/40 bg-emerald-400/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-100'
                                            : 'rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-slate-200'
                                    }
                                >
                                    {crop}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-2 text-right">
                        <p className="font-mono text-[9px] uppercase tracking-wider text-emerald-200/80">{confidenceLabel}</p>
                        <p className="font-mono text-sm font-bold text-emerald-300">96.4%</p>
                    </div>
                </div>

                <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-slate-300">
                    <span className="inline-flex items-center gap-1 text-emerald-200">
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        VIBEATHON CI
                    </span>
                    <span>CNN · React Native</span>
                </div>
            </div>
        );
    }

    if (project.id === 'klasio') {
        const modules = language === 'fr'
            ? ['Multi-Écoles', 'Bulletins PDF', 'Portail Parents', 'Finances FCFA']
            : ['Multi-School', 'PDF Report Cards', 'Parent Portal', 'Tuition FCFA'];
        const subtitle = language === 'fr' ? 'SaaS Gestion Scolaire · Control Tower' : 'School Management SaaS · Control Tower';

        return (
            <div className="project-custom-preview relative flex h-full w-full flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_18%_18%,rgba(99,102,241,0.34),transparent_44%),radial-gradient(circle_at_85%_85%,rgba(14,165,233,0.26),transparent_46%),linear-gradient(145deg,#070b1a,#0f172a)] p-4 text-white">
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:22px_22px]" aria-hidden="true" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-sky-500 font-extrabold text-xs text-white shadow-md">
                            K
                        </span>
                        <span className="font-extrabold text-xs tracking-tight text-white">
                            Klas<span className="text-sky-400">io</span>
                        </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-200">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                        Live · cPanel
                    </span>
                </div>

                <div className="relative z-10 my-2 rounded-xl border border-white/10 bg-slate-950/70 p-3 backdrop-blur-md">
                    <p className="text-[11px] font-semibold text-indigo-200">{subtitle}</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {modules.map((mod, idx) => (
                            <span
                                key={mod}
                                className={
                                    idx === 0
                                        ? 'rounded-md border border-indigo-400/40 bg-indigo-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-indigo-100'
                                        : 'rounded-md border border-white/10 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-slate-200'
                                }
                            >
                                {mod}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-slate-300">
                    <span className="inline-flex items-center gap-1 text-indigo-200">
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        Laravel 13 · React 19
                    </span>
                    <span className="text-sky-300">youl.devsphere.ci</span>
                </div>
            </div>
        );
    }

    if (project.id === 'fixivoire') {
        const services = language === 'fr'
            ? ['Plomberie', 'Livraison', 'Réparation']
            : ['Plumbing', 'Delivery', 'Phone Repair'];
        const matchingLabel = language === 'fr' ? 'Mise en relation géolocalisée' : 'Geolocated service matching';

        return (
            <div className="project-custom-preview relative flex h-full w-full flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_80%_20%,rgba(124,58,237,0.30),transparent_42%),radial-gradient(circle_at_15%_85%,rgba(56,189,248,0.24),transparent_45%),linear-gradient(145deg,#090d1f,#12172f)] p-4 text-white">
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:22px_22px]" aria-hidden="true" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-200">
                        <Wrench className="h-3 w-3" aria-hidden="true" />
                        Laravel · REST API
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-violet-200">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        Abidjan
                    </span>
                </div>

                <div className="relative z-10 my-2 rounded-xl border border-white/10 bg-slate-950/65 p-3 backdrop-blur-md">
                    <p className="text-[11px] font-semibold text-sky-200">{matchingLabel}</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {services.map((service) => (
                            <span
                                key={service}
                                className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-slate-200"
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                                {service}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-slate-300">
                    <span>MySQL · Geolocation</span>
                    <span className="text-sky-300">Clients ↔ Pros</span>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.20),transparent_34%),linear-gradient(135deg,rgba(15,23,42,0.95),rgba(30,41,59,0.72))]">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-sky-200">
                <ImageIcon className="h-7 w-7" aria-hidden="true" />
            </div>
        </div>
    );
};

export default ProjectPreview;
