import CardLayout from "@components/cards/card-layout.tsx";
import {Box, CardBody, useDisclosure, useToast} from "@chakra-ui/react";
import {TextBodyColor} from "@utils/constant/body";
import CardHeaderSection from "@components/cards/card-header.tsx";
import {useEffect, useState} from "react";
import {MenuAction} from "@models/funtion.ts";
import {IoCreateOutline} from "react-icons/io5";
import {checkErrorResponse} from "@responses/response.ts";
import {convertToErrorResponse} from "@utils/convertErrors.ts";
import {useNavigate} from "react-router-dom";
import {useGetRoleQuery} from "@stores/services/role.ts";
import RoleTablePage from "@views/role/components/table.tsx";
import {usePermission} from "@middlewares/permissions.ts";
import Loading_screen from "@components/empty/loading_screen";
import {headerItemsRole} from "@views/role/mock";
import CreateRolePage from "@views/role/components/create.tsx";
import {useGetPermissionQuery} from "@stores/services/permissions.ts";
import {useGetUserQuery} from "@stores/services/user.ts";

const RolePage = () => {
    const toast = useToast();
    const navigate = useNavigate();
    const {isOpen, onOpen, onClose} = useDisclosure();
    const checkPermission = usePermission();
    const [menuActions, setMenuActions] = useState<MenuAction[]>([]);

    const {
        data: roleData,
        isLoading: roleLoading,
        isError: roleIsError,
        error: roleError,
    } = useGetRoleQuery({});

    const {
        data: permissionData,
        isLoading: permissionLoading,
        isError: permissionIsError,
        error: permissionErr,
    } = useGetPermissionQuery({});
    const {
        data: getInfosData,
        isSuccess: getInfosSuccess,
        isError: getInfosIsError,
        error: getInfosErr,
    } = useGetUserQuery({});

    useEffect(() => {
        if (roleIsError) {
            checkErrorResponse(toast, navigate, `Role`, convertToErrorResponse(roleError));
        }
    }, [roleIsError, roleError]);

    useEffect(() => {
        if (permissionIsError) {
            checkErrorResponse(toast, navigate, `Permission`, convertToErrorResponse(permissionErr));
        }
    }, [permissionIsError, permissionErr]);

    useEffect(() => {
        if (getInfosIsError) {
            checkErrorResponse(toast, navigate, `Infos`, convertToErrorResponse(getInfosErr));
        }
    }, [getInfosIsError, getInfosErr]);

    useEffect(() => {
        if (getInfosSuccess === true) {
            setMenuActions([
                {
                    title: "Create",
                    icon: IoCreateOutline,
                    onClick: onOpen,
                    permission: true,
                },
            ]);
        }
    }, [getInfosSuccess, getInfosData, checkPermission]);
    return (
        <CardLayout>
            <CardHeaderSection
                label={"Menu Action"}
                title={"Role Management"}
                menu={menuActions}
            />
            <CardBody overflowY={"auto"} p={0} color={TextBodyColor()}>
                <Box textAlign={"center"}>
                    {/*=================Start Body Section=================*/}
                    {roleLoading || permissionLoading ? (
                        <Loading_screen/>
                    ) : (
                        <RoleTablePage header={headerItemsRole} data={roleData?.data}
                                       myPermission={getInfosData?.data?.role?.permission}
                                       permission={permissionData?.data}/>
                    )}
                </Box>
            </CardBody>
            <CreateRolePage isOpen={isOpen} onClose={onClose} permission={permissionData?.data}/>
        </CardLayout>
    );
};
export default RolePage;


