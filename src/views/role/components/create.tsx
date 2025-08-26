import {Box, Checkbox, Input, InputGroup, SimpleGrid, useToast} from "@chakra-ui/react";
import DrawerSection from "@components/drawers";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {useEffect, useState} from "react";
import {BorderSize} from "@utils/constant/border";
import {BgButtonMainColor, BgColorScheme} from "@utils/constant/button";
import {useCreateRoleMutation} from "@stores/services/role.ts";
import {dataFieldRole} from "@views/role/mock";
import {useNavigate} from "react-router-dom";
import {checkErrorResponse} from "@responses/response.ts";
import {ToastCreated} from "@utils/constant/toasts";
import CustomButton from "@components/buttons/custom_button.tsx";
import {BgBackMainColor} from "@utils/navigation";
import {permissionData} from "@views/role/interface/model.ts";
import {DrawerRoleCreateProps} from "@views/role/interface/props.ts";

const CreateRolePage = ({isOpen, onClose, permission}: DrawerRoleCreateProps) => {
    // Hooks should be called at the top level
    const toast = useToast();
    const navigate = useNavigate();
    const [dataPermission, setDataPermission] = useState<number[]>([]);
    const [dataRole, setDataRole] = useState(dataFieldRole);
    const {name} = dataRole;

    // Redux hook
    const rounded = useSelector((state: RootState) => state.rounded.rounded);
    const [
        roleCreate,
        {
            isLoading: roleCreateLoading
        }
    ] = useCreateRoleMutation();

    // Handler functions
    const handleCreate = async () => {
        const {data: res, error: err}: any = await roleCreate({
            name: name,
            permission: dataPermission,
        });
        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Create Role", err);
        }
        if (res !== undefined) {
            ToastCreated(toast, `${name}`);
            onClose();
        }
    };

    const handleOnChange = (event: any) => {
        const {name, value} = event.target;
        setDataRole(() => {
            return {
                ...dataRole,
                [name]: value,
            };
        });
    };

    const handleOnCheck = (event: any) => {
        const permissionId = parseInt(event.target.value);
        if (event.target.checked) {
            setDataPermission((prev) => [...prev, permissionId]);
        } else {
            setDataPermission((prev) =>
                prev.filter((id) => id !== permissionId)
            );
        }
    };

    const handleCheckAll = () => {
        if (dataPermission?.length > 0) {
            setDataPermission([]);
        } else {
            setDataPermission(permission.map((perm) => perm.id));
        }
    };

    // Effect hooks
    useEffect(() => {
        if (permission?.length > 0) {
            setDataPermission(permission.map((perm) => perm.id));
        }
    }, [permission]);

    const checkAllLabel = dataPermission?.length > 0 ? "Uncheck All" : "Check All";

    return (
        <DrawerSection
            title={'Create Role'}
            isLoading={roleCreateLoading}
            textLoading={'Saving'}
            text={'Save'}
            onClick={handleCreate}
            isOpen={isOpen}
            onClose={onClose}
        >
            <InputGroup>
                <Input value={name}
                       name={"name"}
                       type='text'
                       border={BorderSize()}
                       borderColor={BgButtonMainColor()}
                       rounded={rounded.button}
                       placeholder='Enter Role Name'
                       onChange={handleOnChange}
                />
            </InputGroup>
            <CustomButton
                label={checkAllLabel}
                isLoading={false}
                labelLoading={""}
                tooltip={"Check All Or Un Check All"}
                onClick={handleCheckAll}
            />
            <SimpleGrid columns={1} spacing={5} bg={BgBackMainColor()} p={5} rounded={rounded?.card}>
                {permission &&
                    permission.map(({id, name}: permissionData, key: number) => (
                        <Box key={key}>
                            <Checkbox
                                colorScheme={BgColorScheme()}
                                value={id}
                                isChecked={dataPermission.includes(id)}
                                onChange={handleOnCheck}
                            >
                                {name}
                            </Checkbox>
                        </Box>
                    ))}
            </SimpleGrid>
        </DrawerSection>
    );
};

export default CreateRolePage;
