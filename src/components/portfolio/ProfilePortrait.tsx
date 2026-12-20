import React, { useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { MapPin } from 'lucide-react';

interface ProfilePortraitProps {
    alt: string;
    roleLabel: string;
    locationLabel: string;
}

const ProfilePortrait: React.FC<ProfilePortraitProps> = ({ alt, roleLabel, locationLabel }) => {
    const shouldReduceMotion = useReducedMotion();
    const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const smoothRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
        stiffness: 180,
        damping: 22,
    });
    const smoothRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
        stiffness: 180,
        damping: 22,
    });

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
        if (shouldReduceMotion) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        mouseX.set(px - 0.5);
        mouseY.set(py - 0.5);
        setGlare({ x: px * 100, y: py * 100, opacity: 1 });
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
        setGlare((prev) => ({ ...prev, opacity: 0 }));
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto w-full max-w-[23rem]"
            style={{ perspective: 1000 }}
        >
            {/* Calm ambient backlight */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.20),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(124,58,237,0.16),transparent_55%)] blur-2xl transition-opacity duration-500"
            />

            <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={
                    shouldReduceMotion
                        ? undefined
                        : {
                              rotateX: smoothRotateX,
                              rotateY: smoothRotateY,
                              transformStyle: 'preserve-3d',
                          }
                }
                className="group relative rounded-[2rem] border border-white/12 bg-white/[0.035] p-2.5 shadow-[0_24px_70px_rgba(2,6,23,0.45)] backdrop-blur-sm transition-colors duration-500 hover:border-sky-300/35"
            >
                <div className="relative aspect-[4/4.3] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[linear-gradient(145deg,#0f172a,#050814)]">
                    <img
                        src="/images/profile-photo.png"
                        alt={alt}
                        className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />

                    {/* Subtle cursor-following specular sheen */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                        style={{
                            opacity: glare.opacity,
                            background: `radial-gradient(320px circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.13), transparent 55%)`,
                        }}
                    />

                    {/* Subtle bottom vignette for legibility */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent"
                    />

                    {/* Editorial frosted caption bar */}
                    <div className="profile-caption absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-slate-950/70 px-3.5 py-2.5 backdrop-blur-md">
                        <div className="flex items-center gap-2 min-w-0">
                            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                            <span className="truncate font-mono text-[11px] font-semibold tracking-wide text-white">
                                {roleLabel}
                            </span>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-slate-300">
                            <MapPin className="h-3 w-3 text-sky-300" aria-hidden="true" />
                            {locationLabel}
                        </span>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default ProfilePortrait;
