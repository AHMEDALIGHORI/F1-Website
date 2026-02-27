import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useSpring, motion } from 'framer-motion';

export default function AnimatedCounter({
    target,
    decimals = 0,
    prefix = '',
    suffix = '',
    duration = 2,
    className = ''
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });
    const motionValue = useMotionValue(0);
    const spring = useSpring(motionValue, {
        duration: duration * 1000,
        bounce: 0,
    });

    useEffect(() => {
        if (isInView) {
            motionValue.set(target);
        }
    }, [isInView, target, motionValue]);

    useEffect(() => {
        const unsubscribe = spring.on('change', (latest) => {
            if (ref.current) {
                ref.current.textContent = prefix + latest.toFixed(decimals) + suffix;
            }
        });
        return unsubscribe;
    }, [spring, decimals, prefix, suffix]);

    return <motion.span ref={ref} className={className}>{prefix}0{suffix}</motion.span>;
}
