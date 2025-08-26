import {
    Avatar,
    Card,
    CardBody,
    CardFooter,
    CardHeader,
    Flex,
    HStack,
    Icon,
    Menu,
    MenuButton,
    MenuDivider,
    MenuItem,
    MenuList,
    Text
} from "@chakra-ui/react";
import {FaSignOutAlt} from "react-icons/fa";
import MenuListProfile from "src/components/navigation/app_bar/profile/menu";
import FramerMotionClick from "@components/animation/on_click.tsx";
import {useNavigate} from "react-router-dom";
import {GetCookie, RemoveCookie} from "src/utils/function/set_cookie.ts";
import {FiUser} from "react-icons/fi";
import {
    BgButtonMainColor,
    BgButtonMainHoverColor,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";
import {BgBackMainColor, BgNavigationColor, IconNavigationSize, TextNavigationColor} from "@utils/constant/navigation";
import {TextBodyRedColor} from "@utils/constant/body";
import environment from "@environment/environment.ts";
import {useSignOutMutation} from "@stores/services/auth.ts";

const ProfileSection = () => {
    //===============Start DataSet===============//
    const navigate = useNavigate()
    //===============End DataSet===============//

    //===============Start Redux ===============//
    // const rounded = useSelector((state: RootState) => state.rounded.rounded)

    const [
        signOut,
        {
            isLoading: signOutLoading,
        }
    ] = useSignOutMutation();
    //===============End Redux ===============//

    //===============Start Handle===============//
    const SignOut = async () => {
        await signOut({});
        RemoveCookie(environment.VITE_WEB_HEADER_NAME || "access_token")
        navigate('/auth-sign-in')
    }
    //===============Start Variable===============//
    const username = GetCookie("username");
    //===============End Variable===============//


    return (
        <Menu>
            <FramerMotionClick>
                <MenuButton bg={BgButtonMainColor()}
                            color={TextButtonMainColor()}
                            roundedLeft={'20px'}
                            _hover={{
                                bg: BgButtonMainHoverColor(),
                                color: TextButtonMainHoverColor()
                            }}
                            p={'3px'}
                            mt={'5px'}
                            mr={'-16px'}>
                    <HStack spacing={'1px'}>
                        <Avatar
                            mr={'3'}
                            ml={'0'}
                            bg={BgNavigationColor()}
                            size={'sm'}
                            fontSize={IconNavigationSize()}
                            color={TextNavigationColor()}
                            icon={<FiUser/>}
                        />
                    </HStack>
                </MenuButton>
            </FramerMotionClick>
            <MenuList p={0}>
                <Card bg={BgBackMainColor()}
                      p={0}>
                    <CardHeader py={1}>
                        <Text>
                            👨🏼‍💻: {username}
                        </Text>
                    </CardHeader>
                    <MenuDivider/>
                    <CardBody px={0} py={2}>
                        <MenuListProfile/>
                    </CardBody>
                    <MenuDivider/>
                    <CardFooter p={0}>
                        <FramerMotionClick>
                            <Flex align="center"
                                  borderRadius="lg"
                                  role="group"
                                  onClick={SignOut}
                                  color={TextBodyRedColor()}
                                  cursor="pointer">
                                <MenuItem bg={'none'}>
                                    <Icon
                                        fontSize={IconNavigationSize()}
                                        mr="3"
                                        as={FaSignOutAlt}
                                    />
                                    {signOutLoading ? (
                                        <Text>
                                            Signing out
                                        </Text>
                                    ) : (
                                        <Text>
                                            Sign out
                                        </Text>
                                    )}
                                </MenuItem>
                            </Flex>
                        </FramerMotionClick>
                    </CardFooter>
                </Card>
            </MenuList>
        </Menu>
    )
}
export default ProfileSection