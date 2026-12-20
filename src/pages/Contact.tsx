import React, { useState } from 'react';
import { Briefcase, Check, Code2, Copy, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import PortfolioButton from '@/components/portfolio/PortfolioButton';
import SectionTitle from '@/components/portfolio/SectionTitle';
import SpotlightCard from '@/components/portfolio/SpotlightCard';
import { profile } from '@/config/profile';
import { useLanguage } from '@/context/LanguageContext';

type FormStatus = 'idle' | 'submitting' | 'success' | 'mailto' | 'error';

const Contact: React.FC = () => {
    const { copy } = useLanguage();
    const [copied, setCopied] = useState(false);
    const [status, setStatus] = useState<FormStatus>('idle');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const contacts = [
        { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
        { label: 'LinkedIn', value: copy.contact.linkedin, href: profile.linkedin, icon: Briefcase },
        { label: 'GitHub', value: copy.contact.github, href: profile.github, icon: Code2 },
        { label: 'WhatsApp', value: copy.contact.whatsapp, href: profile.whatsapp, icon: MessageCircle },
    ];

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2200);
        } catch {
            // Clipboard API fallback ignored silently
        }
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const customEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
        const endpoint = customEndpoint || `https://formsubmit.co/ajax/${profile.email}`;

        setStatus('submitting');
        try {
            const payload = customEndpoint
                ? formData
                : {
                      name: formData.name,
                      email: formData.email,
                      _subject: formData.subject || `Portfolio — Nouveau message de ${formData.name}`,
                      message: formData.message,
                      _template: 'table',
                      _captcha: 'false',
                  };

            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                throw new Error('Request failed');
            }

            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch {
            setStatus('error');
        }
    };

    return (
        <main className="bg-[#050814] px-5 pb-24 pt-36 text-white sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
                <SectionTitle
                    eyebrow={copy.contact.eyebrow}
                    title={copy.contact.title}
                    description={copy.contact.description}
                />

                <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {contacts.map((contact) => {
                        const Icon = contact.icon;
                        return (
                            <SpotlightCard key={contact.label} className="p-0">
                                <a
                                    href={contact.href}
                                    target={contact.href.startsWith('http') ? '_blank' : undefined}
                                    rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
                                    className="block h-full p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
                                >
                                    <Icon className="mb-7 h-6 w-6 text-sky-300" aria-hidden="true" />
                                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                                        {contact.label}
                                    </p>
                                    <p className="mt-2.5 break-words text-base font-semibold text-white">{contact.value}</p>
                                </a>
                            </SpotlightCard>
                        );
                    })}
                </div>

                <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
                    <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.035] p-8">
                        <div>
                            <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/25 bg-violet-300/10 text-violet-300">
                                <MapPin className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <p className="text-lg font-semibold text-white">{profile.location}</p>
                            <p className="mt-3 text-sm leading-7 text-slate-400">
                                {copy.contact.locationDescription}
                            </p>

                            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                                    Email direct
                                </p>
                                <p className="mt-1 break-all font-mono text-sm font-medium text-white">
                                    {profile.email}
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-sky-300/50 hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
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
                                <Mail className="h-4 w-4" aria-hidden="true" />
                                {copy.contact.sendEmail}
                            </PortfolioButton>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="rounded-3xl border border-white/10 bg-white/[0.035] p-8"
                    >
                        <h3 className="text-xl font-semibold text-white">{copy.contact.formTitle}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-400">{copy.contact.formSubtitle}</p>

                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                            <div>
                                <label htmlFor="contact-name" className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                                    {copy.contact.nameLabel}
                                </label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                                    placeholder={copy.contact.namePlaceholder}
                                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20"
                                />
                            </div>
                            <div>
                                <label htmlFor="contact-email" className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                                    {copy.contact.emailLabel}
                                </label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                                    placeholder={copy.contact.emailPlaceholder}
                                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20"
                                />
                            </div>
                        </div>

                        <div className="mt-4">
                            <label htmlFor="contact-subject" className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                                {copy.contact.subjectLabel}
                            </label>
                            <input
                                id="contact-subject"
                                type="text"
                                required
                                value={formData.subject}
                                onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                                placeholder={copy.contact.subjectPlaceholder}
                                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20"
                            />
                        </div>

                        <div className="mt-4">
                            <label htmlFor="contact-message" className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                                {copy.contact.messageLabel}
                            </label>
                            <textarea
                                id="contact-message"
                                rows={4}
                                required
                                value={formData.message}
                                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                                placeholder={copy.contact.messagePlaceholder}
                                className="w-full resize-none rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20"
                            />
                        </div>

                        {status === 'success' && (
                            <p className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
                                {copy.contact.successMessage}
                            </p>
                        )}
                        {status === 'mailto' && (
                            <p className="mt-4 rounded-xl border border-sky-400/30 bg-sky-400/10 px-4 py-3 text-sm text-sky-200">
                                {copy.contact.mailtoSuccess}
                            </p>
                        )}
                        {status === 'error' && (
                            <p className="mt-4 rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-300">
                                {copy.contact.errorMessage}
                            </p>
                        )}

                        <div className="mt-6">
                            <button
                                type="submit"
                                disabled={status === 'submitting'}
                                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-sky-400/60 bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_55px_rgba(56,189,248,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Send className="h-4 w-4" aria-hidden="true" />
                                {status === 'submitting' ? copy.contact.submitting : copy.contact.submitButton}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
};

export default Contact;
