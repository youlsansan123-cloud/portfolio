import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Send, Sun, X } from 'lucide-react';
import { profile } from '@/config/profile';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';

const navItems = [
    { label: 'Accueil', href: '/' },
    { label: 'À propos', href: '/#apropos' },
    { label: 'Compétences', href: '/skills' },
    { label: 'Projets', href: '/projects' },
    { label: 'Contact', href: '/contact' },
];

const Navbar: React.FC = () => {
    const [open, setOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === 'dark';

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
                            <a key={item.href} href={item.href} className="portfolio-nav-link rounded-xl px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white">
                                {item.label}
                            </a>
                        ) : (
                            <NavLink
                                key={item.href}
                                to={item.href}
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
                        onClick={toggleTheme}
                        className="portfolio-theme-toggle inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:border-sky-300/40 hover:bg-white/[0.08]"
                        aria-label={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
                        title={isDark ? 'Mode clair' : 'Mode sombre'}
                    >
                        {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
                    </button>

                    <Link to="/contact" className="portfolio-contact-link hidden items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white hover:border-sky-300/40 md:inline-flex">
                        Me contacter
                        <Send className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <button
                        type="button"
                        className="portfolio-menu-button inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white md:hidden"
                        aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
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
                        <a
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="portfolio-mobile-link block rounded-xl px-4 py-3 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );
};

export default Navbar;
