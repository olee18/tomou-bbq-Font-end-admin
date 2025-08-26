import {Box, HStack, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr, useDisclosure,} from "@chakra-ui/react";
import {useState} from "react";
import {TextBodyColor, TextBodySize} from "@utils/constant/body";
import {BorderColor, BorderSize} from "@utils/constant/border";
import {IMAGE_BASE_URL, textAlignMap} from "@models/funtion.ts";
import {IOrderTable} from "@views/order/interface/props.ts";
import FramerTable from "@components/animation/table.tsx";
import FramerTableTr from "@components/animation/table_tr.tsx";
import Empty_screen from "@components/empty/empty_screen";
import {IOrderData} from "@views/order/interface/model.ts";
import {ItemOrder} from "@views/order/mock";
import OrderUpdatesPage from "@views/order/components/update_status.tsx";
import UpdateStatusButton from "@components/buttons/update_status.tsx";
import {TagOutline} from "@components/tag/outline.tsx";
import {FaCheckCircle} from "react-icons/fa";
import {MdBlock} from "react-icons/md";

const OrderTablePage = ({header, data}: IOrderTable) => {
    const {
        isOpen: delOpen,
        onOpen: delOnOpen,
        onClose: delClose,
    } = useDisclosure();

    const [dataSet, setDataSet] = useState(ItemOrder);

    const handleUpdateStatus = (data: IOrderData) => {
        setDataSet(data);
        delOnOpen();
    };

    return (
        <Box w="full" overflowX="auto" px={1} py={1}>
            <TableContainer>
                <FramerTable>
                    <Table size="sm">
                        <Thead h="35px" fontSize={TextBodySize()}>
                            <Tr>
                                {header?.map((item, key) => (
                                    <Th
                                        key={key}
                                        borderY="2px"
                                        w={item.w}
                                        fontWeight="bold"
                                        textAlign={textAlignMap[item.align]}
                                        borderColor={BorderColor()}
                                    >
                                        <Text textTransform="capitalize">{item.title}</Text>
                                    </Th>
                                ))}
                            </Tr>

                        </Thead>
                        <Tbody fontSize="sm">
                            {data?.length > 0 &&
                                data.map((item: IOrderData, key) => (
                                    <FramerTableTr
                                        key={key}
                                    >
                                     
                                        <Td borderY={BorderSize()} textAlign="left"
                                            borderColor={BorderColor()} py={2}>
                                            <Text fontWeight={"bold"}>{item.table_number}</Text>
                                        </Td>
                                        <Td borderY={BorderSize()} textAlign="center" borderColor={BorderColor()} p={2}>
                                            <Box display="grid" gridTemplateColumns="repeat(5, 1fr)" gap={2}>
                                                {item.order_items?.map((orderItem, index) => (
                                                    <Box
                                                        key={index}
                                                        borderRadius="lg"
                                                        boxShadow="0 8px 32px rgba(31, 38, 135, 0.2)"
                                                        bg="rgba(255, 255, 255, 0.12)"
                                                        border="1px solid rgba(255, 255, 255, 0.18)"
                                                        _hover={{bg: "rgba(255, 255, 255, 0.08)"}}
                                                        p={3}
                                                        display="flex"
                                                        alignItems="center"
                                                        gap={3}
                                                    >
                                                        <Box
                                                            boxSize="50px"
                                                            borderRadius="md"
                                                            overflow="hidden"
                                                            flexShrink={0}
                                                            border="1px solid rgba(255, 255, 255, 0.2)"
                                                            bg="gray.500"
                                                            position="relative"
                                                        >
                                                            <img
                                                                src={`${IMAGE_BASE_URL}${orderItem.image}`}
                                                                alt={orderItem.name}
                                                                style={{
                                                                    width: "100%",
                                                                    height: "100%",
                                                                    objectFit: "cover",
                                                                }}
                                                            />
                                                        </Box>

                                                        <Box>
                                                            <Text fontSize="md" color={TextBodyColor()}
                                                                  fontWeight="bold" noOfLines={1}>
                                                                {orderItem.name}
                                                            </Text>
                                                            <Text fontWeight="bold" fontSize="sm"
                                                                  color={TextBodyColor()}>
                                                                Qty: {orderItem.quantity}
                                                            </Text>
                                                        </Box>
                                                    </Box>
                                                ))}
                                            </Box>
                                        </Td>

                                        <Td fontWeight={"bold"}
                                            borderY={BorderSize()}
                                            p={0}
                                            pr={2}
                                            textAlign="right"
                                            borderColor={BorderColor()}
                                            py={2}
                                        >
                                            {item.order_status.toLowerCase() === "success" ? (
                                                <TagOutline label="SUCCESS" w="100px" size="sm"
                                                            icon={FaCheckCircle}
                                                            color="green"/>
                                            ) : (
                                                <TagOutline label="PENDING" w="100px" size="sm"
                                                            icon={MdBlock}
                                                            color="yellow"/>
                                            )}
                                        </Td>
                                        <Td
                                            borderY={BorderSize()}
                                            p={0}
                                            pr={2}
                                            textAlign="right"
                                            borderColor={BorderColor()}
                                            py={2}
                                        >
                                            <HStack spacing={2} justifyContent="flex-end" w="100%">
                                                <UpdateStatusButton onClick={() => handleUpdateStatus(item)}/>
                                            </HStack>
                                        </Td>
                                    </FramerTableTr>
                                ))}
                        </Tbody>
                    </Table>
                    {data?.length === 0 && <Empty_screen/>}
                </FramerTable>
            </TableContainer>

            <OrderUpdatesPage isOpen={delOpen} onClose={delClose} data={dataSet}/>
        </Box>


    );
};

export default OrderTablePage;
