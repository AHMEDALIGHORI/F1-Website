import { motion } from 'framer-motion';

const container = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1,
        },
    },
};

const item = {
    hidden: { opacity: 0, y: 40, filter: 'blur(4px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.7,
            ease: [0.25, 0.46, 0.45, 0.94],
        },
    },
};

export default function ScrollReveal({
    children,
    className = '',
    stagger = true,
    direction = 'up',
    delay = 0,
    ...props
}) {
    const directionMap = {
        up: { y: 40 },
        down: { y: -40 },
        left: { x: 40 },
        right: { x: -40 },
    };

    const customItem = {
        hidden: {
            opacity: 0,
            ...directionMap[direction],
            filter: 'blur(4px)',
        },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                duration: 0.7,
                delay,
                ease: [0.25, 0.46, 0.45, 0.94],
            },
        },
    };

    if (stagger) {
        return (
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className={className}
                {...props}
            >
                {children}
            </motion.div>
        );
    }

    return (
        <motion.div
            variants={customItem}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
}

export function ScrollRevealItem({ children, className = '', ...props }) {
    return (
        <motion.div variants={item} className={className} {...props}>
            {children}
        </motion.div>
    );
}
