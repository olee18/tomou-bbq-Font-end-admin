import {
    Avatar,
    Box,
    Button,
    Card,
    CardBody,
    CardHeader,
    Center,
    HStack,
    IconButton,
    Input,
    InputGroup,
    InputLeftElement,
    InputRightElement,
    SimpleGrid,
    Stack,
    Text,
    useToast
} from "@chakra-ui/react";
import {CardScreenHeight} from "@utils/constant/height.ts";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {BgBodyColor, IconBodySize, TextBodyColor, TextBodySize} from "@utils/constant/body";
import {
    BgButtonMainColor,
    BgButtonMainHoverColor,
    ButtonActionWidth,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";
import {BgBackMainColor, BgNavigationColor} from "@utils/constant/navigation";
import {TagOutline} from "@components/tag/outline.tsx";
import {FaCheckCircle} from "react-icons/fa";
import {BorderSize} from "@utils/constant/border";
import {useEffect, useState} from "react";
import {InfosField} from "@views/account/mock";
import FramerMotionClick from "@components/animation/on_click.tsx";
import {toastCreate} from "@utils/constant/toasts";
import {useNavigate} from "react-router-dom";
import {MdBlock} from "react-icons/md";
import {BiHide, BiShowAlt} from "react-icons/bi";
import {RiLockPasswordLine} from "react-icons/ri";
import {error_responses} from "@middlewares/error_responses.ts";
import {useChangePasswordMutation, useInfosQuery} from "@stores/services/auth.ts";

const AccountPage = () => {
    //===============Start DataSet===============//
    const toast = useToast();
    const navigate = useNavigate();
    const [isShowOld, setIsShowOld] = useState(false);
    const [isShowNew, setIsShowNew] = useState(false);
    const [isShowCon, setIsShowCon] = useState(false);
    const [dataSet, setDataSet] = useState(InfosField);
    const {old_password, new_password, confirm_password} = dataSet;
    //===============End DataSet===============//

    //===============Start Redux ===============//
    const rounded = useSelector((state: RootState) => state.rounded.rounded);

    const {
        data: infosData,
        isError: infosIsError,
        error: infosErr,
    } = useInfosQuery({});

    const [
        resetPassword,
        {
            isLoading: resetPasswordLoading,
        }
    ] = useChangePasswordMutation();
    const handleShowOld = () => setIsShowOld(!isShowOld);
    const handleShowNew = () => setIsShowNew(!isShowNew);
    const handleShowCon = () => setIsShowCon(!isShowCon);

    const handleOnChange = (event: any) => {
        const {name, value} = event.target;
        setDataSet({
            ...dataSet,
            [name]: value,
        });
    };
    const handleOnUpdate = async () => {
        const {data: res, error: err}: any = await resetPassword({
            old_password: old_password,
            new_password: new_password,
            confirm_password: confirm_password,
        });
        if (err) {
            error_responses({toast: toast, navigation: navigate, response: err});
        }
        if (res) {
            toastCreate(toast, `${name}`);
        }
    };

    useEffect(() => {
        if (infosIsError) {
            error_responses({toast: toast, navigation: navigate, response: infosErr});
        }
    }, [infosIsError, infosErr]);
    return (
        <Card roundedTop={rounded.card}
              roundedBottom={'none'}
              color={TextBodyColor()}
              fontSize={TextBodySize()}
              bg={BgBodyColor()}
              height={CardScreenHeight()}>
            <CardHeader>
                <Text>Your Profile</Text>
            </CardHeader>
            <CardBody overflowY={'auto'}>
                <SimpleGrid columns={{base: 1, md: 1, lg: 2}} spacing={5}>
                    <Card rounded={rounded.card}
                          p={4}
                          bg={BgBackMainColor()}>
                        <CardHeader textAlign={'center'} py={5} marginBottom={-2} bg={'gray'}
                                    roundedTop={rounded.card}>
                            <Avatar size={'2xl'} bg={BgButtonMainColor()} p={1}/>
                        </CardHeader>
                        <CardBody px={'10'} fontSize={{base: "sm", md: "xl"}} bg={BgNavigationColor()}
                                  rounded={rounded.card}>
                            <Text fontSize={'15px'} p={2}>Profile</Text>
                            <HStack spacing={'15px'} p={2}>
                                <Text>Name: </Text>
                                <Text fontWeight={'bold'}>{infosData?.data?.name}</Text>
                            </HStack>
                            <HStack spacing={'15px'} p={2}>
                                <Text>Username: </Text>
                                <Text fontWeight={'bold'}>{infosData?.data?.username}</Text>
                            </HStack>
                            <HStack spacing={'15px'} p={2}>
                                <Text>Role: </Text>
                                <Text fontWeight={'bold'}>{infosData?.data?.role?.name}</Text>
                            </HStack>
                            <Center>
                                {infosData?.data?.access_status ? (
                                    <TagOutline label='Active' w={'110px'} size='lg' icon={FaCheckCircle}
                                                color={'green'}/>
                                ) : (
                                    <TagOutline label='Blocked' w={'110px'} size='lg' icon={MdBlock} color={'red'}/>
                                )}
                            </Center>
                        </CardBody>
                    </Card>
                    <Card p={4} bg={BgBackMainColor()}>
                        <CardHeader py={1}>Change Password</CardHeader>
                        <CardBody py={'5'} px={'5'} bg={BgNavigationColor()} rounded={rounded.card}>
                            <Box pb={'4'}>
                                <Stack spacing={4}>
                                    <InputGroup>
                                        <InputLeftElement pointerEvents='none'
                                                          children={<RiLockPasswordLine color='gray.300'/>}/>
                                        <Input type={isShowOld ? 'text' : 'password'}
                                               onChange={handleOnChange}
                                               name="old_password"
                                               value={old_password}
                                               border={BorderSize()}
                                               borderColor={BgButtonMainColor()}
                                               rounded={rounded.button}
                                               placeholder='Current password'/>
                                        <InputRightElement width='3.5rem'>
                                            <IconButton aria-label={'show'}
                                                        fontSize={IconBodySize()}
                                                        p={'3'}
                                                        h='1.75rem'
                                                        bg={BgButtonMainColor()}
                                                        rounded={rounded.button}
                                                        color={TextButtonMainColor()}
                                                        onClick={handleShowOld}
                                                        _hover={{
                                                            bg: BgButtonMainColor(),
                                                            color: TextButtonMainColor()
                                                        }}
                                                        icon={isShowOld ? <BiShowAlt/> : <BiHide/>}/>
                                        </InputRightElement>
                                    </InputGroup>

                                    <InputGroup>
                                        <InputLeftElement pointerEvents='none'
                                                          children={<RiLockPasswordLine color='gray.300'/>}/>
                                        <Input type={isShowNew ? 'text' : 'password'}
                                               onChange={handleOnChange}
                                               name="new_password"
                                               value={new_password}
                                               border={BorderSize()}
                                               borderColor={BgButtonMainColor()}
                                               rounded={rounded.button}
                                               placeholder='New password'/>
                                        <InputRightElement width='3.5rem'>
                                            <IconButton aria-label={'show'}
                                                        fontSize={IconBodySize()}
                                                        p={'3'}
                                                        h='1.75rem'
                                                        bg={BgButtonMainColor()}
                                                        rounded={rounded.button}
                                                        color={TextButtonMainColor()}
                                                        onClick={handleShowNew}
                                                        _hover={{
                                                            bg: BgButtonMainColor(),
                                                            color: TextButtonMainColor()
                                                        }}
                                                        icon={isShowNew ? <BiShowAlt/> : <BiHide/>}/>
                                        </InputRightElement>
                                    </InputGroup>

                                    <InputGroup>
                                        <InputLeftElement pointerEvents='none'
                                                          children={<RiLockPasswordLine color='gray.300'/>}/>
                                        <Input type={isShowCon ? 'text' : 'password'}
                                               onChange={handleOnChange}
                                               name="confirm_password"
                                               value={confirm_password}
                                               border={BorderSize()}
                                               borderColor={BgButtonMainColor()}
                                               rounded={rounded.button}
                                               placeholder='Con password'/>
                                        <InputRightElement width='3.5rem'>
                                            <IconButton aria-label={'show'}
                                                        fontSize={IconBodySize()}
                                                        p={'3'}
                                                        h='1.75rem'
                                                        bg={BgButtonMainColor()}
                                                        rounded={rounded.button}
                                                        color={TextButtonMainColor()}
                                                        onClick={handleShowCon}
                                                        _hover={{
                                                            bg: BgButtonMainColor(),
                                                            color: TextButtonMainColor()
                                                        }}
                                                        icon={isShowCon ? <BiShowAlt/> : <BiHide/>}/>
                                        </InputRightElement>
                                    </InputGroup>
                                </Stack>
                            </Box>
                            <Box textAlign={'right'}>
                                <FramerMotionClick>
                                    <Button w={ButtonActionWidth()}
                                            onClick={handleOnUpdate}
                                            isLoading={resetPasswordLoading}
                                            loadingText={'Saving'}
                                            bg={BgButtonMainColor()}
                                            color={TextButtonMainColor()}
                                            rounded={rounded.button}
                                            _hover={{
                                                bg: BgButtonMainHoverColor(),
                                                color: TextButtonMainHoverColor(),
                                            }}>
                                        <Text>Save</Text>
                                    </Button>
                                </FramerMotionClick>
                            </Box>
                        </CardBody>
                    </Card>
                </SimpleGrid>
            </CardBody>
        </Card>
    );
}

export default AccountPage;
