import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassCard from '../components/GlassCard';
import ScrollReveal, { ScrollRevealItem } from '../components/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
    {
        image: '/car3.webp',
        title: 'Multi-Angle Showcase',
        subtitle: 'Top View — Audi F1 Concept Car with driver cards and live timing data',
    },
    {
        image: '/car4.webp',
        title: 'Race Weekend Dashboard',
        subtitle: 'Position timeline, max speed stats, and car gallery from São Paulo GP',
    },
    {
        image: '/car5.webp',
        title: 'Mobile Race Experience',
        subtitle: 'F1 Champions app with race results, track map, and driver profiles',
    },
];

export default function CarGallery() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray('.gallery-item').forEach((item, i) => {
                gsap.from(item, {
                    y: 100 + i * 30,
                    opacity: 0,
                    scale: 0.92,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 85%',
                        end: 'top 50%',
                        scrub: 0.5,
                    },
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="gallery"
            style={{ padding: '100px 0', position: 'relative' }}
        >
            {/* Aurora background */}
            <div
                className="animate-aurora"
                style={{
                    position: 'absolute',
                    top: '30%',
                    right: '-20%',
                    width: 700,
                    height: 500,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(225,6,0,0.03), rgba(255,140,0,0.02), transparent)',
                    filter: 'blur(120px)',
                    pointerEvents: 'none',
                }}
            />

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
                                VISUAL GALLERY
                            </span>
                            <h2 style={{
                                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                                fontWeight: 800,
                                letterSpacing: '-0.03em',
                            }}>
                                <span className="text-gradient">Car & Race Gallery</span>
                            </h2>
                        </div>
                    </ScrollRevealItem>
                </ScrollReveal>

                {/* Gallery Grid */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 24,
                }}>
                    {galleryItems.map((item, i) => (
                        <div
                            key={i}
                            className="gallery-item"
                        >
                            <GlassCard
                                glow
                                style={{
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                }}
                            >
                                {/* Image */}
                                <div style={{
                                    position: 'relative',
                                    overflow: 'hidden',
                                }}>
                                    <motion.img
                                        src={item.image}
                                        alt={item.title}
                                        whileHover={{ scale: 1.03 }}
                                        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                                        style={{
                                            width: '100%',
                                            height: 'auto',
                                            maxHeight: 500,
                                            objectFit: 'cover',
                                            display: 'block',
                                        }}
                                    />
                                    {/* Overlay gradient */}
                                    <div style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        right: 0,
                                        height: '60%',
                                        background: 'linear-gradient(to top, rgba(7,7,13,0.9), transparent)',
                                        pointerEvents: 'none',
                                    }} />
                                    {/* Text overlay */}
                                    <div style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        right: 0,
                                        padding: '24px 30px',
                                    }}>
                                        <h3 style={{
                                            fontSize: 22,
                                            fontWeight: 700,
                                            fontFamily: 'var(--font-heading)',
                                            marginBottom: 6,
                                        }}>
                                            {item.title}
                                        </h3>
                                        <p style={{
                                            fontSize: 14,
                                            color: 'var(--text-secondary)',
                                            lineHeight: 1.5,
                                        }}>
                                            {item.subtitle}
                                        </p>
                                    </div>
                                </div>
                            </GlassCard>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
