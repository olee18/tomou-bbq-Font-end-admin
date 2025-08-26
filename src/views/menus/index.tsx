import CardLayout from "@components/cards/card-layout.tsx";
import {Box, CardBody, Spinner, useDisclosure, useToast} from "@chakra-ui/react";
import {TextBodyColor} from "@utils/constant/body";
import CardHeaderSection from "@components/cards/card-header.tsx";
import {useEffect, useState} from "react";
import {MenuAction} from "@models/funtion.ts";
import MenusTablePage from "@views/menus/components/table.tsx";
import {IoCreateOutline} from "react-icons/io5";
import {ItemMenusHeaderTable} from "@views/menus/mock";
import {checkErrorResponse} from "@responses/response.ts";
import {convertToErrorResponse} from "@utils/convertErrors.ts";
import {useNavigate} from "react-router-dom";
import {useGetMenusQuery} from "@stores/services/user.ts";
import MenusCreatePage from "@views/menus/components/create.tsx";


const MenusPage = () => {
    const {isOpen: createOpen, onOpen: createOnOpen, onClose: createClose} = useDisclosure();
    const toast = useToast();
    const navigate = useNavigate();
    useDisclosure();
    const [menuActions, setMenuActions] = useState<MenuAction[]>([]);
    const {
        data: GetMenusData,
        isSuccess: GetMenusSuccess,
        isError: GetMenusIsError,
        isLoading: GetMenusLoading,
        error: GetMenusError,
    } = useGetMenusQuery({});

    useEffect(() => {
        setMenuActions([
            {
                title: "Create",
                icon: IoCreateOutline,
                onClick: createOnOpen,
                permission: true,
            },
        ]);
    }, [GetMenusSuccess, GetMenusData]);
    useEffect(() => {
        if (GetMenusIsError) {
            checkErrorResponse(toast, navigate, `User Supply`, convertToErrorResponse(GetMenusError));
        }
    }, [GetMenusIsError, GetMenusError]);


    return (
        <CardLayout>
            <CardHeaderSection label={'Menu Action'}
                               title={'Table Menu'}
                               menu={menuActions}/>

            <CardBody overflowY="auto" p={0} color={TextBodyColor()}>
                <Box textAlign="center">
                    {GetMenusLoading ? (
                        <Spinner/>
                    ) : (
                        <MenusTablePage header={ItemMenusHeaderTable} data={GetMenusData?.data}/>
                    )}
                </Box>
            </CardBody>

            <MenusCreatePage isOpen={createOpen}
                             onClose={createClose}/>
            {/*===================End Create Section===================*/}
        </CardLayout>
    );
};
export default MenusPage;

