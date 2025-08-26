import PropTypes from 'prop-types';
import {ReactNode} from 'react';
import {motion} from 'framer-motion';

type MotionProps = {
    children: ReactNode;
};

const FramerMotionShowing = ({children}: MotionProps) => {
    return (
        <motion.div
            variants={{
                hidden: {opacity: 0, scale: 0.9},
                visible: {
                    opacity: 1,
                    scale: 1,
                    transition: {
                        delayChildren: 0.001
                    }
                }
            }}
            initial="hidden"
            animate="visible"
        >
            <motion.span
                variants={{
                    hidden: {y: 5, opacity: 0},
                    visible: {
                        y: 1,
                        opacity: 1
                    }
                }}>
                {children}
            </motion.span>
        </motion.div>
    );
};

FramerMotionShowing.propTypes = {
    children: PropTypes.node,
};

export default FramerMotionShowing;
