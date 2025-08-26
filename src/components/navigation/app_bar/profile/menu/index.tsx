import {Box, Flex, Icon, MenuItem, Stack, Text} from "@chakra-ui/react";
import {NavLink} from "react-router-dom";
import Active_router from "@utils/constant/active_router.ts";
import FramerMotionClick from "@components/animation/on_click.tsx";
import MenuItems from "@menu/index.ts";
import React from "react";
import {IconNavigationSize, TextNavigationSize} from "@utils/constant/navigation";
import {
    BgButtonMainColor,
    BgButtonMainHoverColor,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";
import {TextBodyColor} from "@utils/constant/body";
import {MenuItemsInterface} from "@models/menu.ts";

const MenuListProfile = () => {
    const menuItems: MenuItemsInterface = MenuItems([""]);
    return (
        <Stack>
            {menuItems && menuItems.items.map((menu, key: number) => (
                <React.Fragment key={key}>
                    {menu && menu.type === "profile" && menu.children.map((item, childKey: number) => (
                        <Box key={childKey}>
                            <FramerMotionClick>
                                <NavLink to={item.route}>
                                    <Flex
                                        align="center"
                                        fontSize={TextNavigationSize()}
                                        rounded={"none"}
                                        bg={Active_router(item.route) ? BgButtonMainColor() : "none"}
                                        color={Active_router(item.route) ? TextButtonMainColor() : TextBodyColor()}
                                        _hover={{
                                            bg: BgButtonMainHoverColor(),
                                            color: TextButtonMainHoverColor()
                                        }}
                                    >
                                        <MenuItem bg="none">
                                            <Icon
                                                fontSize={IconNavigationSize()}
                                                mr="3"
                                                as={item.icon}
                                            />
                                            <Text>
                                                {item.title}
                                            </Text>
                                        </MenuItem>
                                    </Flex>
                                </NavLink>
                            </FramerMotionClick>
                        </Box>
                    ))}
                </React.Fragment>
            ))}
        </Stack>
    );
};

export default MenuListProfile;
