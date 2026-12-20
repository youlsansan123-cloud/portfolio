import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Search, Send, Sun, X } from 'lucide-react';
import { profile } from '@/config/profile';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';
import { OPEN_COMMAND_PALETTE_EVENT } from './CommandPalette';

const Navbar: React.FC = () => {
    const [open, setOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const { language, toggleLanguage, copy } = useLanguage();
    const isDark = theme === 'dark';
    const navItems = [
        { label: copy.nav.home, href: '/' },
        { label: copy.nav.about, href: '/#apropos' },
        { label: copy.nav.skills, href: '/skills' },
        { label: copy.nav.projects, href: '/projects' },
        { label: copy.nav.contact, href: '/contact' },
    ];

    return (
        <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-8">
            <nav className="portfolio-nav mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-[#070b18]/80 px-4 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl">
                <Link to="/" className="flex items-center gap-3 text-white" onClick={() => setOpen(false)}>
                    <span className="portfolio-logo flex h-10 w-10 items-center justify-center rounded-xl bg-sky-300 text-sm font-bold text-slate-950">
                        {profile.shortName}
                    </span>
                    <span className="hidden text-sm font-semibold sm:block">Youl</span>
                </Link>

                <div className="hidden items-center gap-1 md:flex">
                    {navItems.map((item) =>
                        item.href.includes('#') ? (
                            <Link key={item.href} to={item.href} className="portfolio-nav-link rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/[0.05] hover:text-white">
                                {item.label}
                            </Link>
                        ) : (
                            <NavLink
                                key={item.href}
                                to={item.href}
                                end={item.href === '/'}
                                className={({ isActive }) =>
                                    cn(
                                        'portfolio-nav-link rounded-xl px-4 py-2 text-sm font-medium transition',
                                        isActive ? 'bg-white/[0.07] text-white' : 'text-slate-300 hover:bg-white/[0.05] hover:text-white',
                                    )
                                }
                            >
                                {item.label}
                            </NavLink>
                        ),
                    )}
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))}
                        className="portfolio-theme-toggle hidden h-10 cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 font-mono text-[11px] font-semibold text-slate-300 transition hover:border-sky-300/40 hover:bg-white/[0.08] hover:text-white sm:inline-flex"
                        aria-label="Command palette (Ctrl+K)"
                        title="Ctrl + K"
                    >
                        <Search className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Ctrl K</span>
                    </button>

                    <button
                        type="button"
                        onClick={toggleLanguage}
                        className="inline-flex h-10 min-w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-3 text-xs font-bold tracking-wider text-white transition hover:border-sky-300/40 hover:bg-white/[0.08]"
                        aria-label={copy.nav.switchLanguage}
                        title={copy.nav.switchLanguage}
                    >
                        {language === 'fr' ? 'EN' : 'FR'}
                    </button>

                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="portfolio-theme-toggle inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:border-sky-300/40 hover:bg-white/[0.08]"
                        aria-label={isDark ? copy.nav.lightMode : copy.nav.darkMode}
                        title={isDark ? copy.nav.lightMode : copy.nav.darkMode}
                    >
                        {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
                    </button>

                    <Link to="/contact" className="portfolio-contact-link hidden items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white hover:border-sky-300/40 md:inline-flex">
                        {copy.nav.contactMe}
                        <Send className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <button
                        type="button"
                        className="portfolio-menu-button inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white md:hidden"
                        aria-label={open ? copy.nav.closeMenu : copy.nav.openMenu}
                        aria-expanded={open}
                        onClick={() => setOpen((value) => !value)}
                    >
                        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </nav>

            {open && (
                <div className="portfolio-mobile-menu mx-auto mt-3 max-w-7xl rounded-2xl border border-white/10 bg-[#070b18]/95 p-3 shadow-2xl shadow-black/30 backdrop-blur-xl md:hidden">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            to={item.href}
                            onClick={() => setOpen(false)}
                            className="portfolio-mobile-link block rounded-xl px-4 py-3 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            )}
        </header>
    );
};

export default Navbar;
