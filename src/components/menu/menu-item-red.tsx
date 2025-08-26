import {Icon, MenuItem, Text} from "@chakra-ui/react";
import {BgButtonMainHoverColor, BgButtonRedColor, TextButtonMainHoverColor} from "@utils/constant/button";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index";
import {MenuSectionItemProps} from "@models/funtion.ts";
import {IconNavigationSize, TextNavigationSize} from "@utils/constant/navigation";

const MenuSectionItemRed = ({text, icon, onClick}: MenuSectionItemProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)

    return (
        <MenuItem bg={'none'}
                  color={BgButtonRedColor()}
                  rounded={rounded.card}
                  _hover={{
                      bg: BgButtonMainHoverColor(),
                      color: TextButtonMainHoverColor(),
                  }}
                  fontSize={IconNavigationSize()}
                  onClick={onClick}
                  icon={<Icon as={icon}/>}>
            <Text fontSize={TextNavigationSize()}>
                {text}
            </Text>
        </MenuItem>
    )
}
export default MenuSectionItemRed