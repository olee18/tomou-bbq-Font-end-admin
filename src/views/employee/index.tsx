import {useGetUserQuery} from "@stores/services/user";
import {useEffect, useState} from "react";
import {checkErrorResponse} from "@responses/response.ts";
import CardLayout from "@components/cards/card-layout.tsx";
import CardHeaderSection from "@components/cards/card-header.tsx";
import {Box, CardBody, CardHeader, SimpleGrid, Spinner, useDisclosure, useToast} from "@chakra-ui/react";
import {useNavigate} from "react-router-dom";
import {MenuAction} from "@models/funtion.ts";
import {IoCreateOutline} from "react-icons/io5";
import {convertToErrorResponse} from "@utils/convertErrors.ts";
import {TextBodyColor} from "@utils/constant/body";
import {ShowEmployeeHeaderTableData} from "@views/employee/mock";
import ShowEmployeeTable from "@views/employee/components/table.tsx";
import CreateUserPage from "@views/employee/components/create.tsx";

const ShowEmployeePage = () => {
    const toast = useToast();
    const navigate = useNavigate();
    const {isOpen, onOpen, onClose} = useDisclosure();
    const [menuActions, setMenuActions] = useState<MenuAction[]>([]);
    const {
        data: eymployeeData,
        isSuccess: eymployeeSuccess,
        isError: eymployeeIsError,
        isLoading: eymployeeLoading,
        error: eymployeeError,
    } = useGetUserQuery({});
    useEffect(() => {
        if (eymployeeSuccess === true) {
            setMenuActions([
                {
                    title: "Create",
                    icon: IoCreateOutline,
                    onClick: onOpen,
                    permission: true,

                },
            ]);
        }
    }, [eymployeeSuccess, eymployeeData]);

    useEffect(() => {
        if (eymployeeIsError) {
            checkErrorResponse(toast, navigate, `employee`, convertToErrorResponse(eymployeeError));
        }
    }, [eymployeeIsError, eymployeeError]);
    return (
        <CardLayout>
            <CardHeaderSection label={'Menu Action'}
                               title={'Employee Management'}
                               menu={menuActions}/>

            <CardHeader p={1}>
                <SimpleGrid columns={{base: 1, md: 2, lg: 3}} spacing={2}>
                    <SimpleGrid
                        spacing={4}
                        display="flex"
                        justifyContent="flex-end"
                        alignItems="center"
                    >

                    </SimpleGrid>
                </SimpleGrid>
            </CardHeader>
            <CardBody overflowY="auto" p={0} color={TextBodyColor()}>
                <Box textAlign="center">
                    {eymployeeLoading ? (
                        <Spinner/>
                    ) : (
                        <ShowEmployeeTable header={ShowEmployeeHeaderTableData} data={eymployeeData?.data}/>
                    )}
                </Box>
            </CardBody>
            <CreateUserPage isOpen={isOpen}
                            onClose={onClose}
                            dataUsers={eymployeeData?.data}/>
        </CardLayout>
    );
};
export default ShowEmployeePage;