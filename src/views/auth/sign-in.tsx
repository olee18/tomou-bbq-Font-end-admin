import {
    Button,
    Card,
    CardBody,
    CardFooter,
    CardHeader,
    IconButton,
    Input,
    InputGroup,
    InputLeftElement,
    InputRightElement,
    Stack,
    Text,
    useToast,
} from "@chakra-ui/react";
import {FiUser} from "react-icons/fi";
import {RiLockPasswordLine} from "react-icons/ri";
import {useEffect, useState} from "react";
import {BiHide, BiShowAlt} from "react-icons/bi";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index";
import {BorderSize} from "@utils/constant/border";
import {
    BgButtonMainColor,
    BgButtonMainHoverColor,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";
import {BgBodyColor, IconBodySize, TextBodyColor, TextBodySize} from "@utils/constant/body";
import {useNavigate} from "react-router-dom";
import FramerMotionAppear from "@components/animation/appear.tsx";
import FramerMotionClick from "@components/animation/on_click.tsx";
import {dataSignInField} from "@views/auth/interface";
import {checkErrorResponse} from "@responses/response.ts";
import {convertToErrorResponse} from "@utils/convertErrors.ts";
import {useSignInMutation} from "@stores/services/auth.ts";
import environment from "@environment/environment.ts";
import {SetCookie} from "@utils/function/set_cookie.ts";

const SignInPage = () => {
    const toast = useToast();
    const navigate = useNavigate();
    const [isShow, setIsShow] = useState<boolean>(false);
    const [dataSignIn, setDataSignIn] = useState(dataSignInField)
    const {username, password} = dataSignIn;
    const [handleLoginApi, {isLoading: loginLoading}] = useSignInMutation();
    const rounded = useSelector((state: RootState) => state.rounded.rounded);


    const handleChange = (event: any) => {
        const {name, value} = event.target;
        setDataSignIn(prevData => ({
            ...prevData,
            [name]: value.trim(),
        }));
    };

    const handleSignIn = async () => {
        const {data: res, error: err}: any = await handleLoginApi(dataSignIn);
        if (err !== undefined) {
            console.log(" data:", res?.data);
            checkErrorResponse(toast, navigate, 'Sign In', convertToErrorResponse(err));
        }

        if (res !== undefined) {
            console.log("🟢 data:", res?.data);

            SetCookie(environment.VITE_WEB_HEADER_NAME || "access_token", res?.data.access_token);
            console.log(res?.data)
            SetCookie(`username`, `${res?.data?.username}`, 360);
            navigate('/dashboard');
        }
    };
    useEffect(() => {
        const hasReloaded = sessionStorage.getItem('hasReloaded');
        console.log(" hasReloaded:", hasReloaded);
        if (!hasReloaded) {
            sessionStorage.setItem('hasReloaded', 'true');
            window.location.reload();
        }
    }, []);

    return (
        <Card w={{base: '90%', md: '40%', lg: '30%', xl: '20%'}}
              boxShadow={'md'}
              bg={BgBodyColor()}
              color={TextBodyColor()}
              fontSize={TextBodySize()}
              rounded={rounded.card}>
            <CardHeader>
                <FramerMotionAppear>
                    <Text fontSize={{base: '40', md: '50'}}>
                        LOGIN
                    </Text>
                </FramerMotionAppear>
                <Text mt={2} color={TextBodyColor()} fontSize={TextBodySize()}>
                    Welcome to TomouBBQ
                </Text>
            </CardHeader>
            <CardBody py={'10'}>
                <Stack spacing={4}>
                    <InputGroup>
                        <InputLeftElement pointerEvents='none'
                                          children={<FiUser color='gray.300'/>}/>
                        <Input onChange={handleChange}
                               value={username}
                               name={"username"}
                               border={BorderSize()}
                               borderColor={BgButtonMainColor()}
                               rounded={rounded.button}
                               placeholder='Enter Username'/>
                    </InputGroup>
                    <InputGroup>
                        <InputLeftElement pointerEvents='none'
                                          children={<RiLockPasswordLine color='gray.300'/>}/>
                        <Input type={isShow ? 'text' : 'password'}
                               onChange={handleChange}
                               name="password"
                               value={password}
                               border={BorderSize()}
                               borderColor={BgButtonMainColor()}
                               rounded={rounded.button}
                               placeholder='Enter password'/>
                        <InputRightElement width='3.5rem'>
                            <IconButton aria-label={'show'}
                                        fontSize={IconBodySize()}
                                        p={'3'}
                                        h='1.75rem'
                                        bg={BgButtonMainColor()}
                                        rounded={rounded.button}
                                        color={TextButtonMainColor()}
                                        onClick={() => setIsShow(!isShow)}
                                        _hover={{
                                            bg: BgButtonMainColor(),
                                            color: TextButtonMainColor()
                                        }}
                                        icon={isShow ? <BiShowAlt/> : <BiHide/>}/>
                        </InputRightElement>
                    </InputGroup>
                </Stack>
            </CardBody>
            <CardFooter pt={0} marginTop={-6} roundedBottom={rounded.card}>
                <Stack w={'full'} spacing={'3'}>
                    <Button w={'full'}
                            rounded={rounded.button}
                            isLoading={loginLoading}
                            loadingText={"Signing"}
                            bg={BgButtonMainColor()}
                            onClick={handleSignIn}
                            color={TextButtonMainColor()}
                            _hover={{
                                bg: BgButtonMainHoverColor(),
                                color: TextButtonMainHoverColor(),
                            }}>
                        <FramerMotionClick>
                            <Text fontSize={'17px'}>
                                LOGIN
                            </Text>
                        </FramerMotionClick>
                    </Button>
                </Stack>
            </CardFooter>
        </Card>
    )
}
export default SignInPage
