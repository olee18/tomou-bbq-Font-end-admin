import {
    Box,
    Card,
    CardBody,
    CardHeader,
    Input,
    InputGroup,
    Radio,
    RadioGroup,
    SimpleGrid,
    Text,
    useToast
} from "@chakra-ui/react";
import DrawerSection from "@components/drawers";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {useEffect, useState} from "react";
import {BorderSize} from "@utils/constant/border";
import {BgButtonMainColor, BgColorScheme} from "@utils/constant/button";
import {BgBackMainColor} from "@utils/constant/navigation";
import {useUpdateUserMutation} from "@stores/services/user.ts";
import {useNavigate} from "react-router-dom";
import {checkErrorResponse} from "@responses/response.ts";
import {toastUpdate} from "@utils/constant/toasts";
import {UserField} from "@views/employee/mock";
import {UserDrawerUpdateProps} from "@views/employee/interface/props.ts";

const UpdateUserPage = ({isOpen, onClose, roleData, dataUsers}: UserDrawerUpdateProps) => {
    //===============Start DataSet===============//
    const toast = useToast();
    const navigate = useNavigate();
    const [dataSet, setDataSet] = useState(UserField);
    const {id, name, role_id, access_status} = dataSet;
    //===============End DataSet===============//

    //===============Start Redux ===============//
    const rounded = useSelector((state: RootState) => state.rounded.rounded);
    const [
        updateUser,
        {
            isLoading: updateUserLoading,
        }
    ] = useUpdateUserMutation({})
    //===============End Redux ===============//

    //===============Start Handle===============//
    const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = event.target;
        setDataSet((prevState) => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleRoleChange = (value: string) => {
        setDataSet((prevState) => ({
            ...prevState,
            role_id: parseInt(value, 10),
        }));
    };

    const handleStatusAccessChange = (value: string) => {
        setDataSet((prevState) => ({
            ...prevState,
            access_status: value === 'true',
        }));
    };
    const handleUpdate = async () => {
        const {data: res, error: err}: any = await updateUser({
            id: id,
            access_status: access_status,
            role_id: role_id,
        });
        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Update User", err);
        }
        if (res !== undefined) {
            toastUpdate(toast, `${name}`);
            onClose();
        }
    };
    //===============End Handle===============//

    //===============Start useEffect===============//
    useEffect(() => {
        if (dataUsers?.id > 0) {
            setDataSet((prevState) => ({
                ...prevState,
                ...dataUsers,
            }));
        }
    }, [dataUsers]);
    //===============End useEffect===============//

    return (
        <DrawerSection
            title={'Update Role'}
            isLoading={updateUserLoading}
            textLoading={'Updating'}
            text={'Save'}
            onClick={handleUpdate}
            isOpen={isOpen}
            onClose={onClose}
        >
            <InputGroup>
                <Input
                    value={name}
                    name="name"
                    disabled={true}
                    type='text'
                    border={BorderSize()}
                    borderColor={BgButtonMainColor()}
                    rounded={rounded.button}
                    placeholder='Enter Role Name'
                    onChange={handleOnChange}
                />
            </InputGroup>
            <Card bg={BgBackMainColor()} rounded={rounded?.card}>
                <CardHeader pb={2}>
                    <Text>Status Access</Text>
                </CardHeader>
                <CardBody pt={0}>
                    <RadioGroup
                        name="access_status"
                        value={access_status?.toString() || ""}
                        onChange={handleStatusAccessChange}
                    >
                        <SimpleGrid columns={2} spacing={5}>
                            <Box>
                                <Radio colorScheme={BgColorScheme()} value="true">
                                    True
                                </Radio>
                            </Box>
                            <Box>
                                <Radio colorScheme={BgColorScheme()} value="false">
                                    False
                                </Radio>
                            </Box>
                        </SimpleGrid>
                    </RadioGroup>
                </CardBody>
            </Card>
            <Card bg={BgBackMainColor()} rounded={rounded?.card}>
                <CardHeader pb={2}>
                    <Text>Role</Text>
                </CardHeader>
                <CardBody pt={0}>
                    <RadioGroup
                        name="role_id"
                        value={role_id?.toString() || ""}
                        onChange={handleRoleChange}
                    >
                        <SimpleGrid columns={2} spacing={5}>
                            {roleData && roleData.map(({id, name}, key: number) => (
                                <Box key={key}>
                                    <Radio colorScheme={BgColorScheme()} value={id.toString()}>
                                        {name}
                                    </Radio>
                                </Box>
                            ))}
                        </SimpleGrid>
                    </RadioGroup>
                </CardBody>
            </Card>
        </DrawerSection>
    );
};

export default UpdateUserPage;
