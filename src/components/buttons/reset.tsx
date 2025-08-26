import {onClickProps} from "@models/funtion.ts";
import {ToolLipT} from "src/components/toolip";
import {IconButton} from "@chakra-ui/react";
import {BgButtonRedColor, BgButtonRedHoverColor, TextButtonRedHoverColor} from "@utils/constant/button";
import FramerMotionClick from "@components/animation/on_click.tsx";
import {useSelector} from "react-redux";
import {RootState} from "../../stores";
import {BorderSize} from "@utils/constant/border";
import {IconBodySize} from "@utils/constant/body";
import {MdOutlineLockReset} from "react-icons/md";

const ResetButton = ({onClick}: onClickProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <FramerMotionClick>
            <ToolLipT text={"Reset Password"}>
                <IconButton color={BgButtonRedColor()}
                            variant='outline'
                            border={BorderSize()}
                            borderColor={BgButtonRedColor()}
                            _hover={{
                                bg: BgButtonRedHoverColor(),
                                color: TextButtonRedHoverColor()
                            }}
                            aria-label='Call Sage'
                            fontSize={IconBodySize()}
                            bg={"none"}
                            h={6}
                            rounded={rounded.button}
                            onClick={onClick}
                            icon={<MdOutlineLockReset/>}
                />
            </ToolLipT>
        </FramerMotionClick>
    )
}
export default ResetButton