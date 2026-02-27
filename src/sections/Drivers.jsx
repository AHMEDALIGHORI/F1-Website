import GlassCard from '../components/GlassCard';
import ScrollReveal, { ScrollRevealItem } from '../components/ScrollReveal';
import { motion } from 'framer-motion';

const drivers = [
    {
        name: 'Charles Leclerc',
        team: 'Scuderia Ferrari',
        flag: '🇲🇨',
        number: 16,
        lapTime: '1:12.617',
        delta: '+0.142',
        deltaUp: true,
        points: 12,
        position: 'P2',
        teamColor: '#e10600',
        sprint: { pos: 'P2', pts: '+3 PTC' },
        race: { pos: 'P2', pts: '+6 PTC' },
    },
    {
        name: 'Lewis Hamilton',
        team: 'Scuderia Ferrari',
        flag: '🇬🇧',
        number: 44,
        lapTime: '1:14.583',
        delta: '+1.966',
        deltaUp: false,
        points: 8,
        position: 'P4',
        teamColor: '#e10600',
        sprint: { pos: 'P4', pts: '+2 PTC' },
        race: { pos: 'P3', pts: '+6 PTC' },
    },
    {
        name: 'Gabriel Bortoleto',
        team: 'Audi F1 Team',
        flag: '🇧🇷',
        number: 5,
        lapTime: '1:11.310',
        delta: '-0.142',
        deltaUp: true,
        points: 11,
        position: 'P1',
        teamColor: '#ff2d2d',
        sprint: { pos: 'P6', pts: '+3 PTC' },
        race: { pos: 'P6', pts: '+8 PTC' },
    },
    {
        name: 'Esteban Ocon',
        team: 'Haas F1 Team',
        flag: '🇫🇷',
        number: 31,
        lapTime: '1:12.171',
        delta: '+0.861',
        deltaUp: false,
        points: 11,
        position: 'P3',
        teamColor: '#b6babd',
        sprint: { pos: 'P6', pts: '+3 PTC' },
        race: { pos: 'P6', pts: '+8 PTC' },
    },
];

export default function Drivers() {
    return (
        <section id="drivers" style={{ padding: '100px 0', position: 'relative' }}>
            {/* Background glow */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '-10%',
                width: 500,
                height: 500,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(225,6,0,0.05), transparent)',
                filter: 'blur(120px)',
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
                                DRIVER STANDINGS
                            </span>
                            <h2 style={{
                                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                                fontWeight: 800,
                                letterSpacing: '-0.03em',
                            }}>
                                <span className="text-gradient">Race Drivers</span>
                            </h2>
                        </div>
                    </ScrollRevealItem>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: 20,
                    }}>
                        {drivers.map((driver, i) => (
                            <ScrollRevealItem key={i}>
                                <GlassCard
                                    glow
                                    style={{
                                        overflow: 'hidden',
                                        cursor: 'pointer',
                                    }}
                                >
                                    {/* Team color top bar */}
                                    <div style={{
                                        height: 3,
                                        background: driver.teamColor,
                                    }} />

                                    {/* Card content */}
                                    <div style={{ padding: '24px' }}>
                                        {/* Header */}
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            marginBottom: 20,
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                                <span style={{ fontSize: 20 }}>{driver.flag}</span>
                                                <div>
                                                    <h3 style={{
                                                        fontSize: 18,
                                                        fontWeight: 700,
                                                        fontFamily: 'var(--font-heading)',
                                                        lineHeight: 1.2,
                                                    }}>
                                                        {driver.name}
                                                    </h3>
                                                    <p style={{
                                                        fontSize: 12,
                                                        color: 'var(--text-muted)',
                                                        marginTop: 2,
                                                    }}>
                                                        {driver.team}
                                                    </p>
                                                </div>
                                            </div>
                                            <div style={{
                                                fontSize: 28,
                                                fontWeight: 900,
                                                fontFamily: 'var(--font-heading)',
                                                color: 'rgba(255,255,255,0.06)',
                                                lineHeight: 1,
                                            }}>
                                                #{driver.number}
                                            </div>
                                        </div>

                                        {/* Lap Time */}
                                        <div style={{
                                            padding: '16px',
                                            borderRadius: 'var(--radius-sm)',
                                            background: 'rgba(255,255,255,0.03)',
                                            marginBottom: 16,
                                        }}>
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                marginBottom: 8,
                                            }}>
                                                <span style={{
                                                    fontSize: 10,
                                                    fontWeight: 600,
                                                    letterSpacing: '0.1em',
                                                    color: 'var(--text-muted)',
                                                    textTransform: 'uppercase',
                                                }}>
                                                    CURRENT LAP TIME
                                                </span>
                                                <span style={{
                                                    fontSize: 12,
                                                    fontWeight: 600,
                                                    color: driver.deltaUp ? 'var(--green)' : 'var(--accent)',
                                                }}>
                                                    {driver.deltaUp ? '▲' : '▼'}
                                                </span>
                                            </div>
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'baseline',
                                                justifyContent: 'space-between',
                                            }}>
                                                <span style={{
                                                    fontSize: 32,
                                                    fontFamily: 'var(--font-mono)',
                                                    fontWeight: 700,
                                                    letterSpacing: '-0.02em',
                                                }}>
                                                    {driver.lapTime}
                                                </span>
                                                <span style={{
                                                    fontSize: 13,
                                                    fontWeight: 600,
                                                    color: driver.deltaUp ? 'var(--green)' : 'var(--accent)',
                                                }}>
                                                    {driver.delta}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Race Weekend Stats */}
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                        }}>
                                            <div>
                                                <span style={{
                                                    fontSize: 10,
                                                    fontWeight: 600,
                                                    letterSpacing: '0.1em',
                                                    color: 'var(--text-muted)',
                                                    display: 'block',
                                                    marginBottom: 4,
                                                }}>
                                                    RACE WEEKEND POINTS
                                                </span>
                                                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                                                    <span style={{
                                                        fontSize: 26,
                                                        fontWeight: 800,
                                                        fontFamily: 'var(--font-heading)',
                                                    }}>
                                                        {driver.points}
                                                    </span>
                                                    <span style={{
                                                        fontSize: 14,
                                                        fontWeight: 500,
                                                        color: 'var(--text-secondary)',
                                                    }}>
                                                        PTS
                                                    </span>
                                                </div>
                                            </div>
                                            <div style={{
                                                padding: '6px 14px',
                                                borderRadius: 8,
                                                background: `${driver.teamColor}18`,
                                                border: `1px solid ${driver.teamColor}30`,
                                            }}>
                                                <span style={{
                                                    fontSize: 16,
                                                    fontWeight: 800,
                                                    fontFamily: 'var(--font-heading)',
                                                    color: driver.teamColor,
                                                }}>
                                                    {driver.position}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Sprint/Race breakdown */}
                                        <div style={{
                                            marginTop: 14,
                                            paddingTop: 14,
                                            borderTop: '1px solid rgba(255,255,255,0.05)',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: 6,
                                        }}>
                                            {[driver.sprint, driver.race].map((race, j) => (
                                                <div key={j} style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    fontSize: 12,
                                                }}>
                                                    <span style={{
                                                        color: j === 0 ? 'var(--green)' : 'var(--text-muted)',
                                                        fontWeight: 600,
                                                    }}>
                                                        {j === 0 ? 'SPRINT' : 'RACE'}
                                                    </span>
                                                    <div style={{ display: 'flex', gap: 16 }}>
                                                        <span style={{ color: 'var(--text-secondary)' }}>{race.pos}</span>
                                                        <span style={{ color: 'var(--green)', fontWeight: 600 }}>{race.pts}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </GlassCard>
                            </ScrollRevealItem>
                        ))}
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
