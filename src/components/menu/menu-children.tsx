import {Icon, IconButton, Menu, MenuButton, MenuList} from "@chakra-ui/react";
import {ToolLipL} from "@components/toolip";
import {
    BgButtonMainColor,
    BgButtonMainHoverColor,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";
import {TextBodyColor} from "@utils/constant/body";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index";
import {MenuSectionChildrenProps} from "@models/funtion.ts";
import {BgBackMainColor} from "@utils/constant/navigation";

const MenuSectionChildren = ({h, tooltip, icon, children}: MenuSectionChildrenProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)

    return (
        <Menu>
            <ToolLipL text={tooltip}>
                <MenuButton bg={BgButtonMainColor()}
                            color={TextButtonMainColor()}
                            _hover={{
                                bg: BgButtonMainHoverColor(),
                                color: TextButtonMainHoverColor(),
                            }}
                            _expanded={{
                                bg: BgButtonMainHoverColor(),
                                color: TextButtonMainHoverColor(),
                            }}
                            h={h}
                            rounded={rounded.button}
                            as={IconButton}
                            aria-label='Options'
                            icon={<Icon as={icon}/>}
                            variant='outline'
                />
            </ToolLipL>
            <MenuList p={2}
                      bg={BgBackMainColor()}
                      border={'sm'}
                      borderColor={BgBackMainColor()}
                      boxShadow={'lg'}
                      color={TextBodyColor()}
                      rounded={rounded.card}>
                {children}
            </MenuList>
        </Menu>
    )
}
export default MenuSectionChildren