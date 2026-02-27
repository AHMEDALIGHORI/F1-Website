import ScrollReveal, { ScrollRevealItem } from '../components/ScrollReveal';
import MagneticButton from '../components/MagneticButton';

const footerLinks = [
    {
        title: 'Racing',
        links: ['Schedule', 'Results', 'Standings', 'Teams'],
    },
    {
        title: 'Watch',
        links: ['F1 TV', 'Live Timing', 'Highlights', 'Replays'],
    },
    {
        title: 'More',
        links: ['News', 'Gaming', 'Experience', 'Store'],
    },
];

export default function Footer() {
    return (
        <footer style={{
            position: 'relative',
            padding: '80px 0 40px',
            borderTop: '1px solid rgba(255,255,255,0.05)',
        }}>
            {/* Top gradient line */}
            <div style={{
                position: 'absolute',
                top: -1,
                left: '10%',
                right: '10%',
                height: 1,
                background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
            }} />

            <div className="section-container">
                <ScrollReveal>
                    {/* Top Section */}
                    <ScrollRevealItem>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            flexWrap: 'wrap',
                            gap: 40,
                            marginBottom: 60,
                        }}>
                            {/* Brand */}
                            <div style={{ maxWidth: 300 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                                    <div style={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: 8,
                                        background: 'var(--accent-gradient)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontFamily: 'var(--font-heading)',
                                        fontWeight: 900,
                                        fontSize: 16,
                                        color: '#fff',
                                    }}>
                                        F1
                                    </div>
                                    <span style={{
                                        fontFamily: 'var(--font-heading)',
                                        fontWeight: 700,
                                        fontSize: 18,
                                    }}>
                                        Racing
                                    </span>
                                </div>
                                <p style={{
                                    fontSize: 13,
                                    color: 'var(--text-muted)',
                                    lineHeight: 1.7,
                                }}>
                                    The ultimate Formula 1 experience. Live race data, driver profiles, and immersive visuals from the world of motorsport.
                                </p>
                            </div>

                            {/* Links */}
                            <div style={{
                                display: 'flex',
                                gap: 60,
                                flexWrap: 'wrap',
                            }}>
                                {footerLinks.map((group) => (
                                    <div key={group.title}>
                                        <h4 style={{
                                            fontSize: 12,
                                            fontWeight: 600,
                                            letterSpacing: '0.1em',
                                            color: 'var(--text-secondary)',
                                            marginBottom: 16,
                                            textTransform: 'uppercase',
                                        }}>
                                            {group.title}
                                        </h4>
                                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                                            {group.links.map((link) => (
                                                <li key={link}>
                                                    <a
                                                        href="#"
                                                        data-hover
                                                        style={{
                                                            fontSize: 14,
                                                            color: 'var(--text-muted)',
                                                            textDecoration: 'none',
                                                            transition: 'var(--transition)',
                                                        }}
                                                        onMouseEnter={(e) => e.target.style.color = 'var(--text)'}
                                                        onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                                                    >
                                                        {link}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            {/* Newsletter */}
                            <div style={{ minWidth: 260 }}>
                                <h4 style={{
                                    fontSize: 12,
                                    fontWeight: 600,
                                    letterSpacing: '0.1em',
                                    color: 'var(--text-secondary)',
                                    marginBottom: 16,
                                    textTransform: 'uppercase',
                                }}>
                                    Stay Updated
                                </h4>
                                <div style={{
                                    display: 'flex',
                                    gap: 8,
                                }}>
                                    <input
                                        type="email"
                                        placeholder="your@email.com"
                                        className="glass"
                                        style={{
                                            flex: 1,
                                            padding: '10px 16px',
                                            borderRadius: 'var(--radius-xs)',
                                            fontSize: 13,
                                            color: 'var(--text)',
                                            outline: 'none',
                                            fontFamily: 'var(--font-body)',
                                        }}
                                    />
                                    <MagneticButton style={{ padding: '10px 20px', fontSize: 13 }}>
                                        Subscribe
                                    </MagneticButton>
                                </div>
                            </div>
                        </div>
                    </ScrollRevealItem>

                    {/* Bottom bar */}
                    <ScrollRevealItem>
                        <div style={{
                            paddingTop: 24,
                            borderTop: '1px solid rgba(255,255,255,0.05)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: 16,
                        }}>
                            <p style={{
                                fontSize: 12,
                                color: 'var(--text-muted)',
                            }}>
                                © 2026 F1 Racing. All rights reserved.
                            </p>
                            <div style={{ display: 'flex', gap: 20 }}>
                                {['Twitter', 'Instagram', 'YouTube'].map((social) => (
                                    <a
                                        key={social}
                                        href="#"
                                        data-hover
                                        style={{
                                            fontSize: 12,
                                            color: 'var(--text-muted)',
                                            textDecoration: 'none',
                                            transition: 'var(--transition)',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = 'var(--accent)'}
                                        onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                                    >
                                        {social}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </ScrollRevealItem>
                </ScrollReveal>
            </div>
        </footer>
    );
}
