import {IconButton} from "@chakra-ui/react";
import {
    BgButtonMainColor,
    BgButtonMainHoverColor,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";
import {MdOutlineNavigateNext} from "react-icons/md";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index";
import {paginateButtonProp} from "@models/funtion.ts";
import {ToolLipT} from "src/components/toolip";
import FramerMotionClick from "@components/animation/on_click.tsx";

const NextButton = ({onClick, disable, loading}: paginateButtonProp) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded);
    return (
        <FramerMotionClick>
            <ToolLipT text={"Next Page"}>
                <IconButton
                    isLoading={loading}
                    isDisabled={disable}
                    onClick={onClick}
                    bg={BgButtonMainColor()}
                    color={TextButtonMainColor()}
                    roundedRight={rounded.button}
                    roundedLeft={'none'}
                    h={'25px'}
                    aria-label='Next Page'
                    _hover={{
                        bg: BgButtonMainHoverColor(),
                        color: TextButtonMainHoverColor()
                    }}
                    icon={<MdOutlineNavigateNext/>}
                />
            </ToolLipT>
        </FramerMotionClick>
    );
};

export default NextButton;
