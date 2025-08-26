import CardLayout from "@components/cards/card-layout.tsx";
import {Box, Button, CardBody, Flex, Spinner, Text, useDisclosure, useToast,} from "@chakra-ui/react";
import {TextBodyColor} from "@utils/constant/body";
import {useEffect, useState} from "react";
import All_billsTablePage from "@views/all_bills/components/table.tsx";
import {ItemAll_billsHeaderTable} from "@views/all_bills/mock";
import {checkErrorResponse} from "@responses/response.ts";
import {convertToErrorResponse} from "@utils/convertErrors.ts";
import {useNavigate} from "react-router-dom";
import {useGetAllBillsQuery} from "@stores/services/user.ts";
import {SiMicrosoftexcel} from "react-icons/si";
import * as XLSX from "xlsx";
import {saveAs} from "file-saver";
import {ToolLipL} from "@components/toolip";
import {IAll_billsData} from "@views/all_bills/interface/model.ts";

const All_billsPage = () => {
    const {isOpen: isExporting, onOpen, onClose} = useDisclosure();
    const toast = useToast();
    const navigate = useNavigate();
    const {
        data: reportBillItemData,
        isError: reportBillItemIsError,
        isLoading: reportBillItemLoading,
        error: reportBillItemError
    } = useGetAllBillsQuery({});

    const [filterDate] = useState<string>("");

    const [filteredData, setFilteredData] = useState<IAll_billsData[]>([]);

    useEffect(() => {
        if (reportBillItemIsError) {
            checkErrorResponse(
                toast,
                navigate,
                `Report-orderAll`,
                convertToErrorResponse(reportBillItemError)
            );
        }
    }, [reportBillItemIsError, reportBillItemError, toast, navigate]);

    useEffect(() => {
        if (reportBillItemData?.data) {
            const data = reportBillItemData.data;

            if (!filterDate) {
                setFilteredData(data);
            } else {
                const filtered = data.filter((bill: IAll_billsData) => {
                    const billDate = new Date(bill.created_at).toISOString().split("T")[0];
                    return billDate === filterDate;
                });
                setFilteredData(filtered);
            }
        }
    }, [reportBillItemData, filterDate]);

    const handleExport = async () => {
        onOpen();
        try {
            if (!filteredData.length) {
                toast({
                    title: "Export Failed",
                    description: "No data to export.",
                    status: "warning",
                    duration: 3000,
                    isClosable: true,
                });
                return;
            }

            const worksheet = XLSX.utils.json_to_sheet(filteredData);
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, "BILLS_DATA");

            const excelBuffer = XLSX.write(workbook, {
                bookType: "xlsx",
                type: "array",
            });

            const blob = new Blob([excelBuffer], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });

            saveAs(blob, `All_Bills_${filterDate || new Date().toISOString().split("T")[0]}.xlsx`);

            toast({
                title: "Export Success",
                description: "Data exported successfully.",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
        } catch (error) {
            toast({
                title: "Export Error",
                description: "Failed to export data.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        } finally {
            onClose();
        }
    };

    const totalAmount = filteredData
        ?.reduce((sum: number, bill: IAll_billsData) => sum + bill.total_price, 0)
        .toLocaleString();

    return (
        <CardLayout>
            <CardBody overflowY="auto" p={0} color={TextBodyColor()}>
                <Flex
                    direction={{base: "column", md: "row"}}
                    justify="space-between"
                    align={{base: "start", md: "center"}}
                    gap={4}
                    mb={4}
                    wrap="wrap"
                >
                    <Flex align="center" gap={2}>
                        <Text fontSize="sm" fontWeight="bold" color="pink.700">
                            Total Amount: <b>{totalAmount}</b> LAK
                        </Text>
                    </Flex>

                    <Flex align="center" gap={2}>

                        <ToolLipL text="Export to Excel">
                            <Button
                                leftIcon={<SiMicrosoftexcel size="20px"/>}
                                onClick={handleExport}
                                size="sm"
                                bgColor="#00712D"
                                color="white"
                                _hover={{bgColor: "#005A23"}}
                                isLoading={isExporting}
                                loadingText="Exporting..."
                                isDisabled={isExporting || !filteredData.length}
                                variant="solid"
                            >
                                Export
                            </Button>
                        </ToolLipL>
                    </Flex>
                </Flex>

                <Box textAlign="center">
                    {reportBillItemLoading ? (
                        <Spinner size="lg"/>
                    ) : (
                        <All_billsTablePage
                            header={ItemAll_billsHeaderTable}
                            data={filteredData}
                        />
                    )}
                </Box>
            </CardBody>
        </CardLayout>
    );
};

export default All_billsPage;
