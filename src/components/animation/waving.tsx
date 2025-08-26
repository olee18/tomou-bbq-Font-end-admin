import { motion } from 'framer-motion';

const WavingHand = () => {
    return (
        <motion.span
            animate={{ rotate: [0, 20, -20, 20, -20, 0] }}
            transition={{
                duration: 1,
                loop: Infinity,
                ease: "easeInOut",
                repeatType: "loop"
            }}
            style={{ display: 'inline-block' }}
        >
            👋
        </motion.span>
    );
};

export default WavingHand;
