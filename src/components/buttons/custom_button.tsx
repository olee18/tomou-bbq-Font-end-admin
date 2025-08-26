import {onClickCustomButtonProps} from "@models/funtion.ts";
import {ToolLipT} from "src/components/toolip";
import {Button, Text} from "@chakra-ui/react";
import {
    BgButtonMainColor,
    BgButtonMainHoverColor,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import FramerMotionClick from "@components/animation/on_click.tsx";

const CustomButton = ({onClick, label, tooltip, labelLoading, isLoading}: onClickCustomButtonProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <ToolLipT text={tooltip}>
            <Button onClick={onClick}
                    isLoading={isLoading}
                    loadingText={labelLoading}
                    bg={BgButtonMainColor()}
                    color={TextButtonMainColor()}
                    rounded={rounded.button}
                    _hover={{
                        bg: BgButtonMainHoverColor(),
                        color: TextButtonMainHoverColor(),
                    }}>
                <FramerMotionClick>
                    <Text>
                        {label}
                    </Text>
                </FramerMotionClick>
            </Button>
        </ToolLipT>
    )
}
export default CustomButton