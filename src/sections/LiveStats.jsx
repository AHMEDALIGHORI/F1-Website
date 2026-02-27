import GlassCard from '../components/GlassCard';
import AnimatedCounter from '../components/AnimatedCounter';
import ScrollReveal, { ScrollRevealItem } from '../components/ScrollReveal';

const stats = [
    {
        label: 'MAX SPEED',
        value: 372.5,
        decimals: 1,
        suffix: '',
        unit: 'km/h',
        note: 'Maximum speed recorded during test session',
        icon: '🏎️',
        color: 'var(--accent)',
        bgColor: 'rgba(225, 6, 0, 0.08)',
    },
    {
        label: 'CURRENT LAP TIME',
        value: null,
        displayValue: '1:11.310',
        note: 'Gabriel Bortoleto',
        icon: '⏱️',
        color: 'var(--green)',
        bgColor: 'rgba(0, 210, 106, 0.08)',
        delta: '▲',
    },
    {
        label: 'RACE WEEKEND POINTS',
        value: 11,
        decimals: 0,
        suffix: '',
        unit: 'PTS',
        note: 'Esteban Ocon — Sprint P6 +3, Race P6 +8',
        icon: '🏆',
        color: 'var(--yellow)',
        bgColor: 'rgba(255, 208, 0, 0.08)',
        delta: '▲',
    },
    {
        label: 'CURRENT LAP',
        value: 12,
        decimals: 0,
        suffix: '',
        unit: '/ 58',
        note: 'São Paulo Grand Prix — Interlagos Circuit',
        icon: '🔄',
        color: 'var(--text)',
        bgColor: 'rgba(255, 255, 255, 0.04)',
    },
];

export default function LiveStats() {
    return (
        <section id="stats" style={{ padding: '120px 0 80px', position: 'relative' }}>
            {/* Background glow */}
            <div style={{
                position: 'absolute',
                top: '20%',
                right: '-10%',
                width: 500,
                height: 500,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(225,6,0,0.06), transparent)',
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
                                FORMULA 1 LIVE DATA
                            </span>
                            <h2 style={{
                                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                                fontWeight: 800,
                                letterSpacing: '-0.03em',
                            }}>
                                <span className="text-gradient">Race Statistics</span>
                            </h2>
                        </div>
                    </ScrollRevealItem>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: 20,
                    }}>
                        {stats.map((stat, i) => (
                            <ScrollRevealItem key={i}>
                                <GlassCard
                                    glow
                                    style={{ padding: '28px 24px', height: '100%' }}
                                >
                                    {/* Header */}
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        marginBottom: 20,
                                    }}>
                                        <span style={{
                                            fontSize: 11,
                                            fontWeight: 600,
                                            letterSpacing: '0.1em',
                                            color: stat.color,
                                            textTransform: 'uppercase',
                                        }}>
                                            {stat.label}
                                        </span>
                                        {stat.delta && (
                                            <span style={{
                                                fontSize: 14,
                                                color: stat.color,
                                            }}>
                                                {stat.delta}
                                            </span>
                                        )}
                                    </div>

                                    {/* Value */}
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'baseline',
                                        gap: 8,
                                        marginBottom: 8,
                                    }}>
                                        {stat.value !== null ? (
                                            <>
                                                <AnimatedCounter
                                                    target={stat.value}
                                                    decimals={stat.decimals}
                                                    className=""
                                                    style={{
                                                        fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                                                        fontFamily: 'var(--font-heading)',
                                                        fontWeight: 800,
                                                        letterSpacing: '-0.03em',
                                                        color: 'var(--text)',
                                                    }}
                                                />
                                                <span style={{
                                                    fontSize: 'clamp(1rem, 2vw, 1.4rem)',
                                                    fontWeight: 400,
                                                    color: 'var(--text-secondary)',
                                                    fontFamily: 'var(--font-heading)',
                                                }}>
                                                    {stat.unit}
                                                </span>
                                            </>
                                        ) : (
                                            <span style={{
                                                fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                                                fontFamily: 'var(--font-mono)',
                                                fontWeight: 700,
                                                letterSpacing: '-0.02em',
                                            }}>
                                                {stat.displayValue}
                                            </span>
                                        )}
                                    </div>

                                    {/* Accent bar */}
                                    <div style={{
                                        width: '100%',
                                        height: 3,
                                        borderRadius: 2,
                                        background: 'rgba(255,255,255,0.05)',
                                        marginBottom: 14,
                                        overflow: 'hidden',
                                    }}>
                                        <div style={{
                                            width: `${(stat.value || 70) / 4}%`,
                                            height: '100%',
                                            borderRadius: 2,
                                            background: stat.color,
                                            transition: 'width 1.5s ease-out',
                                        }} />
                                    </div>

                                    {/* Note */}
                                    <p style={{
                                        fontSize: 13,
                                        color: 'var(--text-muted)',
                                        lineHeight: 1.5,
                                    }}>
                                        {stat.note}
                                    </p>
                                </GlassCard>
                            </ScrollRevealItem>
                        ))}
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
