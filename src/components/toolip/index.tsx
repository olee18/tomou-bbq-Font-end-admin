import PropTypes from 'prop-types';
import {ReactNode} from 'react';
import {Tooltip} from "@chakra-ui/react";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";


type MotionProps = {
    children: ReactNode;
    text: String
};

export const ToolLipT = ({children, text}: MotionProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <Tooltip label={text}
                 placement='top'
                 rounded={rounded.button}
                 hasArrow
                 arrowSize={10}>
            {children}
        </Tooltip>
    );
};

ToolLipT.propTypes = {
    children: PropTypes.node,
};


export const ToolLipB = ({children, text}: MotionProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <Tooltip label={text}
                 placement='bottom'
                 rounded={rounded.button}
                 hasArrow
                 arrowSize={10}>
            {children}
        </Tooltip>
    );
};

ToolLipB.propTypes = {
    children: PropTypes.node,
};

export const ToolLipR = ({children, text}: MotionProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <Tooltip label={text}
                 placement='right'
                 rounded={rounded.button}
                 hasArrow
                 arrowSize={7}>
            {children}
        </Tooltip>
    );
};

ToolLipR.propTypes = {
    children: PropTypes.node,
};

export const ToolLipL = ({children, text}: MotionProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <Tooltip label={text}
                 placement='left'
                 rounded={rounded.button}
                 hasArrow
                 arrowSize={7}>
            {children}
        </Tooltip>
    );
};

ToolLipL.propTypes = {
    children: PropTypes.node,
};

