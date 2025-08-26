import {TextBodyColor, TextBodyTitleSize} from "@utils/constant/body";
import {Box, Button, Card, CardHeader, Flex, Icon, Text} from "@chakra-ui/react";
import MenuSection from "../menu";
import {HiDotsVertical} from "react-icons/hi";
import {CardHeaderProps, MenuAction} from "@models/funtion.ts";
import {BgBackMainColor} from "@utils/constant/navigation";
import {
    BgButtonMainColor, BgButtonMainHoverColor,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";


const CardHeaderSection = ({label, title, menu}: CardHeaderProps) => {
    //===============Start DataSet===============//
    const allPermissionsFalse = menu.every((item: MenuAction) => !item.permission);
    //===============End DataSet===============//
    return (
        <CardHeader p={1} fontSize={TextBodyTitleSize()} color={TextBodyColor()}>
            <Flex justifyContent={'space-between'} align={'center'}>
                <Text fontWeight={'bold'} ml={3} fontSize={TextBodyTitleSize()}>
                    {title}
                </Text>
                {menu.length === 0 || allPermissionsFalse ? (
                    <Box py={5}/>
                ) : menu.length === 1 ? (
                    <Card bg={BgBackMainColor()}
                          p={0}>
                        <Button variant='outline'
                                size={'sm'}
                                onClick={menu[0].onClick}
                                bg={BgButtonMainColor()}
                                color={TextButtonMainColor()}
                                _hover={{
                                    bg: BgButtonMainHoverColor(),
                                    color: TextButtonMainHoverColor()
                                }}>
                            <Icon as={menu[0].icon}/>
                            <Text px={2}>{menu[0].title}</Text>
                        </Button>
                    </Card>
                ) : (
                    <MenuSection h={9} label={label} icon={HiDotsVertical} menu={menu}/>
                )}
            </Flex>
        </CardHeader>
    );
};

export default CardHeaderSection;
