import {onClickCustomButtonProps} from "@models/funtion.ts";
import {ToolLipT} from "src/components/toolip";
import {Button, Text} from "@chakra-ui/react";
import {
    BgButtonMainColor,
    BgButtonMainHoverColor,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";
import FramerMotionClick from "@components/animation/on_click.tsx";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index";

const CustomButtonFramer = ({onClick, label, tooltip, labelLoading, isLoading}: onClickCustomButtonProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <FramerMotionClick>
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
                    <Text>
                        {label}
                    </Text>
                </Button>
            </ToolLipT>
        </FramerMotionClick>
    )
}
export default CustomButtonFramer