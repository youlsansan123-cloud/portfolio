import React from 'react';
import { ArrowRight, CheckCircle2, Code2, GraduationCap, Mail, MapPin, Sparkles } from 'lucide-react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { profile } from '@/config/profile';
import { expertiseDomains, skillCategories } from '@/data/skills';
import { projects } from '@/data/projects';
import PortfolioButton from '@/components/portfolio/PortfolioButton';
import ProjectCard from '@/components/portfolio/ProjectCard';
import SectionTitle from '@/components/portfolio/SectionTitle';
import SkillCard from '@/components/portfolio/SkillCard';
import { useLanguage } from '@/context/LanguageContext';

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.82, delay, ease: [0.22, 1, 0.36, 1] as const },
    }),
};

const staggerContainer: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.08,
        },
    },
};

const sectionReveal: Variants = {
    hidden: { opacity: 0, y: 34 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
    },
};

const Home: React.FC = () => {
    const shouldReduceMotion = useReducedMotion();
    const { copy } = useLanguage();

    return (
        <main className="portfolio-surface overflow-hidden bg-[#050814] text-white">
            <section id="accueil" className="relative min-h-screen overflow-visible px-5 pt-28 sm:px-8 lg:px-10">
                <motion.div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_15%,rgba(56,189,248,0.16),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(124,58,237,0.13),transparent_28%)] motion-reduce:transform-none"
                    initial={{ opacity: 0 }}
                    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, backgroundPosition: ['0% 0%', '8% 5%', '0% 0%'] }}
                    transition={{ opacity: { duration: 1.3, delay: 2.65 }, backgroundPosition: { duration: 18, repeat: Infinity, ease: 'easeInOut' } }}
                />
                <motion.div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.4, delay: 2.9 }}
                />

                <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-14 py-12 lg:grid-cols-[1.1fr_0.9fr]">
                    <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
                        <motion.p custom={0.2} variants={fadeUp} className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-sky-200">
                            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                            {copy.home.greeting}
                        </motion.p>
                        <motion.h1 custom={0.58} variants={fadeUp} className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
                            {profile.name}
                        </motion.h1>
                        <motion.p custom={0.94} variants={fadeUp} className="mt-6 max-w-3xl text-xl font-medium leading-8 text-slate-200 sm:text-2xl">
                            {copy.profile.title}
                        </motion.p>
                        <motion.p custom={1.28} variants={fadeUp} className="mt-5 inline-flex w-fit rounded-full border border-sky-300/20 bg-sky-300/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-sky-200 sm:text-base">
                            {copy.profile.subtitle}
                        </motion.p>
                        <motion.p custom={1.64} variants={fadeUp} className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                            {copy.profile.description}
                        </motion.p>
                        <motion.div custom={2.0} variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <PortfolioButton href="#projets">
                                {copy.home.projectsButton}
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </PortfolioButton>
                            <PortfolioButton href="/contact" variant="secondary">
                                {copy.home.contactButton}
                                <Mail className="h-4 w-4" aria-hidden="true" />
                            </PortfolioButton>
                            <PortfolioButton href={profile.github} variant="ghost" external>
                                <Code2 className="h-4 w-4" aria-hidden="true" />
                                {copy.home.githubButton}
                            </PortfolioButton>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -10, 0] }}
                        transition={{ opacity: { duration: 0.95, delay: 2.42 }, scale: { duration: 0.95, delay: 2.42 }, y: { duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 3.2 } }}
                        className="relative z-10 mx-auto w-full max-w-md overflow-visible motion-reduce:transform-none"
                    >
                        <div className="profile-halo pointer-events-none absolute -inset-10 -z-10 rounded-full bg-sky-400/20 blur-3xl" aria-hidden="true" />
                        <div className="profile-orbit pointer-events-none absolute -inset-5 z-0 rounded-full" aria-hidden="true" />
                        <div className="profile-ring pointer-events-none absolute -inset-5 z-0 rounded-full" aria-hidden="true" />
                        <div className="group relative z-10 mx-auto aspect-square w-full max-w-[22rem] rounded-full border border-white/10 bg-white/[0.045] p-5 shadow-2xl shadow-black/30 transition duration-500 hover:scale-[1.025] hover:border-sky-300/35 hover:shadow-[0_25px_90px_rgba(56,189,248,0.22)] motion-reduce:transform-none">
                            <div className="aspect-square overflow-hidden rounded-full border border-sky-200/20 bg-[radial-gradient(circle_at_35%_20%,rgba(56,189,248,0.22),transparent_32%),linear-gradient(145deg,#0f172a,#050814)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
                                <img
                                    src="/images/profile-photo.png"
                                    alt={copy.home.portraitAlt}
                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <motion.section id="apropos" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={sectionReveal} className="border-y border-white/10 bg-white/[0.025] px-5 py-24 sm:px-8 lg:px-10">
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                    <SectionTitle eyebrow={copy.home.aboutEyebrow} title={copy.home.aboutTitle} />
                    <div className="space-y-6 text-base leading-8 text-slate-300">
                        {copy.home.aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

                        <h3 className="pt-4 text-xl font-bold text-white">{copy.home.approachTitle}</h3>
                        {copy.home.approachParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

                        <div className="mt-12 space-y-12">
                            <h3 className="border-b border-white/10 pb-4 text-2xl font-bold italic text-white">{copy.home.journeyTitle}</h3>

                            {/* ESATIC SECTION */}
                            <div className="relative pl-8 border-l-2 border-blue-500/30">
                                <div className="absolute -left-[9px] top-0 h-4 w-4 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                                <div className="flex items-center gap-3 mb-2 text-blue-400">
                                    <GraduationCap className="h-6 w-6" />
                                    <h4 className="text-lg font-black uppercase tracking-tighter">{copy.home.esaticTitle}</h4>
                                </div>
                                <p className="mb-3 font-bold italic text-white">{copy.home.esaticProgram} <span className="ml-2 rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] uppercase tracking-widest text-blue-300">{copy.home.inProgress}</span></p>
                                <p className="mb-4 text-sm leading-relaxed text-slate-400">{copy.home.esaticDescription}</p>
                                <div className="flex flex-wrap gap-2">
                                    {copy.home.esaticTopics.map((tech) => (
                                        <span key={tech} className="text-[10px] font-black uppercase px-3 py-1 bg-white/5 border border-white/5 rounded-lg text-slate-300">{tech}</span>
                                    ))}
                                </div>
                            </div>

                            {/* UFHB SECTION */}
                            <div className="relative pl-8 border-l-2 border-violet-500/30">
                                <div className="absolute -left-[9px] top-0 h-4 w-4 bg-violet-500 rounded-full shadow-[0_0_15px_rgba(139,92,246,0.5)]"></div>
                                <div className="flex items-center gap-3 mb-2 text-violet-400">
                                    <GraduationCap className="h-6 w-6" />
                                    <h4 className="text-lg font-black uppercase tracking-tighter">{copy.home.ufhbTitle}</h4>
                                </div>
                                <p className="mb-4 font-bold italic text-white">{copy.home.degree}</p>
                                <p className="mb-6 text-sm leading-relaxed text-slate-400">{copy.home.ufhbDescription}</p>

                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/5 shadow-sm">
                                        <h5 className="text-violet-300 font-black uppercase text-[10px] tracking-[0.2em] mb-4">{copy.home.mathematics}</h5>
                                        <ul className="grid grid-cols-1 gap-2 text-xs text-slate-400 font-medium">
                                            {copy.home.mathematicsTopics.map(item => (
                                                <li key={item} className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-violet-500/50" /> {item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/5 shadow-sm">
                                        <h5 className="text-blue-300 font-black uppercase text-[10px] tracking-[0.2em] mb-4">{copy.home.computerScience}</h5>
                                        <ul className="grid grid-cols-2 gap-2 text-xs text-slate-400 font-medium">
                                            {copy.home.computerScienceTopics.map(item => (
                                                <li key={item} className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-blue-500/50" /> {item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                                <p className="mt-8 text-sm text-slate-500 italic font-medium leading-relaxed">
                                    {copy.home.foundation}
                                </p>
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
                    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {expertiseDomains.map((domain) => {
                            const Icon = domain.icon;
                            const details = copy.domainDetails[domain.title];
                            return (
                                <motion.article key={domain.title} variants={sectionReveal} className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-300/40 hover:bg-white/[0.055] hover:shadow-[0_22px_70px_rgba(56,189,248,0.10)] motion-reduce:transform-none">
                                    <div className="mb-8 flex items-center justify-between">
                                        <span className="text-sm font-semibold text-sky-300">{domain.number}</span>
                                        <Icon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-white">{details.title}</h3>
                                    <p className="mt-3 text-sm leading-6 text-slate-400">{details.description}</p>
                                </motion.article>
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
                    <div className="mt-12 grid gap-6 lg:grid-cols-3">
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
                    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                        <PortfolioButton href="/contact">{copy.home.openContact}</PortfolioButton>
                        <PortfolioButton href={`mailto:${profile.email}`} variant="secondary">
                            {copy.home.sendEmail}
                        </PortfolioButton>
                    </div>
                </div>
            </motion.section>

            <style>{`
                @keyframes profileHaloPulse {
                    0%, 100% { opacity: 0.55; transform: scale(0.94); }
                    50% { opacity: 0.95; transform: scale(1.06); }
                }

                @keyframes profileRingDrift {
                    0% { transform: rotate(0deg) scale(1); }
                    50% { transform: rotate(180deg) scale(1.018); }
                    100% { transform: rotate(360deg) scale(1); }
                }

                @keyframes profileOrbitGlow {
                    0%, 100% { opacity: 0.55; filter: blur(0px); }
                    50% { opacity: 0.9; filter: blur(0.6px); }
                }

                .profile-halo {
                    animation: profileHaloPulse 6.5s ease-in-out infinite;
                }

                .profile-orbit {
                    background: conic-gradient(from 0deg, rgba(56, 189, 248, 0), rgba(56, 189, 248, 0.9), rgba(168, 85, 247, 0.72), rgba(56, 189, 248, 0));
                    padding: 2px;
                    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                    animation: profileRingDrift 11s linear infinite, profileOrbitGlow 5.5s ease-in-out infinite;
                }

                .profile-ring {
                    border: 1px solid rgba(125, 211, 252, 0.32);
                    box-shadow: 0 0 28px rgba(56, 189, 248, 0.24), inset 0 0 26px rgba(124, 58, 237, 0.12);
                    animation: profileRingDrift 16s linear infinite reverse;
                }

                @media (prefers-reduced-motion: reduce) {
                    .profile-halo,
                    .profile-orbit,
                    .profile-ring {
                        animation: none;
                    }
                }
            `}</style>
        </main>
    );
};

export default Home;
