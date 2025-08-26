import {useEffect, useState} from "react";
import {
    Box,
    CardBody,
    Input,
    InputGroup,
    InputLeftElement,
    Select,
    SimpleGrid,
    Spinner,
    useDisclosure,
    useToast
} from "@chakra-ui/react";
import CardLayout from "@components/cards/card-layout.tsx";
import {TextBodyColor} from "@utils/constant/body";
import TableCustomerPage from "@views/table_customer/components/table.tsx";
import {useNavigate} from "react-router-dom";
import {checkErrorResponse} from "@responses/response.ts";
import {convertToErrorResponse} from "@utils/convertErrors.ts";
import {ItemTableCustomerHeaderTable} from "@views/table_customer/mock";
import {useGetTableCustomerQuery} from "@stores/services/user.ts";
import {SearchIcon} from "@chakra-ui/icons";

const TableCustomersPage = () => {
    const toast = useToast();
    const navigate = useNavigate();
    useDisclosure();

    const [statusFilter, setStatusFilter] = useState("");
    const [tableNumberFilter, setTableNumberFilter] = useState("");

    const {
        data: tableCustomerData,
        isSuccess: tableCustomerSuccess,
        isError: tableCustomerIsError,
        isLoading: tableCustomerLoading,
        error: tableCustomerError,
    } = useGetTableCustomerQuery({});

    const handleOnChange = (event: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        const {name, value} = event.target;

        if (name === "Status") {
            setStatusFilter(value);
        }

        if (name === "table_number") {
            setTableNumberFilter(value);
        }
    };

    const filteredData = tableCustomerData?.data?.filter((item: {
        status: boolean;
        table_number: { toString: () => string | string[]; };
    }) => {
        const matchStatus =
            statusFilter === ""
            || (statusFilter === "Active" && item.status === true)
            || (statusFilter === "Vacant" && item.status === false);

        const matchTableNumber =
            tableNumberFilter === "" ||
            item.table_number.toString().includes(`TM-${tableNumberFilter.padStart(2, "0")}`);

        return matchStatus && matchTableNumber;
    });

    useEffect(() => {
    }, [tableCustomerSuccess, tableCustomerData]);

    useEffect(() => {
        if (tableCustomerIsError) {
            checkErrorResponse(toast, navigate, `Table_customer`, convertToErrorResponse(tableCustomerError));
        }
    }, [tableCustomerIsError, tableCustomerError]);

    return (
        <CardLayout>
            <CardBody overflowY="auto" p={1} color={TextBodyColor()}>
                <SimpleGrid columns={{base: 1, md: 2, lg: 3}} spacing={4} mb={2}>
                    {/*<Input*/}
                    {/*    size="md"*/}
                    {/*    placeholder="Table Number"*/}
                    {/*    name="table_number"*/}
                    {/*    borderColor={BorderTableColor()}*/}

                    {/*    value={tableNumberFilter}*/}
                    {/*onChange={handleOnChange}*/}
                    {/*    rounded="md"*/}

                    {/*    variant="outline"*/}
                    {/*/>*/}
                    <InputGroup>
                        <InputLeftElement children={<SearchIcon color="pink"/>}/>
                        <Input
                            size="md"
                            placeholder="Search by Table Number"
                            name="table_number"
                            value={tableNumberFilter}
                            onChange={handleOnChange}
                            rounded="md"
                            variant="outline"
                            borderColor="#F37199"
                            focusBorderColor="#F37199"
                            boxShadow="sm"
                        />
                    </InputGroup>
                    <Select
                        size="md"
                        variant="outline"
                        onChange={handleOnChange}
                        placeholder="Select Status"
                        name="Status"
                        value={statusFilter}
                        borderColor="#F37199"
                        focusBorderColor="#F37199"

                    >
                        <option value="Active">Active</option>
                        <option value="Vacant">Vacant</option>
                    </Select>
                </SimpleGrid>

                <Box textAlign="center">
                    {tableCustomerLoading ? (
                        <Spinner/>
                    ) : (
                        <TableCustomerPage
                            header={ItemTableCustomerHeaderTable}
                            data={filteredData}
                        />
                    )}
                </Box>
            </CardBody>

        </CardLayout>
    );
};

export default TableCustomersPage;
