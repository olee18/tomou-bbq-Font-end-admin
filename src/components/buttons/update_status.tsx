import {onClickProps} from "@models/funtion.ts";
import {ToolLipT} from "@components/toolip";
import {IconButton} from "@chakra-ui/react";
import {BgButtonGreenColor, BgButtonGreenHoverColor, TextButtonRedHoverColor} from "@utils/constant/button";
import FramerMotionClick from "@components/animation/on_click.tsx";
import {useSelector} from "react-redux";
import {RootState} from "../../stores";
import {BorderSize} from "@utils/constant/border";
import {IconBodySize} from "@utils/constant/body";
import {GiCheckMark} from "react-icons/gi";

const UpdateStatusButton = ({onClick}: onClickProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <FramerMotionClick>
            <ToolLipT text={"Update"}>
                <IconButton color={BgButtonGreenColor()}
                            variant='outline'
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
                            icon={<GiCheckMark/>}
                />
            </ToolLipT>
        </FramerMotionClick>
    )
}
export default UpdateStatusButton