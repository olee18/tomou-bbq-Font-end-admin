import {useSelector} from "react-redux";
import {RootState} from "../../stores";
import {
    Box,
    Button,
    Drawer,
    DrawerBody,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerOverlay,
    Stack,
    Text
} from "@chakra-ui/react";
import {BgBodyColor, TextBodyColor, TextBodySize, TextBodyTitleSize} from "@utils/constant/body";
import {
    BgButtonMainColor,
    BgButtonMainHoverColor,
    ButtonActionWidth,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";
import Dividers from "../divider";
import FramerMotionClick from "@components/animation/on_click.tsx";
import React from "react";

interface DrawersProps {
    isLoading: boolean;
    textLoading: string;
    title: string;
    text: string;
    onClick: () => void;
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

const DrawerSection = ({isLoading, textLoading, title, text, onClick, isOpen, onClose, children}: DrawersProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <Drawer
            isOpen={isOpen}
            placement='right'
            onClose={onClose}
            size={{base: 'lg', md: 'md'}}
            closeOnOverlayClick={false}
        >
            <DrawerOverlay/>
            <DrawerContent bg={BgBodyColor()}
                           color={TextBodyColor()}>
                <DrawerHeader bg={BgButtonMainColor()}
                              color={TextButtonMainColor()}
                              fontSize={TextBodyTitleSize()}>
                    <Text fontWeight={'bold'}>
                        {title}
                    </Text>
                </DrawerHeader>
                <Dividers/>
                <DrawerBody bg={BgBodyColor()}
                            color={TextBodyColor()}
                            fontSize={TextBodySize()}>
                    <Stack spacing='24px'>
                        <Box py={'4'}>
                            <Stack spacing={4}>
                                {children}
                            </Stack>
                        </Box>
                    </Stack>
                </DrawerBody>

                <DrawerFooter p={'10px'}
                              fontSize={TextBodyTitleSize()}
                              bg={BgBodyColor()}
                              color={TextBodyColor()}>
                    <Stack direction={'row'}
                           spacing={'40px'}
                           align={'end'}>
                        <FramerMotionClick>
                            <Button onClick={onClose}
                                    isDisabled={isLoading}
                                    bg={'none'}
                                    color={"red"}
                                    _hover={{
                                        bg: 'none',
                                        color: BgButtonMainHoverColor()
                                    }}>
                                <Text>
                                    Close
                                </Text>
                            </Button>
                        </FramerMotionClick>
                        <FramerMotionClick>
                            <Button onClick={onClick}
                                    isLoading={isLoading}
                                    loadingText={textLoading}
                                    w={ButtonActionWidth()}
                                    bg={BgButtonMainColor()}
                                    color={TextButtonMainColor()}
                                    rounded={rounded.button}
                                    _hover={{
                                        bg: BgButtonMainHoverColor(),
                                        color: TextButtonMainHoverColor(),
                                    }}>
                                <Text>
                                    {text}
                                </Text>
                            </Button>
                        </FramerMotionClick>
                    </Stack>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    )
}
export default DrawerSection