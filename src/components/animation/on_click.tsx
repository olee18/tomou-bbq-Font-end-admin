import {ReactNode} from 'react';
import {motion} from 'framer-motion';
import {ClickScale, HoverScale} from "../../utils/constant/scale.ts";

// ==============================|| ANIMATION FOR CONTENT ||============================== //

type MotionProps = {
    children: ReactNode;
};

const FramerMotionClick = ({children}: MotionProps) => {

    return (
        <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 1, transition: {delay: HoverScale()}}}
            whileTap={{scale: ClickScale()}}
        >
            {children}
        </motion.div>
    );
};


export default FramerMotionClick;
