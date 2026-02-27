import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ScrollReveal, { ScrollRevealItem } from '../components/ScrollReveal';

export default function Legends() {
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });

    const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
    const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
    const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 0.4, 0.7]);

    return (
        <section
            ref={sectionRef}
            id="legends"
            style={{
                position: 'relative',
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden',
            }}
        >
            {/* Background Image with Parallax */}
            <motion.div
                style={{
                    position: 'absolute',
                    inset: '-20%',
                    y: bgY,
                }}
            >
                <img
                    src="/car6.webp"
                    alt="Ayrton Senna tribute"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center',
                    }}
                />
            </motion.div>

            {/* Dark overlay */}
            <motion.div
                style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: overlayOpacity,
                    background: 'linear-gradient(180deg, rgba(7,7,13,0.95) 0%, rgba(7,7,13,0.5) 40%, rgba(7,7,13,0.5) 60%, rgba(7,7,13,0.95) 100%)',
                }}
            />

            {/* Content */}
            <motion.div
                style={{
                    position: 'relative',
                    zIndex: 10,
                    y: textY,
                    width: '100%',
                }}
            >
                <div className="section-container" style={{ textAlign: 'center', padding: '80px 20px' }}>
                    <ScrollReveal>
                        <ScrollRevealItem>
                            <span style={{
                                fontSize: 12,
                                fontWeight: 600,
                                letterSpacing: '0.2em',
                                textTransform: 'uppercase',
                                color: 'var(--accent)',
                                marginBottom: 20,
                                display: 'block',
                            }}>
                                LEGENDS OF THE SPORT
                            </span>
                        </ScrollRevealItem>

                        <ScrollRevealItem>
                            <h2 style={{
                                fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                                fontWeight: 900,
                                letterSpacing: '-0.03em',
                                lineHeight: 1.05,
                                marginBottom: 24,
                            }}>
                                <span className="text-gradient">
                                    "Racing, competing,<br />
                                    it{'\''}s in my blood."
                                </span>
                            </h2>
                        </ScrollRevealItem>

                        <ScrollRevealItem>
                            <p style={{
                                fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                                color: 'var(--text-secondary)',
                                maxWidth: 600,
                                margin: '0 auto 8px',
                                fontWeight: 300,
                                lineHeight: 1.7,
                            }}>
                                — Ayrton Senna
                            </p>
                        </ScrollRevealItem>

                        <ScrollRevealItem>
                            <p style={{
                                fontSize: 14,
                                color: 'var(--text-muted)',
                                maxWidth: 550,
                                margin: '0 auto',
                                lineHeight: 1.7,
                            }}>
                                Three-time Formula One World Champion (1988, 1990, 1991).
                                Widely regarded as one of the greatest F1 drivers of all time.
                                His legacy continues to inspire generations of racers worldwide.
                            </p>
                        </ScrollRevealItem>

                        <ScrollRevealItem>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'center',
                                gap: 40,
                                marginTop: 48,
                                flexWrap: 'wrap',
                            }}>
                                {[
                                    { label: 'Championships', value: '3' },
                                    { label: 'Race Wins', value: '41' },
                                    { label: 'Pole Positions', value: '65' },
                                    { label: 'Podiums', value: '80' },
                                ].map((stat, i) => (
                                    <div key={i} style={{ textAlign: 'center' }}>
                                        <div style={{
                                            fontSize: 'clamp(2rem, 4vw, 3rem)',
                                            fontWeight: 800,
                                            fontFamily: 'var(--font-heading)',
                                            color: 'var(--text)',
                                            lineHeight: 1,
                                        }}>
                                            {stat.value}
                                        </div>
                                        <div style={{
                                            fontSize: 11,
                                            fontWeight: 600,
                                            letterSpacing: '0.1em',
                                            color: 'var(--text-muted)',
                                            marginTop: 6,
                                            textTransform: 'uppercase',
                                        }}>
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </ScrollRevealItem>
                    </ScrollReveal>
                </div>
            </motion.div>
        </section>
    );
}
