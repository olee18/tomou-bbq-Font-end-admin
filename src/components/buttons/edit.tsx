import {onClickProps} from "@models/funtion.ts";
import {ToolLipT} from "src/components/toolip";
import {IconButton} from "@chakra-ui/react";
import {BgButtonMain2Color, BgButtonMain2HoverColor, TextButtonMainHoverColor} from "@utils/constant/button";
import FramerMotionClick from "@components/animation/on_click.tsx";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index";
import {BorderSize} from "@utils/constant/border";
import {IconBodySize} from "@utils/constant/body";
import {BiSolidEditAlt} from "react-icons/bi";

const UpdateButton = ({onClick}: onClickProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <FramerMotionClick>
            <ToolLipT text={"Update"}>
                <IconButton color={BgButtonMain2Color()}
                            variant='outline'
                            border={BorderSize()}
                            borderColor={BgButtonMain2Color()}
                            _hover={{
                                bg: BgButtonMain2HoverColor(),
                                color: TextButtonMainHoverColor()
                            }}
                            aria-label='Call Sage'
                            fontSize={IconBodySize()}
                            bg={"none"}
                            h={6}
                            rounded={rounded.button}
                            onClick={onClick}
                            icon={<BiSolidEditAlt/>}
                />
            </ToolLipT>
        </FramerMotionClick>
    )
}
export default UpdateButton