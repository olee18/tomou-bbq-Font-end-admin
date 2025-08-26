import {motion} from 'framer-motion';
import PropTypes from 'prop-types';
import {ReactNode} from 'react';


const containerVariants = {
    hidden: {opacity: 0},
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.04,
            delayChildren: 0.01,
        }
    }
};
type MotionProps = {
    children: ReactNode;
};

const FramerTable = ({children}: MotionProps) => {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {children}
        </motion.div>
    )
};

FramerTable.propTypes = {
    children: PropTypes.node.isRequired,
};

export default FramerTable;
