import {motion} from 'framer-motion';
import {chakra} from '@chakra-ui/react';
import PropTypes from 'prop-types';
import {ReactNode} from 'react';

const rowVariants = {
    hidden: {opacity: 0, y: 20},
    visible: {opacity: 1, y: 0}
};

const MotionTr = chakra(motion.tr);

type MotionProps = {
    children: ReactNode;
    borderBottom?: string;
    borderTop?: string;
    borderColor?: string;
};

const FramerTableTr = ({children, borderBottom, borderTop, borderColor}: MotionProps) => {
    return (
        <MotionTr
            variants={rowVariants}
            borderBottom={borderBottom}
            borderTop={borderTop}
            borderColor={borderColor}
        >
            {children}
        </MotionTr>
    );
};

FramerTableTr.propTypes = {
    children: PropTypes.node.isRequired,
};

export default FramerTableTr;
