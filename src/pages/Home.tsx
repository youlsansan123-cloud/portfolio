import React, { useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Code2, Copy, Download, GraduationCap, Mail, MapPin, Sparkles } from 'lucide-react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { profile } from '@/config/profile';
import { expertiseDomains, skillCategories } from '@/data/skills';
import { projects } from '@/data/projects';
import PortfolioButton from '@/components/portfolio/PortfolioButton';
import ProjectCard from '@/components/portfolio/ProjectCard';
import ProfilePortrait from '@/components/portfolio/ProfilePortrait';
import SectionTitle from '@/components/portfolio/SectionTitle';
import SkillCard from '@/components/portfolio/SkillCard';
import SpotlightCard from '@/components/portfolio/SpotlightCard';
import { useLanguage } from '@/context/LanguageContext';

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
    }),
};

const staggerContainer: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.04,
        },
    },
};

const sectionReveal: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
    },
};

const MARQUEE_STACK = [
    'Java 21',
    'Next.js 15',
    'React 19',
    'TypeScript',
    'Laravel 13',
    'Apache Kafka',
    'Apache Spark',
    'Hadoop HDFS',
    'PostgreSQL',
    'SQLite / JDBC',
    'Docker',
    'Tailwind CSS',
    'TensorFlow',
    'Sockets TCP',
];

const Home: React.FC = () => {
    const shouldReduceMotion = useReducedMotion();
    const { copy } = useLanguage();
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2200);
        } catch {
            // Clipboard API fallback ignored silently
        }
    };

    return (
        <main className="portfolio-surface overflow-hidden bg-[#050814] text-white">
            <section id="accueil" className="relative min-h-screen overflow-visible px-5 pt-28 sm:px-8 lg:px-10">
                <motion.div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_15%,rgba(56,189,248,0.16),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(124,58,237,0.13),transparent_28%)] motion-reduce:transform-none"
                    initial={{ opacity: 0 }}
                    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, backgroundPosition: ['0% 0%', '8% 5%', '0% 0%'] }}
                    transition={{ opacity: { duration: 0.8, delay: 0.1 }, backgroundPosition: { duration: 18, repeat: Infinity, ease: 'easeInOut' } }}
                />
                <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-24 top-16 -z-10 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl motion-reduce:hidden"
                    animate={shouldReduceMotion ? undefined : { x: [0, 32, -12, 0], y: [0, -24, 18, 0], scale: [1, 1.08, 0.96, 1] }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 top-32 -z-10 h-80 w-80 rounded-full bg-violet-500/15 blur-3xl motion-reduce:hidden"
                    animate={shouldReduceMotion ? undefined : { x: [0, -28, 16, 0], y: [0, 26, -16, 0], scale: [1, 0.95, 1.07, 1] }}
                    transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.2 }}
                />

                <div className="mx-auto flex min-h-[calc(100vh-7rem)] max-w-7xl flex-col justify-center py-12">
                    <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
                        <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
                            <motion.div custom={0.02} variants={fadeUp} className="mb-5 flex flex-wrap items-center gap-2.5">
                                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide text-emerald-300">
                                    <span className="relative flex h-2 w-2" aria-hidden="true">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                                    </span>
                                    {copy.home.availability}
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-sky-200">
                                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                                    {copy.home.greeting}
                                </span>
                            </motion.div>
                            <motion.h1 custom={0.12} variants={fadeUp} className="hero-name max-w-4xl bg-gradient-to-r from-white via-white to-sky-200 bg-clip-text text-4xl font-bold leading-[1.08] tracking-tight text-transparent sm:text-6xl lg:text-7xl">
                                {profile.name}
                            </motion.h1>
                            <motion.p custom={0.2} variants={fadeUp} className="mt-6 max-w-3xl text-xl font-medium leading-8 text-slate-200 sm:text-2xl">
                                {copy.profile.title}
                            </motion.p>
                            <motion.p custom={0.28} variants={fadeUp} className="mt-5 inline-flex w-fit rounded-full border border-sky-300/25 bg-sky-300/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-200 sm:text-sm">
                                {copy.profile.subtitle}
                            </motion.p>
                            <motion.p custom={0.36} variants={fadeUp} className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                                {copy.profile.description}
                            </motion.p>
                            <motion.div custom={0.44} variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                <PortfolioButton href="#projets">
                                    {copy.home.projectsButton}
                                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </PortfolioButton>
                                <PortfolioButton href="/contact" variant="secondary">
                                    {copy.home.contactButton}
                                    <Mail className="h-4 w-4" aria-hidden="true" />
                                </PortfolioButton>
                                {profile.cvUrl && (
                                    <PortfolioButton href={profile.cvUrl} variant="secondary" external>
                                        <Download className="h-4 w-4" aria-hidden="true" />
                                        {copy.home.cvButton}
                                    </PortfolioButton>
                                )}
                                <PortfolioButton href={profile.github} variant="ghost" external>
                                    <Code2 className="h-4 w-4" aria-hidden="true" />
                                    {copy.home.githubButton}
                                </PortfolioButton>
                            </motion.div>
                        </motion.div>

                        <ProfilePortrait
                            alt={copy.home.portraitAlt}
                            roleLabel="ESATIC · M1 SIGL"
                            locationLabel="Abidjan, CI"
                        />
                    </div>

                    <motion.dl
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4"
                    >
                        {copy.home.highlights.map((item) => (
                            <div
                                key={item.label}
                                className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-sm transition duration-300 hover:border-sky-300/30 hover:bg-white/[0.05]"
                            >
                                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                                    {item.label}
                                </dt>
                                <dd className="mt-1.5 text-sm font-semibold text-white sm:text-base">
                                    {item.value}
                                </dd>
                            </div>
                        ))}
                    </motion.dl>
                </div>
            </section>

            {/* Ruban technologique fluide (pause au survol) */}
            <div
                aria-label="Technologies principales"
                className="marquee-wrap relative overflow-hidden border-t border-white/10 bg-white/[0.02] py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
            >
                <div className="animate-marquee gap-3">
                    {[...MARQUEE_STACK, ...MARQUEE_STACK].map((tech, idx) => (
                        <span
                            key={`${tech}-${idx}`}
                            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-1.5 font-mono text-xs font-medium text-slate-300 transition hover:border-sky-300/40 hover:text-sky-200"
                        >
                            <span className="h-1.5 w-1.5 rounded-full bg-sky-400/80" aria-hidden="true" />
                            {tech}
                        </span>
                    ))}
                </div>
            </div>

            <motion.section id="apropos" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={sectionReveal} className="border-y border-white/10 bg-white/[0.025] px-5 py-24 sm:px-8 lg:px-10">
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                    <SectionTitle eyebrow={copy.home.aboutEyebrow} title={copy.home.aboutTitle} />
                    <div className="space-y-6 text-base leading-8 text-slate-300">
                        {copy.home.aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

                        <h3 className="pt-4 text-xl font-bold text-white">{copy.home.approachTitle}</h3>
                        {copy.home.approachParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

                        <div className="mt-12 space-y-8">
                            <h3 className="border-b border-white/10 pb-4 text-2xl font-bold text-white">{copy.home.journeyTitle}</h3>

                            {/* ESATIC SECTION */}
                            <div className="relative pl-8 border-l-2 border-sky-400/35">
                                <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.55)]" />
                                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                                    <div className="mb-2 flex items-center gap-3 text-sky-300">
                                        <GraduationCap className="h-5 w-5 shrink-0" aria-hidden="true" />
                                        <h4 className="text-base font-bold tracking-tight sm:text-lg">{copy.home.esaticTitle}</h4>
                                    </div>
                                    <p className="mb-3 flex flex-wrap items-center gap-2 font-semibold text-white">
                                        <span>{copy.home.esaticProgram}</span>
                                        <span className="rounded-full border border-sky-400/30 bg-sky-400/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-300">
                                            {copy.home.inProgress}
                                        </span>
                                    </p>
                                    <p className="mb-4 text-sm leading-relaxed text-slate-400">{copy.home.esaticDescription}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {copy.home.esaticTopics.map((tech) => (
                                            <span key={tech} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-medium text-slate-300">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* UFHB SECTION */}
                            <div className="relative pl-8 border-l-2 border-violet-400/35">
                                <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-violet-400 shadow-[0_0_15px_rgba(139,92,246,0.55)]" />
                                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                                    <div className="mb-2 flex items-center gap-3 text-violet-300">
                                        <GraduationCap className="h-5 w-5 shrink-0" aria-hidden="true" />
                                        <h4 className="text-base font-bold tracking-tight sm:text-lg">{copy.home.ufhbTitle}</h4>
                                    </div>
                                    <p className="mb-3 font-semibold text-white">{copy.home.degree}</p>
                                    <p className="mb-5 text-sm leading-relaxed text-slate-400">{copy.home.ufhbDescription}</p>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                                            <h5 className="mb-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-violet-300">{copy.home.mathematics}</h5>
                                            <ul className="space-y-2.5 text-xs font-medium leading-5 text-slate-300">
                                                {copy.home.mathematicsTopics.map((item) => (
                                                    <li key={item} className="flex items-start gap-2.5">
                                                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400/80" aria-hidden="true" />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                                            <h5 className="mb-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-sky-300">{copy.home.computerScience}</h5>
                                            <ul className="space-y-2.5 text-xs font-medium leading-5 text-slate-300">
                                                {copy.home.computerScienceTopics.map((item) => (
                                                    <li key={item} className="flex items-start gap-2.5">
                                                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400/80" aria-hidden="true" />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                    <p className="mt-6 text-sm italic leading-relaxed text-slate-400">
                                        {copy.home.foundation}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.section>

            <motion.section id="competences" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={sectionReveal} className="px-5 py-24 sm:px-8 lg:px-10">
                <div className="mx-auto max-w-7xl">
                    <SectionTitle
                        eyebrow={copy.home.domainsEyebrow}
                        title={copy.home.domainsTitle}
                        description={copy.home.domainsDescription}
                    />
                    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
                        {expertiseDomains.map((domain, index) => {
                            const Icon = domain.icon;
                            const details = copy.domainDetails[domain.title];
                            const bentoSpan = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
                            return (
                                <motion.div key={domain.title} variants={sectionReveal} className={bentoSpan}>
                                    <SpotlightCard className="h-full p-6 sm:p-7">
                                        <div className="mb-7 flex items-center justify-between">
                                            <span className="rounded-lg border border-sky-300/20 bg-sky-300/10 px-2.5 py-1 font-mono text-xs font-semibold text-sky-300">
                                                {domain.number}
                                            </span>
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300">
                                                <Icon className="h-5 w-5" aria-hidden="true" />
                                            </div>
                                        </div>
                                        <h3 className="text-lg font-semibold text-white sm:text-xl">{details.title}</h3>
                                        <p className="mt-3 text-sm leading-6 text-slate-400">{details.description}</p>
                                    </SpotlightCard>
                                </motion.div>
                            );
                        })}
                    </div>

                    <div className="mt-20">
                        <SectionTitle eyebrow={copy.home.stackEyebrow} title={copy.home.stackTitle} />
                        <div className="mt-10 grid gap-5 lg:grid-cols-3">
                            {skillCategories.slice(0, 3).map((skill) => (
                                <SkillCard key={skill.title} skill={skill} />
                            ))}
                        </div>
                        <Link to="/skills" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 transition hover:text-sky-200 hover:translate-x-1 motion-reduce:transform-none">
                            {copy.home.allSkills} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </motion.section>

            <motion.section id="projets" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={sectionReveal} className="border-y border-white/10 bg-white/[0.025] px-5 py-24 sm:px-8 lg:px-10">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <SectionTitle
                            eyebrow={copy.home.selectedProjectsEyebrow}
                            title={copy.home.selectedProjectsTitle}
                            description={copy.home.selectedProjectsDescription}
                        />
                        <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-sky-300 transition hover:text-sky-200 hover:translate-x-1 motion-reduce:transform-none">
                            {copy.home.allProjects} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                    <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {projects.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                </div>
            </motion.section>

            <motion.section id="contact" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={sectionReveal} className="px-5 py-24 sm:px-8 lg:px-10">
                <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.12),transparent_34%),rgba(255,255,255,0.035)] p-8 text-center transition duration-300 hover:border-sky-300/30 sm:p-12">
                    <MapPin className="mx-auto mb-5 h-6 w-6 text-sky-300" aria-hidden="true" />
                    <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{copy.home.contactTitle}</h2>
                    <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-300">
                        {copy.home.contactParagraph}
                    </p>
                    <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-200 font-medium">
                        {copy.home.contactFollowup}
                    </p>
                    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
                        <PortfolioButton href="/contact">{copy.home.openContact}</PortfolioButton>
                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-sky-300/50 hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
                        >
                            {copied ? (
                                <>
                                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                                    <span className="text-emerald-300">{copy.contact.copied}</span>
                                </>
                            ) : (
                                <>
                                    <Copy className="h-4 w-4 text-sky-300" aria-hidden="true" />
                                    <span>{copy.contact.copyEmail}</span>
                                </>
                            )}
                        </button>
                        <PortfolioButton href={`mailto:${profile.email}`} variant="secondary">
                            {copy.home.sendEmail}
                        </PortfolioButton>
                    </div>
                </div>
            </motion.section>
        </main>
    );
};

export default Home;
