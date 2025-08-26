import CardLayout from "@components/cards/card-layout.tsx";
import {Box, CardBody, Spinner, useDisclosure, useToast} from "@chakra-ui/react";
import {TextBodyColor} from "@utils/constant/body";
import CardHeaderSection from "@components/cards/card-header.tsx";
import {useEffect, useState} from "react";
import {MenuAction} from "@models/funtion.ts";
import CategoryTablePage from "@views/category/components/table.tsx";
import {IoCreateOutline} from "react-icons/io5";
import CategoryCreatePage from "@views/category/components/create.tsx";
import {ItemCategoryHeaderTable} from "@views/category/mock";
import {useGetTableCategoryQuery} from "@stores/services/user.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {convertToErrorResponse} from "@utils/convertErrors.ts";
import {useNavigate} from "react-router-dom";


const CategoryPage = () => {
    //===============Constant===============//
    const {isOpen: createOpen, onOpen: createOnOpen, onClose: createClose} = useDisclosure();
    //===============Constant===============//
    const toast = useToast();
    const navigate = useNavigate();
    //===============State===============//
    const [menuActions, setMenuActions] = useState<MenuAction[]>([]);

    //===============Redux ===============//
    const {
        data: categoryData,
        isSuccess: categorySuccess,
        isError: categoryIsError,
        isLoading: categoryLoading,
        error: categoryError,
    } = useGetTableCategoryQuery({});

    useEffect(() => {
        setMenuActions([
            {
                title: "Create",
                icon: IoCreateOutline,
                onClick: createOnOpen,
                permission: true,
            },
        ]);
    }, [categorySuccess, categoryData]);
    useEffect(() => {
        if (categoryIsError) {
            checkErrorResponse(toast, navigate, `Category`, convertToErrorResponse(categoryError));
        }
    }, [categoryIsError, categoryError]);
    return (
        <CardLayout>
            <CardHeaderSection label={'Menu Action'}
                               title={'Category Page'}
                               menu={menuActions}/>
            <CardBody overflowY="auto" p={0} color={TextBodyColor()}>
                <Box textAlign="center">
                    {categoryLoading ? (
                        <Spinner/>
                    ) : (
                        <CategoryTablePage header={ItemCategoryHeaderTable} data={categoryData?.data}/>
                    )}
                </Box>
            </CardBody>
            <CategoryCreatePage isOpen={createOpen}
                                onClose={createClose}/>
            {/*===================End Create Section===================*/}
        </CardLayout>
    );
};
export default CategoryPage;



