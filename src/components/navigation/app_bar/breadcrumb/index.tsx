import React from "react";
import {Box, Breadcrumb, BreadcrumbItem, BreadcrumbLink, Icon} from "@chakra-ui/react";
import {NavLink} from "react-router-dom";
import MenuItems from "@menu/index.ts";
import {locationPath} from "@utils/constant/path.ts";
import {IconNavigationSize, TextNavigationColor, TextNavigationSize} from "@utils/constant/navigation";
import {MenuItemsInterface} from "@models/menu.ts";

const BreadcrumbSection: React.FC = () => {
    const breadcrumbItems: JSX.Element[] = [];
    const menuItems: MenuItemsInterface = MenuItems([""]);
    menuItems.items.forEach((menu, key) => {
        if ("children" in menu) {
            menu.children.forEach((item, index) => {
                if (item.route === locationPath()) {
                    breadcrumbItems.push(
                        <Breadcrumb key={key}>
                            <BreadcrumbItem isCurrentPage
                                            key={index}
                                            color={TextNavigationColor()}
                                            fontSize={TextNavigationSize()}>
                                <Icon as={item.icon}
                                      fontSize={IconNavigationSize()}
                                      mx={'10px'}/>
                                <BreadcrumbLink>
                                    {item.title}
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                        </Breadcrumb>
                    );
                } else {
                    item.children.forEach((collapse) => {
                        if (collapse.route === locationPath()) {
                            breadcrumbItems.push(
                                <Breadcrumb key={`${key}-${index}`}
                                            color={TextNavigationColor()}
                                            fontSize={TextNavigationSize()}>
                                    <BreadcrumbItem isCurrentPage>
                                        <Icon fontSize={IconNavigationSize()}
                                              as={item.icon}
                                              mx={'10px'}/>
                                        <BreadcrumbLink>
                                            {item.title}
                                        </BreadcrumbLink>
                                    </BreadcrumbItem>
                                    <BreadcrumbItem isCurrentPage>
                                        <BreadcrumbLink>
                                            {collapse.title}
                                        </BreadcrumbLink>
                                    </BreadcrumbItem>
                                </Breadcrumb>
                            );
                        } else {
                            collapse.children.forEach((action) => {
                                if (action.route === locationPath()) {
                                    breadcrumbItems.push(
                                        <Breadcrumb key={`${key}-${index}`}
                                                    color={TextNavigationColor()}
                                                    fontSize={TextNavigationSize()}>
                                            <BreadcrumbItem>
                                                <NavLink to={collapse.route}>
                                                    <Icon fontSize={IconNavigationSize()}
                                                          as={item.icon} mx={'10px'}/>
                                                    <BreadcrumbLink>
                                                        {item.title}
                                                    </BreadcrumbLink>
                                                </NavLink>
                                            </BreadcrumbItem>
                                            <BreadcrumbItem>
                                                <NavLink to={collapse.route}>
                                                    <BreadcrumbLink>
                                                        {collapse.title}
                                                    </BreadcrumbLink>
                                                </NavLink>
                                            </BreadcrumbItem>
                                            <BreadcrumbItem isCurrentPage>
                                                <BreadcrumbLink>
                                                    {action.title}
                                                </BreadcrumbLink>
                                            </BreadcrumbItem>
                                        </Breadcrumb>
                                    );
                                }
                            });
                        }
                    });
                }
            });
        }
    });

    return (
        <Box display={{base: 'none', md: 'flex'}}>
            {breadcrumbItems}
        </Box>
    );
};

export default BreadcrumbSection;
