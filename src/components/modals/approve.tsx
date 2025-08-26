import {DeleteProps} from "@models/funtion.ts";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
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
    BgButtonGreenHoverColor,
    BgButtonMainColor,
    BgButtonRedColor,
    ButtonModalWidth,
    TextButtonRedColor,
    TextButtonRedHoverColor
} from "@utils/constant/button";
import FramerMotionClick from "@components/animation/on_click.tsx";
import {BgBackMainColor} from "@utils/constant/navigation";
import {IoMdCheckmarkCircleOutline} from "react-icons/io";

const ModalsApproveSection = ({text, name, isOpen, onClose, onClick, isLoading, textLoading}: DeleteProps) => {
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
                            color={BgButtonGreenColor()}
                            icon={<IoMdCheckmarkCircleOutline/>}/>
                        <Text>
                            Approve Transaction
                        </Text>
                    </HStack>
                </ModalHeader>
                <ModalBody py={'10px'}
                           fontSize={TextBodySize()}
                           color={TextBodyColor()}>
                    <Box ml={{base: '5px', md: '60px'}} fontSize={TextBodySize()}>
                        <HStack spacing={1}>
                            <Text>Are you sure you want to approve</Text>
                        </HStack>
                        <HStack spacing={1}>
                            <Text fontWeight={'bold'}>Tran: {name}</Text>
                        </HStack>
                        <br/>
                        <HStack spacing={2} fontSize={TextBodySize()}>
                            <Text color={BgButtonRedColor()}>
                                Note!
                            </Text>
                            <Text>
                                Data will be permanently approved.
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
                                    bg={BgButtonGreenColor()}
                                    color={TextButtonRedColor()}
                                    rounded={rounded.button}
                                    _hover={{
                                        bg: BgButtonGreenHoverColor(),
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
export default ModalsApproveSection