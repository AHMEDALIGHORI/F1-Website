import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollReveal, { ScrollRevealItem } from '../components/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

// Simplified Interlagos circuit path
const trackPath = "M 150 250 C 150 150 200 80 300 80 C 400 80 450 120 500 180 C 550 240 600 280 680 260 C 760 240 800 180 780 120 C 760 60 700 40 640 60 C 580 80 560 140 520 130 C 480 120 460 80 420 60 C 380 40 320 50 280 80 C 240 110 220 160 200 200 C 180 240 150 250 150 250 Z";

const sectorColors = ['var(--accent)', '#ff8c00', 'var(--green)'];

const trackInfo = [
    { label: 'Circuit', value: 'Interlagos' },
    { label: 'Turns', value: '15' },
    { label: 'Length', value: '4.309 km' },
    { label: 'DRS Zones', value: '2' },
];

export default function TrackMap() {
    const sectionRef = useRef(null);
    const pathRef = useRef(null);

    useEffect(() => {
        const path = pathRef.current;
        if (!path) return;

        const length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;

        const ctx = gsap.context(() => {
            gsap.to(path, {
                strokeDashoffset: 0,
                duration: 3,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 60%',
                    end: 'bottom 40%',
                    scrub: 1,
                },
            });

            // Animate dots
            gsap.from('.track-dot', {
                scale: 0,
                opacity: 0,
                stagger: 0.2,
                duration: 0.5,
                ease: 'back.out(3)',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 50%',
                    toggleActions: 'play none none none',
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="track"
            style={{ padding: '100px 0', position: 'relative' }}
        >
            {/* Background glow */}
            <div style={{
                position: 'absolute',
                bottom: '10%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 600,
                height: 400,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(225,6,0,0.04), transparent)',
                filter: 'blur(100px)',
                pointerEvents: 'none',
            }} />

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
                                CIRCUIT OVERVIEW
                            </span>
                            <h2 style={{
                                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                                fontWeight: 800,
                                letterSpacing: '-0.03em',
                            }}>
                                <span className="text-gradient">Autódromo José Carlos Pace</span>
                            </h2>
                        </div>
                    </ScrollRevealItem>
                </ScrollReveal>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 40,
                    alignItems: 'center',
                }}
                    className="track-grid"
                >
                    {/* SVG Track */}
                    <div
                        className="glass"
                        style={{
                            padding: 40,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            aspectRatio: '1',
                            maxHeight: 500,
                        }}
                    >
                        <svg viewBox="100 20 740 280" style={{ width: '100%', height: 'auto' }}>
                            {/* Track outline (faint) */}
                            <path
                                d={trackPath}
                                fill="none"
                                stroke="rgba(255,255,255,0.06)"
                                strokeWidth="8"
                                strokeLinecap="round"
                            />
                            {/* Animated track line */}
                            <path
                                ref={pathRef}
                                d={trackPath}
                                fill="none"
                                stroke="url(#trackGradient)"
                                strokeWidth="3"
                                strokeLinecap="round"
                            />
                            {/* Gradient */}
                            <defs>
                                <linearGradient id="trackGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="var(--accent)" />
                                    <stop offset="50%" stopColor="#ff8c00" />
                                    <stop offset="100%" stopColor="var(--green)" />
                                </linearGradient>
                            </defs>
                            {/* Sector dots */}
                            {[
                                { x: 300, y: 80 },
                                { x: 680, y: 260 },
                                { x: 200, y: 200 },
                                { x: 520, y: 130 },
                                { x: 420, y: 60 },
                            ].map((dot, i) => (
                                <g key={i} className="track-dot">
                                    <circle cx={dot.x} cy={dot.y} r="6" fill={sectorColors[i % 3]} opacity="0.8" />
                                    <circle cx={dot.x} cy={dot.y} r="10" fill="none" stroke={sectorColors[i % 3]} strokeWidth="1" opacity="0.3" />
                                </g>
                            ))}
                        </svg>
                    </div>

                    {/* Track Info */}
                    <div>
                        <ScrollReveal>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                {trackInfo.map((info, i) => (
                                    <ScrollRevealItem key={i}>
                                        <div
                                            className="glass"
                                            style={{
                                                padding: '18px 24px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                            }}
                                        >
                                            <span style={{
                                                fontSize: 13,
                                                fontWeight: 500,
                                                color: 'var(--text-secondary)',
                                                letterSpacing: '0.02em',
                                            }}>
                                                {info.label}
                                            </span>
                                            <span style={{
                                                fontSize: 18,
                                                fontWeight: 700,
                                                fontFamily: 'var(--font-heading)',
                                            }}>
                                                {info.value}
                                            </span>
                                        </div>
                                    </ScrollRevealItem>
                                ))}

                                {/* Sectors */}
                                <ScrollRevealItem>
                                    <div
                                        className="glass"
                                        style={{ padding: '20px 24px' }}
                                    >
                                        <span style={{
                                            fontSize: 11,
                                            fontWeight: 600,
                                            letterSpacing: '0.1em',
                                            color: 'var(--text-muted)',
                                            display: 'block',
                                            marginBottom: 14,
                                            textTransform: 'uppercase',
                                        }}>
                                            SECTOR OVERVIEW
                                        </span>
                                        <div style={{ display: 'flex', gap: 12 }}>
                                            {['Sector 1', 'Sector 2', 'Sector 3'].map((sector, i) => (
                                                <div key={i} style={{
                                                    flex: 1,
                                                    padding: '10px',
                                                    borderRadius: 'var(--radius-xs)',
                                                    background: `${sectorColors[i]}10`,
                                                    border: `1px solid ${sectorColors[i]}20`,
                                                    textAlign: 'center',
                                                }}>
                                                    <div style={{
                                                        width: 6,
                                                        height: 6,
                                                        borderRadius: '50%',
                                                        background: sectorColors[i],
                                                        margin: '0 auto 6px',
                                                    }} />
                                                    <span style={{
                                                        fontSize: 11,
                                                        fontWeight: 600,
                                                        color: sectorColors[i],
                                                    }}>
                                                        {sector}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </ScrollRevealItem>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .track-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </section>
    );
}
