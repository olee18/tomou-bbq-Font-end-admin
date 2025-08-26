import {Checkbox, Input, InputGroup, SimpleGrid, useToast} from "@chakra-ui/react";
import DrawerSection from "@components/drawers";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {useEffect, useState} from "react";
import {BorderSize} from "@utils/constant/border";
import {BgButtonMainColor, BgColorScheme} from "@utils/constant/button";
import {useNavigate} from "react-router-dom";
import {useUpdateRoleMutation} from "@stores/services/role.ts";
import {checkErrorResponse} from "@responses/response";
import {dataFieldUpdate} from "@views/role/mock";
import {DrawerRoleUpdateProps} from "@views/role/interface/props.ts";
import {toastCreate} from "@utils/constant/toasts";
import CustomButton from "@components/buttons/custom_button.tsx";
import {BgBackMainColor} from "@utils/navigation";


const UpdateRolePage = ({isOpen, onClose, data, permission}: DrawerRoleUpdateProps) => {
    //===============Start DataSet===============//
    const toast = useToast();
    const navigate = useNavigate();
    const [dataPermission, setDataPermission] = useState<number[]>([]);
    const [dataRole, setDataRole] = useState(dataFieldUpdate)
    const {name} = dataRole
    //===============End DataSet===============//
    //===============Start Redux ===============//
    const rounded = useSelector((state: RootState) => state.rounded.rounded);

    const [
        updateRole,
        {
            isLoading: roleUpdateLoading
        }
    ] = useUpdateRoleMutation()
    //===============End Redux ===============//

    //===============Start Handle===============//
    const handleUpdate = async () => {
        const {data: res, error: err}: any = await updateRole({
            id: data?.id,
            name: name,
            permission: dataPermission,
        })
        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Update Role", err);
        }
        if (res !== undefined) {
            toastCreate(toast, `${name}`);
            onClose();
        }
    };
    const handleOnChange = (event: any) => {
        const {name, value} = event.target;
        setDataRole(() => {
            return {
                ...dataRole,
                [name]: value.trim(),
            };
        });
    };
    const handleOnCheck = async (event: any) => {
        const permissionId = parseInt(event.target.value);
        if (event.target.checked) {
            setDataPermission((prev) => [...prev, permissionId]);
        } else {
            setDataPermission((prev) =>
                prev.filter((id) => id !== permissionId)
            );
        }
    };
    const handleCheckAll = async () => {
        if (dataPermission.length > 0) {
            setDataPermission([]);
        } else {
            setDataPermission(permission.map((perm) => perm.id));
        }
    };

    //===============End Handle===============//


    //===============Start useEffect===============//
    useEffect(() => {
        if (data) {
            setDataPermission(data?.permission.map((perm) => perm.id));
        }
    }, [data]);
    //===============End useEffect===============//
    useEffect(() => {
        if (data.id > 0) {
            setDataRole({name: data.name})
        }
    }, [data])
    const checkAllLabel = dataPermission.length > 0 ? "Uncheck All" : "Check All";
    return (
        <DrawerSection
            title={'Update Role'}
            isLoading={roleUpdateLoading}
            textLoading={'Updating'}
            text={'Save'}
            onClick={handleUpdate}
            isOpen={isOpen}
            onClose={onClose}
        >
            <InputGroup>
                <Input value={name}
                       disabled={true}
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
                    permission.map(({id, name}, key: number) => {
                        return (
                            <Checkbox isChecked={dataPermission.includes(id)}
                                      key={key}
                                      colorScheme={BgColorScheme()}
                                      value={id}
                                      onChange={handleOnCheck}
                            >
                                {name}
                            </Checkbox>
                        )
                    })}
            </SimpleGrid>
        </DrawerSection>
    );
};

export default UpdateRolePage;
