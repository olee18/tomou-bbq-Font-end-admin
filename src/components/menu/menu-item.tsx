import {Icon, MenuItem, Text} from "@chakra-ui/react";
import {BgButtonMainHoverColor, TextButtonMainHoverColor} from "@utils/constant/button";
import {TextBodyColor} from "@utils/constant/body";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index";
import {MenuSectionItemProps} from "@models/funtion.ts";
import {IconNavigationSize, TextNavigationSize} from "@utils/constant/navigation";

const MenuSectionItem = ({text, icon, onClick}: MenuSectionItemProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)

    return (
        <MenuItem bg={'none'}
                  color={TextBodyColor()}
                  rounded={rounded.card}
                  _hover={{
                      bg: BgButtonMainHoverColor(),
                      color: TextButtonMainHoverColor(),
                  }}
                  onClick={onClick}
                  fontSize={IconNavigationSize()}
                  icon={<Icon as={icon}/>}>
            <Text fontSize={TextNavigationSize()}>
                {text}
            </Text>
        </MenuItem>
    )
}
export default MenuSectionItem