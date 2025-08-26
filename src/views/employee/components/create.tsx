import {
    FormControl,
    IconButton,
    Input,
    InputGroup,
    InputLeftElement,
    InputRightElement,
    useToast
} from "@chakra-ui/react";
import DrawerSection from "@components/drawers";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {useState} from "react";
import {BorderSize} from "@utils/constant/border";
import {BgButtonMainColor, TextButtonMainColor} from "@utils/constant/button";
import {RiLockPasswordLine} from "react-icons/ri";
import {IconBodySize} from "@utils/constant/body";
import {BiHide, BiShowAlt} from "react-icons/bi";
import {useCreateUserMutation} from "@stores/services/user.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {ToastCreated} from "src/utils/constant/toasts";
import {useNavigate} from "react-router-dom";
import {UsersDrawerCreateProps} from "@views/employee/interface/props.ts";
import {UserField} from "@views/employee/mock";

const CreateUserPage = ({isOpen, onClose}: UsersDrawerCreateProps) => {
    //===============Start DataSet===============//
    const toast = useToast();
    const navigate = useNavigate();
    const [isShow, setIsShow] = useState(false)
    const [dataUser, setDataUser] = useState(UserField);
    const {name, username, password, role_name} = dataUser;
    //===============End DataSet===============//

    //===============Start Redux ===============//
    const rounded = useSelector((state: RootState) => state.rounded.rounded);

    const [
        createUser,
        {
            isLoading: createUserLoading,
        }
    ] = useCreateUserMutation()
    //===============End Redux ===============//

    //===============Start Handle===============//
    const handleCreate = async () => {
        const {data: res, error: err}: any = await createUser({
            name: name,
            username: username,
            password: password,
            role_name: role_name,
        });
        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Create User", err);
        }
        if (res !== undefined) {
            setDataUser(UserField);
            ToastCreated(toast, `ສ້າງ${name}ສໍາເລັດແລ້ວ`);
            onClose();
        }
    };
    const handleShow = () => setIsShow(!isShow)

    const handleOnChange = (event: any) => {
        const {name, value} = event.target;
        setDataUser(() => {
            return {
                ...dataUser,
                [name]: value,
            };
        });
    };
    return (
        <DrawerSection
            title={'Create Employee'}
            isLoading={createUserLoading}
            textLoading={'Saving'}
            text={'Save'}
            onClick={handleCreate}
            isOpen={isOpen}
            onClose={onClose}
        >

            <FormControl>
                <InputGroup>
                    <Input value={name}
                           name="name"
                           border={BorderSize()}
                           borderColor={BgButtonMainColor()}
                           rounded={rounded.button}
                           placeholder='Enter User Name'
                           onChange={handleOnChange}
                    />
                </InputGroup>
            </FormControl>

            <FormControl>
                <InputGroup>
                    <Input value={username}
                           name="username"
                           border={BorderSize()}
                           borderColor={BgButtonMainColor()}
                           rounded={rounded.button}
                           placeholder='Enter User Username'
                           onChange={handleOnChange}
                    />
                </InputGroup>
            </FormControl>
            <FormControl>
                <InputGroup>
                    <Input value={role_name}
                           name="role_name"
                           border={BorderSize()}
                           borderColor={BgButtonMainColor()}
                           rounded={rounded.button}
                           placeholder='Enter User Name Role'
                           onChange={handleOnChange}
                    />
                </InputGroup>
            </FormControl>
            <FormControl>

                <InputGroup>
                    <InputLeftElement
                        pointerEvents='none'
                        children={<RiLockPasswordLine color='gray.300'/>}
                    />
                    <Input type={isShow ? 'text' : 'password'}
                           onChange={handleOnChange}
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
                                    onClick={handleShow}
                                    _hover={{
                                        bg: BgButtonMainColor(),
                                        color: TextButtonMainColor()
                                    }}
                                    icon={isShow ? <BiShowAlt/> : <BiHide/>}/>
                    </InputRightElement>
                </InputGroup>
            </FormControl>
        </DrawerSection>
    );
};

export default CreateUserPage;