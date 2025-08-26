import {useEffect, useState} from "react";
import {
    CardBody,
    CardHeader,
    Flex,
    Input,
    InputGroup,
    InputLeftElement,
    Spinner,
    Text,
    useDisclosure,
    useToast,
} from "@chakra-ui/react";
import CardLayout from "@components/cards/card-layout.tsx";
import {TextBodyColor} from "@utils/constant/body";
import All_orderTablePage from "@views/all_order/components/table.tsx";
import {ItemAll_orderHeaderTable} from "@views/all_order/mock";
import {useGetOrderAllQuery} from "@stores/services/user.ts";
import {useNavigate} from "react-router-dom";
import {convertToErrorResponse} from "@utils/convertErrors.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {SearchIcon} from "@chakra-ui/icons";
import Empty_screen from "@components/empty/empty_screen.tsx";

// สมมุติ interface ของข้อมูล order (ปรับตาม actual interface ของคุณ)
interface IOrderData {
    id: number;
    table_number: string;
    created_at: string; // ต้องมี field วันที่ เช่น created_at หรือ date
    // ... fields อื่น ๆ
}

const All_orderPage = () => {
    useDisclosure();
    const toast = useToast();
    const navigate = useNavigate();

    const [tableNumberFilter, setTableNumberFilter] = useState("");
    const [selectedDate, setSelectedDate] = useState<string>("");

    const {
        data: reportOrderAllData,
        isError: reportOrderAllIsError,
        isLoading: reportOrderAllLoading,
        error: reportOrderAllError,
    } = useGetOrderAllQuery({});

    useEffect(() => {
        if (!selectedDate) {
            const today = new Date().toISOString().split("T")[0];
            setSelectedDate(today);
        }
    }, [selectedDate]);

    const filteredData = reportOrderAllData?.data?.filter((item: IOrderData) => {
        const matchesTable = !tableNumberFilter || item.table_number?.toString().includes(tableNumberFilter);

        const itemDate = new Date(item.created_at).toISOString().split("T")[0];
        const matchesDate = !selectedDate || itemDate === selectedDate;

        return matchesTable && matchesDate;
    }) || [];

    useEffect(() => {
        if (reportOrderAllIsError) {
            checkErrorResponse(toast, navigate, `Report-orderAll`, convertToErrorResponse(reportOrderAllError));
        }
    }, [reportOrderAllIsError, reportOrderAllError, toast, navigate]);

    return (
        <CardLayout>
            <CardHeader p={1}>
                <Flex wrap="wrap" align="center" gap={3}>
                    <InputGroup width="auto" minW="250px">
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
                            size="md"
                        />
                    </InputGroup>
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
                </Flex>
            </CardHeader>
            <CardBody overflowY="auto" p={0} color={TextBodyColor()}>
                {reportOrderAllLoading ? (
                    <Flex justify="center" align="center" py={6}>
                        <Spinner size="lg" color="pink.500"/>
                    </Flex>
                ) : filteredData.length > 0 ? (
                    <All_orderTablePage header={ItemAll_orderHeaderTable} data={filteredData}/>
                ) : (
                    <Flex justify="center" py={6}>
                        <Text color="gray.500" fontSize="md">
                            <Empty_screen/> </Text>
                    </Flex>
                )}
            </CardBody>
        </CardLayout>
    );
};

export default All_orderPage;