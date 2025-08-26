import {motion} from 'framer-motion';
import PropTypes from 'prop-types';
import {ReactNode} from 'react';

// Variants for the motion animation
const containerVariants = {
    hidden: {opacity: 0, scale: 0},
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            delayChildren: 0.3,
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: {y: 20, opacity: 0},
    visible: {
        y: 0,
        opacity: 1
    }
};

type MotionProps = {
    children: ReactNode;
    delay?: number;
};

const FramerMotionFirstAppear = ({children, delay = 500}: MotionProps) => {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            transition={{
                duration: 0.5,
                ease: [0, 0.71, 0.2, 1.01]
            }}
            style={{overflow: 'hidden'}}
        >
            <motion.div variants={itemVariants} transition={{delay: delay / 1000}}>
                {children}
            </motion.div>
        </motion.div>
    );
};

FramerMotionFirstAppear.propTypes = {
    children: PropTypes.node.isRequired,
    delay: PropTypes.number
};

export default FramerMotionFirstAppear;
