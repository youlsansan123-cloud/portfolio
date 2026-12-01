import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface PortfolioButtonProps {
    href: string;
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'ghost';
    className?: string;
    external?: boolean;
    ariaLabel?: string;
}

const styles = {
    primary:
        'border-sky-400/60 bg-sky-400 text-slate-950 shadow-[0_18px_55px_rgba(56,189,248,0.22)] hover:bg-sky-300',
    secondary:
        'border-white/12 bg-white/[0.04] text-white hover:border-sky-300/50 hover:bg-white/[0.07]',
    ghost: 'border-transparent bg-transparent text-slate-300 hover:text-white',
};

const PortfolioButton: React.FC<PortfolioButtonProps> = ({
    href,
    children,
    variant = 'primary',
    className,
    external,
    ariaLabel,
}) => {
    const classNames = cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_50px_rgba(56,189,248,0.18)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 motion-reduce:transform-none',
        styles[variant],
        className,
    );

    if (external || href.startsWith('mailto:') || href.startsWith('https://')) {
        return (
            <a href={href} className={classNames} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} aria-label={ariaLabel}>
                {children}
            </a>
        );
    }

    if (href.startsWith('#')) {
        return (
            <a href={href} className={classNames} aria-label={ariaLabel}>
                {children}
            </a>
        );
    }

    return (
        <Link to={href} className={classNames} aria-label={ariaLabel}>
            {children}
        </Link>
    );
};

export default PortfolioButton;

