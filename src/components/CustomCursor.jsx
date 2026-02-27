import { useEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const cursorX = useSpring(0, { stiffness: 300, damping: 28 });
    const cursorY = useSpring(0, { stiffness: 300, damping: 28 });
    const trailX = useSpring(0, { stiffness: 150, damping: 25 });
    const trailY = useSpring(0, { stiffness: 150, damping: 25 });

    useEffect(() => {
        const move = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            trailX.set(e.clientX);
            trailY.set(e.clientY);
            if (!isVisible) setIsVisible(true);
        };

        const handleOver = (e) => {
            const target = e.target;
            if (target.closest('a, button, [data-hover]')) {
                setIsHovering(true);
            }
        };

        const handleOut = (e) => {
            const target = e.target;
            if (target.closest('a, button, [data-hover]')) {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', move);
        window.addEventListener('mouseover', handleOver);
        window.addEventListener('mouseout', handleOut);
        return () => {
            window.removeEventListener('mousemove', move);
            window.removeEventListener('mouseover', handleOver);
            window.removeEventListener('mouseout', handleOut);
        };
    }, [isVisible, cursorX, cursorY, trailX, trailY]);

    // Hide on touch devices
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
        return null;
    }

    return (
        <>
            {/* Main cursor dot */}
            <motion.div
                style={{
                    x: cursorX,
                    y: cursorY,
                    position: 'fixed',
                    top: -6,
                    left: -6,
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    pointerEvents: 'none',
                    zIndex: 99999,
                    mixBlendMode: 'difference',
                    opacity: isVisible ? 1 : 0,
                    scale: isHovering ? 0.5 : 1,
                }}
            />
            {/* Trail ring */}
            <motion.div
                style={{
                    x: trailX,
                    y: trailY,
                    position: 'fixed',
                    top: -24,
                    left: -24,
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    border: '1.5px solid rgba(225, 6, 0, 0.4)',
                    pointerEvents: 'none',
                    zIndex: 99998,
                    opacity: isVisible ? 1 : 0,
                    scale: isHovering ? 1.5 : 1,
                }}
            />
        </>
    );
}
