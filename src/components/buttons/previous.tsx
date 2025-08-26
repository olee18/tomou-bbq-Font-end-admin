import {IconButton} from "@chakra-ui/react";
import {
    BgButtonMainColor,
    BgButtonMainHoverColor,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";
import {MdOutlineNavigateBefore} from "react-icons/md";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index";
import {paginateButtonProp} from "@models/funtion.ts";
import {ToolLipT} from "src/components/toolip";
import FramerMotionClick from "@components/animation/on_click.tsx";

const PreviousButton = ({onClick, disable, loading}: paginateButtonProp) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (

        <FramerMotionClick>
            <ToolLipT text={"Previous Page"}>
                <IconButton onClick={onClick}
                            isLoading={loading}
                            isDisabled={disable}
                            bg={BgButtonMainColor()}
                            color={TextButtonMainColor()}
                            roundedRight={'none'}
                            roundedLeft={rounded.button}
                            h={'25px'}
                            aria-label='Done'
                            _hover={{
                                bg: BgButtonMainHoverColor(),
                                color: TextButtonMainHoverColor()
                            }}
                            icon={<MdOutlineNavigateBefore/>}
                />
            </ToolLipT>
        </FramerMotionClick>
    )
}
export default PreviousButton