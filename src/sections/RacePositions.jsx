import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollReveal, { ScrollRevealItem } from '../components/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

const positions = [
    { pos: 'P1', driver: 'Bortoleto', team: 'Audi', flag: '🇧🇷', color: '#00d26a' },
    { pos: 'P2', driver: 'Hamilton', team: 'Ferrari', flag: '🇬🇧', color: '#e10600' },
    { pos: 'P3', driver: 'Leclerc', team: 'Ferrari', flag: '🇲🇨', color: '#e10600' },
    { pos: 'P4', driver: 'Stroll', team: 'Aston Martin', flag: '🇨🇦', color: '#006f62' },
    { pos: 'P5', driver: 'Verstappen', team: 'Red Bull', flag: '🇳🇱', color: '#1e41ff' },
];

export default function RacePositions() {
    const sectionRef = useRef(null);
    const lineRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(lineRef.current, {
                scaleX: 0,
                transformOrigin: 'left center',
                duration: 1.5,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 70%',
                    end: 'center center',
                    scrub: 0.5,
                },
            });

            gsap.from('.position-card', {
                scale: 0.6,
                opacity: 0,
                y: 30,
                stagger: 0.15,
                duration: 0.6,
                ease: 'back.out(2)',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 60%',
                    toggleActions: 'play none none none',
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="positions"
            style={{ padding: '80px 0 100px', position: 'relative', overflow: 'hidden' }}
        >
            <div className="section-container">
                <ScrollReveal>
                    <ScrollRevealItem>
                        <div style={{ marginBottom: 60 }}>
                            <span style={{
                                fontSize: 12,
                                fontWeight: 600,
                                letterSpacing: '0.15em',
                                textTransform: 'uppercase',
                                color: 'var(--accent)',
                                marginBottom: 12,
                                display: 'block',
                            }}>
                                SÃO PAULO GRAND PRIX 2026
                            </span>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'baseline',
                                flexWrap: 'wrap',
                                gap: 16,
                            }}>
                                <h2 style={{
                                    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                                    fontWeight: 800,
                                    letterSpacing: '-0.03em',
                                }}>
                                    <span className="text-gradient">Race Positions</span>
                                </h2>
                                <div style={{ display: 'flex', gap: 24 }}>
                                    <div>
                                        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', display: 'block', marginBottom: 4 }}>BEST</span>
                                        <span style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                                            1:09<span style={{ color: 'var(--text-secondary)' }}>.419</span>
                                        </span>
                                    </div>
                                    <div>
                                        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', display: 'block', marginBottom: 4 }}>LAP</span>
                                        <span style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                                            12<span style={{ color: 'var(--text-secondary)' }}>/58</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ScrollRevealItem>
                </ScrollReveal>

                {/* Position Track */}
                <div style={{
                    position: 'relative',
                    padding: '40px 0',
                }}>
                    {/* Connection Line */}
                    <div
                        ref={lineRef}
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: 0,
                            right: 0,
                            height: 2,
                            background: 'linear-gradient(90deg, var(--accent), rgba(255,255,255,0.1))',
                            transformOrigin: 'left center',
                        }}
                    />

                    {/* Position Cards */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        position: 'relative',
                        zIndex: 2,
                        flexWrap: 'wrap',
                        gap: 16,
                    }}>
                        {positions.map((p) => (
                            <motion.div
                                key={p.pos}
                                className="position-card"
                                whileHover={{ scale: 1.08, y: -8 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: 12,
                                    flex: '1 1 120px',
                                }}
                            >
                                {/* Driver avatar placeholder */}
                                <div
                                    className="glass"
                                    style={{
                                        width: 72,
                                        height: 72,
                                        borderRadius: 12,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        border: `2px solid ${p.color}30`,
                                        cursor: 'pointer',
                                    }}
                                >
                                    <span style={{ fontSize: 24 }}>{p.flag}</span>
                                    <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-secondary)', marginTop: 2 }}>{p.driver.slice(0, 3).toUpperCase()}</span>
                                </div>

                                {/* Position badge */}
                                <div style={{
                                    padding: '4px 14px',
                                    borderRadius: 8,
                                    background: `${p.color}18`,
                                    border: `1px solid ${p.color}30`,
                                }}>
                                    <span style={{
                                        fontSize: 14,
                                        fontWeight: 800,
                                        fontFamily: 'var(--font-heading)',
                                        color: p.color,
                                    }}>
                                        {p.pos}
                                    </span>
                                </div>

                                {/* Name */}
                                <div style={{ textAlign: 'center' }}>
                                    <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{p.driver}</p>
                                    <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{p.team}</p>
                                </div>

                                {/* Track dot */}
                                <div style={{
                                    position: 'absolute',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    width: 12,
                                    height: 12,
                                    borderRadius: '50%',
                                    background: p.color,
                                    boxShadow: `0 0 12px ${p.color}60`,
                                    zIndex: -1,
                                }} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
