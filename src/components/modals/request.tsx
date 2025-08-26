import {RequestModalProps} from "@models/funtion.ts";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index";
import {
    Avatar,
    Box,
    Button,
    HStack,
    Modal,
    ModalBody,
    ModalContent,
    ModalFooter,
    ModalHeader,
    ModalOverlay,
    Stack,
    Text
} from "@chakra-ui/react";
import {TextBodyColor, TextBodySize} from "@utils/constant/body";
import {
    BgButtonMainColor,
    BgButtonRedColor,
    BgButtonRedHoverColor,
    ButtonModalWidth,
    TextButtonRedColor,
    TextButtonRedHoverColor
} from "@utils/constant/button";
import {TiDelete} from "react-icons/ti";
import FramerMotionClick from "@components/animation/on_click.tsx";
import {BgBackMainColor} from "@utils/constant/navigation";

const ModalsRequestSection = ({text, name, isOpen, onClose, onClick, isLoading, textLoading}: RequestModalProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <Modal onClose={onClose}
               isOpen={isOpen}
               closeOnOverlayClick={false}
               isCentered>
            <ModalOverlay/>
            <ModalContent w={{base: '80%', md: '100%'}}
                          rounded={rounded.card}
                          bg={BgBackMainColor()}>
                <ModalHeader color={TextBodyColor()}
                             roundedTop={rounded.card}
                             h={'50px'}>
                    <HStack spacing={'10px'}>
                        <Avatar
                            p={'0'}
                            size={'md'}
                            fontSize={'50px'}
                            bg={'none'}
                            color={BgButtonRedColor()}
                            icon={<TiDelete/>}/>
                        <Text>
                            Reset Password
                        </Text>
                    </HStack>
                </ModalHeader>
                <ModalBody py={'10px'}
                           fontSize={TextBodySize()}
                           color={TextBodyColor()}>
                    <Box ml={{base: '5px', md: '60px'}} fontSize={TextBodySize()}>
                        <HStack spacing={1}>
                            <Text>Are you sure you want to reset password</Text>
                        </HStack>
                        <HStack spacing={1}>
                            <Text fontWeight={'bold'}>{name} ?</Text>
                        </HStack>

                        <br/>
                        <HStack spacing={2} fontSize={TextBodySize()}>
                            <Text color={BgButtonRedColor()}>
                                Note!
                            </Text>
                            <Text>
                                Password will be changed.
                            </Text>
                        </HStack>
                    </Box>
                </ModalBody>
                <ModalFooter p={'10px'}
                             fontSize={TextBodySize()}
                             color={TextBodyColor()}
                             roundedBottom={rounded.card}>
                    <Stack direction={'row'}
                           spacing={'20px'}
                           align={'end'}>
                        <FramerMotionClick>
                            <Button onClick={onClose}
                                    isDisabled={isLoading}
                                    bg={'none'}
                                    color={BgButtonMainColor()}
                                    _hover={{
                                        bg: 'none',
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
                                    w={ButtonModalWidth()}
                                    bg={BgButtonRedColor()}
                                    color={TextButtonRedColor()}
                                    rounded={rounded.button}
                                    _hover={{
                                        bg: BgButtonRedHoverColor(),
                                        color: TextButtonRedHoverColor(),
                                    }}>
                                <Text>
                                    {text}
                                </Text>
                            </Button>
                        </FramerMotionClick>
                    </Stack>
                </ModalFooter>
            </ModalContent>
        </Modal>
    )
}
export default ModalsRequestSection