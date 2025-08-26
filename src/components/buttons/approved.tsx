import {onClickApproveProps} from "@models/funtion.ts";
import {IconButton} from "@chakra-ui/react";
import {BgButtonGreenColor, BgButtonGreenHoverColor, TextButtonRedHoverColor} from "@utils/constant/button";
import FramerMotionClick from "@components/animation/on_click.tsx";
import {useSelector} from "react-redux";
import {RootState} from "../../stores";
import {BorderSize} from "@utils/constant/border";
import {IconBodySize} from "@utils/constant/body";
import {FaCheckDouble} from "react-icons/fa";
import {ToolLipL} from "@components/toolip";

const ApproveButton = ({onClick, text, isDisable}: onClickApproveProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <FramerMotionClick>
            <ToolLipL text={text}>
                <IconButton color={BgButtonGreenColor()}
                            variant='outline'
                            isDisabled={isDisable}
                            border={BorderSize()}
                            borderColor={BgButtonGreenColor()}
                            _hover={{
                                bg: BgButtonGreenHoverColor(),
                                color: TextButtonRedHoverColor()
                            }}
                            aria-label='Call Sage'
                            fontSize={IconBodySize()}
                            bg={"none"}
                            h={6}
                            rounded={rounded.button}
                            onClick={onClick}
                            icon={<FaCheckDouble/>}
                />
            </ToolLipL>
        </FramerMotionClick>
    )
}
export default ApproveButton