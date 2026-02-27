import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { label: 'Live Race', href: '#hero' },
    { label: 'Stats', href: '#stats' },
    { label: 'Drivers', href: '#drivers' },
    { label: 'Track', href: '#track' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Legends', href: '#legends' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', handler);
        return () => window.removeEventListener('scroll', handler);
    }, []);

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                padding: '0 clamp(1rem, 4vw, 3rem)',
            }}
        >
            <nav
                className="glass-strong"
                style={{
                    maxWidth: 1400,
                    margin: '12px auto 0',
                    padding: '14px 28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderRadius: 'var(--radius)',
                    transition: 'var(--transition)',
                    ...(scrolled ? { background: 'rgba(7, 7, 13, 0.9)' } : {}),
                }}
            >
                {/* Logo */}
                <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }} data-hover>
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
                        color: 'var(--text)',
                        letterSpacing: '-0.02em',
                    }}>
                        Racing
                    </span>
                </a>

                {/* Desktop Nav */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                }}
                    className="nav-links-desktop"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            data-hover
                            style={{
                                padding: '8px 16px',
                                borderRadius: 'var(--radius-xs)',
                                fontSize: 13,
                                fontWeight: 500,
                                color: 'var(--text-secondary)',
                                textDecoration: 'none',
                                transition: 'var(--transition)',
                                letterSpacing: '0.02em',
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.color = 'var(--text)';
                                e.target.style.background = 'rgba(255,255,255,0.06)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.color = 'var(--text-secondary)';
                                e.target.style.background = 'transparent';
                            }}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Live Indicator + Hamburger */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '6px 14px',
                            borderRadius: 20,
                            background: 'rgba(225, 6, 0, 0.12)',
                            border: '1px solid rgba(225, 6, 0, 0.2)',
                        }}
                    >
                        <div className="live-dot" />
                        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-light)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                            Live
                        </span>
                    </div>

                    {/* Hamburger (mobile) */}
                    <button
                        className="nav-hamburger"
                        onClick={() => setMenuOpen(!menuOpen)}
                        data-hover
                        style={{
                            display: 'none',
                            flexDirection: 'column',
                            gap: 5,
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: 4,
                        }}
                    >
                        <span style={{
                            width: 22,
                            height: 2,
                            background: 'var(--text)',
                            borderRadius: 2,
                            transition: 'var(--transition)',
                            transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none',
                        }} />
                        <span style={{
                            width: 22,
                            height: 2,
                            background: 'var(--text)',
                            borderRadius: 2,
                            transition: 'var(--transition)',
                            opacity: menuOpen ? 0 : 1,
                        }} />
                        <span style={{
                            width: 22,
                            height: 2,
                            background: 'var(--text)',
                            borderRadius: 2,
                            transition: 'var(--transition)',
                            transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none',
                        }} />
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="glass-strong nav-mobile-menu"
                        style={{
                            display: 'none',
                            maxWidth: 1400,
                            margin: '8px auto 0',
                            padding: 20,
                            borderRadius: 'var(--radius)',
                            flexDirection: 'column',
                            gap: 4,
                        }}
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                style={{
                                    padding: '12px 16px',
                                    borderRadius: 'var(--radius-xs)',
                                    fontSize: 15,
                                    fontWeight: 500,
                                    color: 'var(--text-secondary)',
                                    textDecoration: 'none',
                                    transition: 'var(--transition)',
                                }}
                            >
                                {link.label}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
          .nav-mobile-menu { display: flex !important; }
        }
      `}</style>
        </motion.header>
    );
}
