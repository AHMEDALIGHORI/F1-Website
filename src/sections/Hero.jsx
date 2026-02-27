import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import MagneticButton from '../components/MagneticButton';

export default function Hero() {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start'],
    });

    const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
    const textY = useTransform(scrollYProgress, [0, 0.4], [0, -60]);
    const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 0.8]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.hero-letter', {
                y: 120,
                opacity: 0,
                rotateX: -90,
                stagger: 0.04,
                duration: 1.2,
                ease: 'power4.out',
                delay: 0.5,
            });
            gsap.from('.hero-subtitle', {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
                delay: 1.2,
            });
            gsap.from('.hero-badge', {
                scale: 0.8,
                opacity: 0,
                duration: 0.6,
                ease: 'back.out(2)',
                delay: 1.5,
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const title = 'Formula 1';

    return (
        <section
            ref={sectionRef}
            id="hero"
            style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden',
            }}
        >
            {/* Background Image with Parallax */}
            <motion.div
                style={{
                    position: 'absolute',
                    inset: 0,
                    y: bgY,
                }}
            >
                <img
                    src="/car1.webp"
                    alt="Audi F1 car on track"
                    style={{
                        width: '100%',
                        height: '120%',
                        objectFit: 'cover',
                        objectPosition: 'center 60%',
                    }}
                />
            </motion.div>

            {/* Dark gradient overlay */}
            <motion.div
                style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: overlayOpacity,
                    background: 'linear-gradient(180deg, rgba(7,7,13,0.4) 0%, rgba(7,7,13,0.6) 50%, rgba(7,7,13,0.95) 100%)',
                }}
            />

            {/* Aurora gradient orb */}
            <div
                className="animate-aurora"
                style={{
                    position: 'absolute',
                    top: '10%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 600,
                    height: 400,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(225,6,0,0.15), rgba(255,77,77,0.05), transparent)',
                    filter: 'blur(80px)',
                    pointerEvents: 'none',
                }}
            />

            {/* Content */}
            <motion.div
                style={{
                    position: 'relative',
                    zIndex: 10,
                    textAlign: 'center',
                    opacity: textOpacity,
                    y: textY,
                    padding: '0 20px',
                }}
            >
                {/* Powertrain Badge */}
                <div className="hero-badge" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '8px 20px',
                    borderRadius: 30,
                    background: 'rgba(255,255,255,0.06)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    marginBottom: 24,
                }}>
                    <span style={{ fontSize: 20 }}>🏎️</span>
                    <span style={{
                        fontSize: 12,
                        fontWeight: 600,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--text-secondary)',
                    }}>
                        POWERTRAIN
                    </span>
                    <span style={{ fontSize: 14 }}>🇩🇪</span>
                    <span style={{
                        fontSize: 12,
                        fontWeight: 600,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        color: 'var(--text-secondary)',
                    }}>
                        NEUBURG, GERMANY
                    </span>
                </div>

                {/* Title with letter animation */}
                <h1
                    ref={titleRef}
                    style={{
                        fontSize: 'clamp(3.5rem, 12vw, 10rem)',
                        fontWeight: 900,
                        lineHeight: 0.95,
                        letterSpacing: '-0.04em',
                        perspective: 500,
                        marginBottom: 20,
                    }}
                >
                    {title.split('').map((char, i) => (
                        <span
                            key={i}
                            className="hero-letter"
                            style={{
                                display: 'inline-block',
                                transformOrigin: 'bottom',
                            }}
                        >
                            {char === ' ' ? '\u00A0' : char}
                        </span>
                    ))}
                </h1>

                {/* Subtitle */}
                <div className="hero-subtitle" style={{ marginBottom: 32 }}>
                    <p style={{
                        fontSize: 'clamp(1rem, 2vw, 1.3rem)',
                        color: 'var(--text-secondary)',
                        fontWeight: 300,
                        maxWidth: 500,
                        margin: '0 auto',
                        lineHeight: 1.6,
                    }}>
                        São Paulo Grand Prix 2026
                    </p>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        marginTop: 12,
                        padding: '6px 14px',
                        borderRadius: 20,
                        background: 'rgba(225, 6, 0, 0.12)',
                        border: '1px solid rgba(225, 6, 0, 0.2)',
                    }}>
                        <div className="live-dot" />
                        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-light)', letterSpacing: '0.06em' }}>
                            LIVE — QUALIFYING
                        </span>
                    </div>
                </div>

                {/* CTA Buttons */}
                <div className="hero-badge" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <MagneticButton>
                        Live Updates
                    </MagneticButton>
                    <MagneticButton
                        style={{ background: 'transparent' }}
                        className="glass"
                    >
                        Highlights
                    </MagneticButton>
                </div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                style={{
                    position: 'absolute',
                    bottom: 40,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    opacity: textOpacity,
                    zIndex: 10,
                }}
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                        width: 24,
                        height: 40,
                        borderRadius: 12,
                        border: '2px solid rgba(255,255,255,0.2)',
                        display: 'flex',
                        justifyContent: 'center',
                        paddingTop: 8,
                    }}
                >
                    <motion.div
                        style={{
                            width: 3,
                            height: 8,
                            borderRadius: 2,
                            background: 'var(--accent)',
                        }}
                    />
                </motion.div>
            </motion.div>
        </section>
    );
}
