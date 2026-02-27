import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function GlassCard({ children, className = '', tilt = true, glow = false, ...props }) {
    const ref = useRef(null);
    const x = useMotionValue(0.5);
    const y = useMotionValue(0.5);

    const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), { stiffness: 300, damping: 30 });
    const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), { stiffness: 300, damping: 30 });

    const handleMouse = (e) => {
        if (!tilt || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width);
        y.set((e.clientY - rect.top) / rect.height);
    };

    const handleLeave = () => {
        x.set(0.5);
        y.set(0.5);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={handleLeave}
            style={{
                rotateX: tilt ? rotateX : 0,
                rotateY: tilt ? rotateY : 0,
                transformPerspective: 800,
            }}
            className={`glass relative overflow-hidden ${className}`}
            data-hover
            {...props}
        >
            {children}
            {glow && (
                <motion.div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 'inherit',
                        background: `radial-gradient(circle at ${50}% ${50}%, var(--accent-glow), transparent 70%)`,
                        opacity: 0,
                        pointerEvents: 'none',
                    }}
                    whileHover={{ opacity: 0.3 }}
                    transition={{ duration: 0.3 }}
                />
            )}
        </motion.div>
    );
}
