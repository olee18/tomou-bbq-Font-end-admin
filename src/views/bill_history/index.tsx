import CardLayout from "@components/cards/card-layout.tsx";
import Dividers from "@components/divider";
import {
    Box,
    Button,
    CardBody,
    Flex,
    Input,
    InputGroup,
    InputLeftElement,
    Spinner,
    Text,
    useDisclosure,
    useToast,
} from "@chakra-ui/react";
import {useEffect, useState} from "react";
import {useGetBillHistoryQuery} from "@stores/services/user.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {convertToErrorResponse} from "@utils/convertErrors.ts";
import {TextBodyColor} from "@utils/constant/body";
import Bill_historyTablePage from "@views/bill_history/components/table.tsx";
import {ItemBill_historyHeaderTable} from "@views/bill_history/mock";
import {useNavigate} from "react-router-dom";
import {SearchIcon} from "@chakra-ui/icons";
import {IBill_historyData} from "@views/bill_history/interface/model.ts";
import * as XLSX from "xlsx";
import {saveAs} from "file-saver";
import {ToolLipL} from "@components/toolip";
import {SiMicrosoftexcel} from "react-icons/si";
import Empty_screen from "@components/empty/empty_screen.tsx";

const Bill_historyPage = () => {
    useDisclosure();
    const toast = useToast();
    const navigate = useNavigate();

    const [isExporting, setIsExporting] = useState(false);
    const [tableNumberFilter, setTableNumberFilter] = useState("");
    const [selectedDate, setSelectedDate] = useState<string>("");

    const {
        data: BillHistoryData,
        isError: BillHistoryIsError,
        isLoading: BillHistoryLoading,
        error: BillHistoryError,
    } = useGetBillHistoryQuery({});
    const filteredData = BillHistoryData?.data?.filter((item: IBill_historyData) => {
        const matchesTable = !tableNumberFilter || item.table_number.includes(tableNumberFilter);

        const itemDate = new Date(item.date).toISOString().split("T")[0];
        const matchesDate = !selectedDate || itemDate === selectedDate;

        return matchesTable && matchesDate;
    }) || [];

    const totalCombined = filteredData.reduce(
        (sum: number, bill: IBill_historyData) => sum + bill.total_combined_amount,
        0
    );

    const handleExport = async () => {
        setIsExporting(true);
        try {
            if (!filteredData.length) {
                toast({
                    title: "Export Failed",
                    description: "No data available to export.",
                    status: "warning",
                    duration: 3000,
                    isClosable: true,
                });
                return;
            }

            const exportData = filteredData.flatMap((bill: IBill_historyData) =>
                bill.items.map((item) => ({
                    "Bill ID": bill.id,
                    "Customer ID": bill.customer_id,
                    "Table Number": bill.table_number,
                    "Order ID": bill.order_id,
                    "Bill Date": bill.date,
                    "Created At": bill.created_at,
                    "Updated At": bill.updated_at,
                    "Adults": bill.adults,
                    "Children": bill.children,
                    "Total Customers": bill.total_customer,
                    "Bill Status": bill.bill_status ? "Paid" : "Unpaid",
                    "Total Amount (LAK)": bill.total_amount.toLocaleString(),
                    "Combined Amount (LAK)": bill.total_combined_amount.toLocaleString(),
                    "Item Name": item.name,
                    "Quantity": item.quantity,
                    "Price per Unit (LAK)": item.price.toLocaleString(),
                    "Item Total Price (LAK)": item.total_price.toLocaleString(),
                }))
            );

            const worksheet = XLSX.utils.json_to_sheet(exportData);
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, "Bill & Items");

            // ปรับความกว้างคอลัมน์อัตโนมัติ
            const maxLengths = Object.keys(exportData[0] || {}).reduce((acc: Record<string, number>, key) => {
                acc[key] = Math.max(
                    key.length,
                    ...exportData.map((row: { [x: string]: any }) => String(row[key]).length)
                );
                return acc;
            }, {});

            worksheet["!cols"] = Object.keys(maxLengths).map((key) => ({
                wch: Math.min(maxLengths[key], 50),
            }));

            const excelBuffer = XLSX.write(workbook, {
                bookType: "xlsx",
                type: "array",
            });

            const blob = new Blob([excelBuffer], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });

            const dateLabel = selectedDate || "all";
            saveAs(blob, `Bill_History_${dateLabel}_${new Date().toISOString().split("T")[0]}.xlsx`);

            toast({
                title: "Export Success",
                description: "Filtered bill history exported to Excel.",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
        } catch (error) {
            console.error("Export error:", error);
            toast({
                title: "Export Failed",
                description: "Could not export data.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        } finally {
            setIsExporting(false);
        }
    };

    useEffect(() => {
        if (BillHistoryIsError) {
            checkErrorResponse(toast, navigate, "Bill-History", convertToErrorResponse(BillHistoryError));
        }
    }, [BillHistoryIsError, BillHistoryError, toast, navigate]);

    return (
        <CardLayout>
            <Dividers/>

            <Flex p={1} wrap="wrap" align="center" justify="space-between">
                <InputGroup width="auto">
                    <InputLeftElement pointerEvents="none">
                        <SearchIcon color="pink.500"/>
                    </InputLeftElement>
                    <Input
                        placeholder="Search by Table Number"
                        value={tableNumberFilter}
                        onChange={(e) => setTableNumberFilter(e.target.value)}
                        rounded="md"
                        variant="outline"
                        borderColor="#F37199"
                        focusBorderColor="#F37199"
                        _hover={{borderColor: "#F37199"}}
                    />
                </InputGroup>
                <Box>
                    <Input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        size="md"
                        width="160px"
                        variant="outline"
                        borderColor="#F37199"
                        focusBorderColor="#F37199"
                        _hover={{borderColor: "#F37199"}}
                    />
                </Box>

                <Text fontSize="sm" fontWeight="bold" color="pink.700">
                    Total Combined Amount: {totalCombined.toLocaleString()} LAK
                </Text>

                <ToolLipL text="Export Filtered Data to Excel">
                    <Button
                        leftIcon={<SiMicrosoftexcel size="18px"/>}
                        onClick={handleExport}
                        size="sm"
                        bg="#00712D"
                        color="white"
                        _hover={{bg: "#005A23"}}
                        isLoading={isExporting}
                        loadingText="Exporting..."
                        isDisabled={isExporting || !filteredData.length}
                    >
                        Export
                    </Button>
                </ToolLipL>
            </Flex>

            <CardBody overflowY="auto" p={0} color={TextBodyColor()}>
                {BillHistoryLoading ? (
                    <Flex justify="center" align="center" py={6}>
                        <Spinner size="lg" color="pink.500"/>
                    </Flex>
                ) : filteredData.length > 0 ? (
                    <Bill_historyTablePage header={ItemBill_historyHeaderTable} data={filteredData}/>
                ) : (
                    <Flex justify="center" py={6}>
                        <Text color="gray.500" fontSize="md">
                            <Empty_screen/>
                        </Text>
                    </Flex>
                )}
            </CardBody>
        </CardLayout>
    );
};

export default Bill_historyPage;