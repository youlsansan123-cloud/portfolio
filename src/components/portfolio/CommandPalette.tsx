import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Briefcase,
    Check,
    Code2,
    Copy,
    FolderKanban,
    Globe,
    Home,
    Layers,
    Mail,
    MessageCircle,
    Moon,
    Search,
    Sun,
    User,
    X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '@/config/profile';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';

interface CommandItem {
    id: string;
    label: string;
    group: 'navigation' | 'actions';
    keywords: string;
    icon: React.ComponentType<{ className?: string }>;
    onSelect: () => void;
}

export const OPEN_COMMAND_PALETTE_EVENT = 'open-command-palette';

const CommandPalette: React.FC = () => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);
    const [copied, setCopied] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const navigate = useNavigate();
    const { language, toggleLanguage, copy } = useLanguage();
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault();
                setOpen((prev) => !prev);
            } else if (event.key === 'Escape') {
                setOpen(false);
            }
        };

        const handleOpenEvent = () => setOpen(true);

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, handleOpenEvent);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, handleOpenEvent);
        };
    }, []);

    useEffect(() => {
        if (!open) {
            setQuery('');
            setActiveIndex(0);
            return;
        }
        const frame = requestAnimationFrame(() => inputRef.current?.focus());
        return () => cancelAnimationFrame(frame);
    }, [open]);

    const items = useMemo<CommandItem[]>(() => {
        const go = (to: string) => {
            setOpen(false);
            navigate(to);
        };

        const openExternal = (url: string) => {
            setOpen(false);
            window.open(url, '_blank', 'noopener,noreferrer');
        };

        const copyEmail = async () => {
            try {
                await navigator.clipboard.writeText(profile.email);
                setCopied(true);
                window.setTimeout(() => {
                    setCopied(false);
                    setOpen(false);
                }, 900);
            } catch {
                setOpen(false);
            }
        };

        return [
            {
                id: 'home',
                label: copy.nav.home,
                group: 'navigation',
                keywords: 'accueil home top debut',
                icon: Home,
                onSelect: () => go('/'),
            },
            {
                id: 'about',
                label: copy.nav.about,
                group: 'navigation',
                keywords: 'apropos about profil esatic ufhb parcours',
                icon: User,
                onSelect: () => go('/#apropos'),
            },
            {
                id: 'skills',
                label: copy.nav.skills,
                group: 'navigation',
                keywords: 'competences skills stack technologies backend frontend data',
                icon: Layers,
                onSelect: () => go('/skills'),
            },
            {
                id: 'projects',
                label: copy.nav.projects,
                group: 'navigation',
                keywords: 'projets projects agrosentinel edumanager fixivoire portfolio',
                icon: FolderKanban,
                onSelect: () => go('/projects'),
            },
            {
                id: 'contact',
                label: copy.nav.contact,
                group: 'navigation',
                keywords: 'contact email message',
                icon: Mail,
                onSelect: () => go('/contact'),
            },
            {
                id: 'copy-email',
                label: copied ? copy.contact.copied : `${copy.contact.copyEmail} (${profile.email})`,
                group: 'actions',
                keywords: 'copier copy email mail',
                icon: copied ? Check : Copy,
                onSelect: () => void copyEmail(),
            },
            {
                id: 'theme',
                label: theme === 'dark' ? copy.nav.lightMode : copy.nav.darkMode,
                group: 'actions',
                keywords: 'theme dark light sombre clair mode',
                icon: theme === 'dark' ? Sun : Moon,
                onSelect: () => {
                    toggleTheme();
                    setOpen(false);
                },
            },
            {
                id: 'language',
                label: copy.nav.switchLanguage,
                group: 'actions',
                keywords: 'langue language french english fr en',
                icon: Globe,
                onSelect: () => {
                    toggleLanguage();
                    setOpen(false);
                },
            },
            {
                id: 'github',
                label: 'GitHub',
                group: 'actions',
                keywords: 'github code repos',
                icon: Code2,
                onSelect: () => openExternal(profile.github),
            },
            {
                id: 'linkedin',
                label: 'LinkedIn',
                group: 'actions',
                keywords: 'linkedin profil reseau',
                icon: Briefcase,
                onSelect: () => openExternal(profile.linkedin),
            },
            {
                id: 'whatsapp',
                label: 'WhatsApp',
                group: 'actions',
                keywords: 'whatsapp chat discussion',
                icon: MessageCircle,
                onSelect: () => openExternal(profile.whatsapp),
            },
        ];
    }, [copy, copied, navigate, theme, toggleLanguage, toggleTheme]);

    const filteredItems = useMemo(() => {
        const normalized = query.trim().toLowerCase();
        if (!normalized) return items;
        return items.filter(
            (item) =>
                item.label.toLowerCase().includes(normalized) ||
                item.keywords.toLowerCase().includes(normalized),
        );
    }, [items, query]);

    useEffect(() => {
        setActiveIndex(0);
    }, [query]);

    const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            setActiveIndex((prev) => (filteredItems.length ? (prev + 1) % filteredItems.length : 0));
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            setActiveIndex((prev) =>
                filteredItems.length ? (prev - 1 + filteredItems.length) % filteredItems.length : 0,
            );
        } else if (event.key === 'Enter' && filteredItems[activeIndex]) {
            event.preventDefault();
            filteredItems[activeIndex].onSelect();
        }
    };

    const placeholder =
        language === 'fr' ? 'Rechercher une page ou une action...' : 'Search a page or action...';
    const emptyText = language === 'fr' ? 'Aucun résultat.' : 'No results found.';
    const navGroupLabel = language === 'fr' ? 'Navigation' : 'Navigation';
    const actionsGroupLabel = language === 'fr' ? 'Actions rapides' : 'Quick actions';

    const navItems = filteredItems.filter((item) => item.group === 'navigation');
    const actionItems = filteredItems.filter((item) => item.group === 'actions');

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="fixed inset-0 z-[80] flex items-start justify-center bg-slate-950/75 px-4 pt-[12vh] backdrop-blur-md"
                    onClick={() => setOpen(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Command palette"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: -8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: -8 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(event) => event.stopPropagation()}
                        className="command-palette-panel w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#090f22] text-white shadow-2xl shadow-black/60"
                    >
                        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
                            <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleInputKeyDown}
                                placeholder={placeholder}
                                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-400"
                            />
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                aria-label={copy.projectCard.close}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:text-white"
                            >
                                <X className="h-4 w-4" aria-hidden="true" />
                            </button>
                        </div>

                        <div className="max-h-[55vh] overflow-y-auto p-2">
                            {filteredItems.length === 0 ? (
                                <p className="px-3 py-8 text-center text-sm text-slate-400">{emptyText}</p>
                            ) : (
                                <>
                                    {navItems.length > 0 && (
                                        <div className="mb-2">
                                            <p className="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                                                {navGroupLabel}
                                            </p>
                                            {navItems.map((item) => {
                                                const globalIdx = filteredItems.indexOf(item);
                                                const Icon = item.icon;
                                                return (
                                                    <button
                                                        key={item.id}
                                                        type="button"
                                                        onClick={item.onSelect}
                                                        onMouseEnter={() => setActiveIndex(globalIdx)}
                                                        className={cn(
                                                            'flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition',
                                                            activeIndex === globalIdx
                                                                ? 'bg-sky-400/15 text-sky-200'
                                                                : 'text-slate-300 hover:bg-white/[0.05]',
                                                        )}
                                                    >
                                                        <Icon className="h-4 w-4 shrink-0" />
                                                        <span className="font-medium">{item.label}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}

                                    {actionItems.length > 0 && (
                                        <div>
                                            <p className="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                                                {actionsGroupLabel}
                                            </p>
                                            {actionItems.map((item) => {
                                                const globalIdx = filteredItems.indexOf(item);
                                                const Icon = item.icon;
                                                return (
                                                    <button
                                                        key={item.id}
                                                        type="button"
                                                        onClick={item.onSelect}
                                                        onMouseEnter={() => setActiveIndex(globalIdx)}
                                                        className={cn(
                                                            'flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition',
                                                            activeIndex === globalIdx
                                                                ? 'bg-sky-400/15 text-sky-200'
                                                                : 'text-slate-300 hover:bg-white/[0.05]',
                                                        )}
                                                    >
                                                        <Icon className="h-4 w-4 shrink-0" />
                                                        <span className="truncate font-medium">{item.label}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}
                                </>
                            )}
                        </div>

                        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 font-mono text-[10px] text-slate-500">
                            <span>↑↓ {language === 'fr' ? 'naviguer' : 'navigate'} · ↵ {language === 'fr' ? 'ouvrir' : 'select'}</span>
                            <span>ESC</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CommandPalette;
