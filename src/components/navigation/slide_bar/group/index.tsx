import {
    Accordion,
    AccordionButton,
    AccordionIcon,
    AccordionItem,
    AccordionPanel,
    Box,
    Flex,
    HStack,
    Icon,
    Text,
} from "@chakra-ui/react";
import React, {useEffect, useState} from "react";
import {NavLink} from "react-router-dom";
import {GoDotFill} from "react-icons/go";
import Active_router from "@utils/constant/active_router.ts";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {SidebarProps} from "@models/funtion.ts";
import {IconNavigationSize, TextNavigationColor, TextNavigationSize,} from "@utils/constant/navigation";
import {BgButtonMainColor, TextButtonMainColor, TextButtonMainHoverColor,} from "@utils/constant/button";
import {MenuItemsInterface, MenuListItem} from "@models/menu.ts";
import {SidebarScreenHeight} from "@utils/constant/height.ts";
import MenuItems from "@menu/index.ts";
import FramerMotionClick from "@components/animation/on_click.tsx";
import {TextHeadNavigationColor} from "@utils/navigation";

const GroupMenuSection = ({onClose}: SidebarProps) => {
    // ===============Start DataSet=============== //
    const [menuItems, setMenuItems] = useState<MenuItemsInterface | null>(null);

    // ===============Start Redux =============== //
    const rounded = useSelector((state: RootState) => state.rounded.rounded);
    // ===============Start useEffect=============== //
    useEffect(() => {
        setMenuItems(MenuItems());
    }, []);
    return (
        <Box mt="10" overflowY={"auto"} maxH={SidebarScreenHeight()}>
            {menuItems &&
                menuItems?.items?.map((menu, key: number) =>
                    menu.type === "slide-bar" ? (
                        <Accordion allowToggle key={key}>
                            <Text
                                px={"4"}
                                py={"1"}
                                fontSize={TextNavigationSize()}
                                color={TextHeadNavigationColor()}
                                fontWeight={"bold"}
                            >
                                {menu.title}
                            </Text>
                            {menu.children.map((item: MenuListItem, itemKey: number) =>
                                item.type === "un-collapse" ? (
                                    <Box key={itemKey}>
                                        {item.permission && (
                                            <NavLink to={item.route} onClick={onClose}>
                                                <Box
                                                    rounded={rounded.button}
                                                    py="10px"
                                                    my={"1"}
                                                    mx={"3"}
                                                    fontSize={TextNavigationSize()}
                                                    bg={
                                                        Active_router(item.route)
                                                            ? BgButtonMainColor()
                                                            : "none"
                                                    }
                                                    color={
                                                        Active_router(item.route)
                                                            ? TextButtonMainColor()
                                                            : TextNavigationColor()
                                                    }
                                                    px="15px"
                                                    _hover={{
                                                        // bg: BgButtonMainHoverColor(),
                                                        color: TextButtonMainHoverColor(),
                                                    }}
                                                >
                                                    <FramerMotionClick>
                                                        <HStack>
                                                            <Flex align="center" justifyContent={"center"}>
                                                                <Icon
                                                                    mr="3"
                                                                    fontSize={IconNavigationSize()}
                                                                    as={item.icon}
                                                                />
                                                                <Text>{item.title}</Text>
                                                            </Flex>
                                                        </HStack>
                                                    </FramerMotionClick>
                                                </Box>
                                            </NavLink>
                                        )}
                                    </Box>
                                ) : (
                                    <Box key={itemKey}>
                                        {item.permission && (
                                            <AccordionItem mx={"3"} my={"1"} border={"none"}>
                                                <AccordionButton
                                                    rounded={rounded.button}
                                                    color={TextNavigationColor()}
                                                    _hover={{
                                                        // bg: BgButtonMainHoverColor(),
                                                        color: TextButtonMainHoverColor(),
                                                    }}
                                                >
                                                    <Box as="span" flex="1" textAlign="left">
                                                        <FramerMotionClick>
                                                            <Flex align="center">
                                                                <Icon
                                                                    fontSize={IconNavigationSize()}
                                                                    mr="3"
                                                                    as={item.icon}
                                                                />
                                                                <Text>{item.title}</Text>
                                                            </Flex>
                                                        </FramerMotionClick>
                                                    </Box>
                                                    <AccordionIcon/>
                                                </AccordionButton>
                                                <AccordionPanel pb={"1px"}>
                                                    {item.children.map(
                                                        (collapse, collapseKey: number) => (
                                                            <Box key={collapseKey}>
                                                                {collapse.permission && (
                                                                    <NavLink
                                                                        to={collapse.route}
                                                                        onClick={onClose}
                                                                    >
                                                                        <FramerMotionClick>
                                                                            <Flex
                                                                                align="center"
                                                                                ml={"20px"}
                                                                                p={"5px"}
                                                                                my={"5px"}
                                                                                rounded={rounded.button}
                                                                                bg={
                                                                                    Active_router(collapse.route)
                                                                                        ? BgButtonMainColor()
                                                                                        : "none"
                                                                                }
                                                                                color={
                                                                                    Active_router(collapse.route)
                                                                                        ? TextButtonMainColor()
                                                                                        : TextNavigationColor()
                                                                                }
                                                                                fontSize={TextNavigationSize()}
                                                                                _hover={{
                                                                                    // bg: BgButtonMainHoverColor(),
                                                                                    color: TextButtonMainHoverColor(),
                                                                                }}
                                                                            >
                                                                                <Icon
                                                                                    fontSize={IconNavigationSize()}
                                                                                    mr="1"
                                                                                    as={GoDotFill}
                                                                                />
                                                                                <Text>{collapse.title}</Text>
                                                                            </Flex>
                                                                        </FramerMotionClick>
                                                                    </NavLink>
                                                                )}
                                                            </Box>
                                                        )
                                                    )}
                                                </AccordionPanel>
                                            </AccordionItem>
                                        )}
                                    </Box>
                                )
                            )}
                        </Accordion>
                    ) : (
                        <React.Fragment key={key}/>
                    )
                )}
        </Box>
    );
};

export default GroupMenuSection;
