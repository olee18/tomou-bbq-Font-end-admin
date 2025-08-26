import {Box, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr} from "@chakra-ui/react";
import {useState} from "react";
import {TextBodyColor, TextBodySize} from "@utils/constant/body";
import {BorderColor, BorderSize} from "@utils/constant/border";
import {IMAGE_BASE_URL, textAlignMap} from "@models/funtion.ts";
import {IAll_orderTable} from "@views/all_order/interface/props.ts";
import {ItemAll_order} from "@views/all_order/mock";
import FramerTable from "@components/animation/table.tsx";
import FramerTableTr from "@components/animation/table_tr.tsx";
import Empty_screen from "@components/empty/empty_screen";
import {IAll_orderData} from "@views/all_order/interface/model.ts";

const All_orderTablePage = ({header, data}: IAll_orderTable) => {

    // const handleDelete = (data: IAll_orderData) => {
    //     setDataSet(data);
    //     delOnOpen();
    // };
    const [] = useState(ItemAll_order)

    return (
        <Box>
            <TableContainer>
                <FramerTable>
                    <Table size={{base: "sm"}}>
                        <Thead h={"35px"} fontSize={TextBodySize()}>
                            <Tr>
                                {header?.map((item, key: number) => (
                                    <Th borderY={"2px"}
                                        w={item.w}
                                        fontWeight={'bold'}
                                        textAlign={textAlignMap[item.align]}
                                        borderColor={BorderColor()}
                                        key={key}>
                                        <Text textTransform={'capitalize'}>{item.title}</Text>
                                    </Th>
                                ))}
                            </Tr>
                        </Thead>
                        <Tbody>
                            {data?.length > 0 && (
                                data?.map((item: IAll_orderData, key: number) => (
                                    <FramerTableTr key={key}>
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

                                        {/*<Td borderY={BorderSize()}*/}
                                        {/*    p={0}*/}
                                        {/*    pr={2}*/}
                                        {/*    textAlign={"right"}*/}
                                        {/*    borderColor={BorderColor()}>*/}
                                        {/*    <HStack spacing={2}*/}
                                        {/*            p={0}*/}
                                        {/*            justifyContent="flex-end"*/}
                                        {/*            w="100%">*/}
                                        {/*        <DeleteButton onClick={() => handleDelete(item)}/>*/}
                                        {/*    </HStack>*/}
                                        {/*</Td>*/}
                                    </FramerTableTr>
                                ))
                            )}
                        </Tbody>
                    </Table>
                    {data?.length === 0 && (
                        <Empty_screen/>
                    )}
                </FramerTable>
            </TableContainer>
            {/*<All_orderDeletePage isOpen={delOpen}*/}
            {/*                     onClose={delClose}*/}
            {/*                     data={dataSet}/>*/}

        </Box>
    );
};

export default All_orderTablePage;


