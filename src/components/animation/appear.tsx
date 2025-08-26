// initial={{ opacity: 0, scale: 0.5 }}
// animate={{ opacity: 1, scale: 1 }}


import PropTypes from 'prop-types';
import {ReactNode} from 'react';
import {motion} from 'framer-motion';

// ==============================|| ANIMATION FOR CONTENT ||============================== //

type MotionProps = {
    children: ReactNode;
};

const FramerMotionAppear = ({children}: MotionProps) => {

    return (
        <motion.div
            initial={{opacity: 0, scale: 0.9}}
            animate={{opacity: 1, scale: 1}}
            transition={{
                duration: 0.01,
                ease: [0, 0.71, 0.2, 1.01],
                scale: {
                    type: "spring",
                    damping: 14,
                    stiffness: 100,
                    restDelta: 0.001
                }
            }}
        >
            {children}
        </motion.div>
    );
};

FramerMotionAppear.propTypes = {
    children: PropTypes.node,
};

export default FramerMotionAppear;
