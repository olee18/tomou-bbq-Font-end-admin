import {ResponseModalProps} from "@models/funtion.ts";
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
    BgButtonGreenColor,
    BgButtonRedColor,
    BgButtonRedHoverColor,
    BgButtonWhiteColor,
    ButtonModalWidth,
    TextButtonRedColor,
    TextButtonRedHoverColor
} from "@utils/constant/button";
import FramerMotionClick from "@components/animation/on_click.tsx";
import {BgBackMainColor} from "@utils/constant/navigation";
import {FaCheckCircle} from "react-icons/fa";

const ModalsResponseSection = ({name, username, password, isOpen, onClose}: ResponseModalProps) => {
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
                            p={"0"}
                            size={'md'}
                            fontSize={'50px'}
                            bg={BgButtonWhiteColor()}
                            color={BgButtonGreenColor()}
                            icon={<FaCheckCircle/>}/>
                        <Text>
                            Success
                        </Text>
                    </HStack>
                </ModalHeader>
                <ModalBody py={'10px'}
                           fontSize={TextBodySize()}
                           color={TextBodyColor()}>
                    <Box ml={'2px'} fontSize={TextBodySize()}>
                        <HStack spacing={1}>
                            <Text>This is {name}'s Username and Password</Text>
                        </HStack>

                        <br/>
                        <HStack spacing={2} fontSize={TextBodySize()}>
                            <Text color={BgButtonRedColor()}>
                                Username:
                            </Text>
                            <Text fontWeight={'bold'}>{username} </Text>
                        </HStack>
                        <HStack spacing={2} fontSize={TextBodySize()}>
                            <Text color={BgButtonRedColor()}>
                                Password:
                            </Text>
                            <Text fontWeight={'bold'}>{password} </Text>
                        </HStack>
                        <br/>
                        <HStack spacing={1} fontSize={TextBodySize()}>
                            <Text color={BgButtonRedColor()}>
                                Note!
                            </Text>
                            <Text>
                                Keep {name}'s Username and Password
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
                                    w={ButtonModalWidth()}
                                    bg={BgButtonRedColor()}
                                    color={TextButtonRedColor()}
                                    rounded={rounded.button}
                                    _hover={{
                                        bg: BgButtonRedHoverColor(),
                                        color: TextButtonRedHoverColor(),
                                    }}>
                                <Text>
                                    Close
                                </Text>
                            </Button>
                        </FramerMotionClick>
                    </Stack>
                </ModalFooter>
            </ModalContent>
        </Modal>
    )
}
export default ModalsResponseSection