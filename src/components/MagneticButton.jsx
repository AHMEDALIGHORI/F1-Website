import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function MagneticButton({ children, className = '', ...props }) {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 200, damping: 20 });
    const springY = useSpring(y, { stiffness: 200, damping: 20 });

    const handleMouse = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * 0.3);
        y.set((e.clientY - centerY) * 0.3);
    };

    const handleLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.button
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={handleLeave}
            style={{ x: springX, y: springY }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative px-8 py-3 rounded-full font-semibold text-white cursor-pointer overflow-hidden transition-shadow duration-300 ${className}`}
            data-hover
            {...props}
        >
            <span className="relative z-10">{children}</span>
            {/* Glow effect */}
            <motion.div
                className="absolute inset-0 rounded-full opacity-0"
                style={{
                    background: 'var(--accent-gradient)',
                    filter: 'blur(15px)',
                }}
                whileHover={{ opacity: 0.6 }}
                transition={{ duration: 0.3 }}
            />
            {/* Background */}
            <div
                className="absolute inset-0 rounded-full"
                style={{ background: 'var(--accent-gradient)' }}
            />
        </motion.button>
    );
}
