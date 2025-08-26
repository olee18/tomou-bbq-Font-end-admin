import {
    Button,
    Card,
    CardBody,
    CardFooter,
    CardHeader,
    HStack,
    Icon,
    Menu,
    MenuButton,
    MenuItem,
    MenuList,
    Text
} from "@chakra-ui/react";
import {ToolLipL} from "@components/toolip";
import {
    BgButtonMainColor,
    BgButtonMainHoverColor,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index";
import {MenuAction, MenuSectionProps} from "@models/funtion.ts";
import {BgBackMainColor, IconProfileSize, TextNavigationSize} from "@utils/constant/navigation";

const MenuSection = ({h, label, icon, menu}: MenuSectionProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <Menu>
            <ToolLipL text={label}>
                <MenuButton bg={BgButtonMainColor()}
                            p={0}
                            px={5}
                            color={TextButtonMainColor()}
                            w={'auto'}
                            _hover={{
                                bg: BgButtonMainHoverColor(),
                                color: TextButtonMainHoverColor(),
                            }}
                            h={h}
                            _expanded={{
                                bg: BgButtonMainHoverColor(),
                                color: TextButtonMainHoverColor(),
                            }}
                            rounded={rounded.button}
                            as={Button}
                            aria-label='Options'>
                    <HStack spacing={2} px={3}>
                        <Icon as={icon}/>
                    </HStack>
                </MenuButton>
            </ToolLipL>

            <MenuList p={0}>
                <Card bg={BgBackMainColor()}
                      p={0}>
                    <CardHeader py={1}>
                        <Text textAlign={'center'}>{label}</Text>
                    </CardHeader>
                    <CardBody px={0} py={2}>
                        {menu.map((item: MenuAction, key: number) => (
                            item.permission && (
                                <MenuItem
                                    icon={<item.icon/>}
                                    key={key}
                                    onClick={item.onClick}
                                    rounded={"none"}
                                    fontSize={IconProfileSize()}
                                    bg={'none'}
                                    _hover={{
                                        bg: BgButtonMainHoverColor(),
                                        color: TextButtonMainHoverColor(),
                                    }}>
                                    <Text fontSize={TextNavigationSize()}>
                                        {item.title}
                                    </Text>
                                </MenuItem>
                            )
                        ))}
                    </CardBody>
                    <CardFooter py={2}>

                    </CardFooter>
                </Card>
            </MenuList>
        </Menu>
    )
}
export default MenuSection