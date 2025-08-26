import React, {useRef} from "react";
import {Box, HStack, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr, useDisclosure,} from "@chakra-ui/react";
import {FaCheckCircle} from "react-icons/fa";
import {MdBlock} from "react-icons/md";
import {BorderColor, BorderSize} from "@utils/constant/border";
import {IBill_historyTable} from "@views/bill_history/interface/props.ts";
import FramerTable from "@components/animation/table.tsx";
import {IBill_historyData} from "@views/bill_history/interface/model.ts";
import FramerTableTr from "@components/animation/table_tr.tsx";
import {TagOutline} from "@components/tag/outline.tsx";
import DeleteButton from "@components/buttons/delete.tsx";
import Bill_historyDeletePage from "@views/bill_history/components/delete.tsx";
import {TextBodySize} from "@utils/constant/body";
import {textAlignMap} from "@models/funtion.ts";
import UpdateButton from "@components/buttons/edit.tsx";
import BillHistoryUpdatePage from "@views/bill_history/components/update.tsx";

const Bill_historyTablePage: React.FC<IBill_historyTable> = ({header, data}) => {
    const {isOpen: delOpen, onOpen: delOnOpen, onClose: delClose} = useDisclosure();
    const {isOpen: editOpen, onOpen: editOnOpen, onClose: editClose} = useDisclosure();
    const [dataSet, setDataSet] = React.useState<IBill_historyData | null>(null);
    useRef<Record<number, HTMLDivElement | null>>({});
    const handleDelete = (item: IBill_historyData): void => {
        setDataSet(item);
        delOnOpen();
    };
    const handleUpdate = (data: IBill_historyData) => {
        setDataSet(data);
        editOnOpen();
    };
    return (
        <Box>
            <TableContainer>
                <FramerTable>
                    <Table size="sm">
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
                            {data?.length > 0 &&
                                data.map((item: IBill_historyData, key: number) => {
                                    return (
                                        <FramerTableTr
                                            key={key}
                                        >
                                            <Td borderColor={BorderColor()} fontWeight="bold">
                                                {item.table_number}
                                            </Td>
                                            <Td textAlign={"center"} borderColor={BorderColor()}
                                                fontWeight="bold">{item.children}</Td>
                                            <Td textAlign={"center"} borderColor={BorderColor()}
                                                fontWeight="bold">{item.adults}</Td>
                                            <Td textAlign={"center"}
                                                borderColor={BorderColor()} fontWeight="bold">{item.total_customer}</Td>
                                            <Td borderColor={BorderColor()} fontWeight="bold" isNumeric
                                            >
                                                {item.total_amount} ₭
                                            </Td>
                                            <Td textAlign="center" borderColor={BorderColor()} fontWeight="bold">
                                                {item.bill_status ? (
                                                    <TagOutline
                                                        label="BLOCKED"
                                                        icon={MdBlock}
                                                        color="red"
                                                        w="100px"
                                                        size="sm"
                                                    />
                                                ) : (
                                                    <TagOutline
                                                        label="SUCCESS"
                                                        icon={FaCheckCircle}
                                                        color="green"
                                                        w="100px"
                                                        size="sm"
                                                    />
                                                )}
                                            </Td>

                                            <Td colSpan={4} borderColor={BorderColor()} fontWeight="bold" p={0}>
                                                <Table size="sm" variant="unstyled" width="100%">
                                                    <Tbody>
                                                        {item.items.map((i, idx) => (
                                                            <Tr key={idx}>
                                                                <Td pl={4}>{i.name}</Td>
                                                                <Td isNumeric>{i.quantity}</Td>
                                                                <Td isNumeric>{i.price} ₭</Td>
                                                                <Td isNumeric>{i.total_price} ₭</Td>
                                                            </Tr>
                                                        ))}
                                                    </Tbody>
                                                </Table>
                                            </Td>

                                            <Td isNumeric borderColor={BorderColor()}
                                                fontWeight="bold">
                                                {item.total_combined_amount} ₭
                                            </Td>
                                            <Td borderColor={BorderColor()} textAlign={"right"}
                                                fontWeight="bold">{item.date}</Td>
                                            <Td borderY={BorderSize()}
                                                p={0}
                                                pr={2}
                                                textAlign={"right"}
                                                borderColor={BorderColor()}>
                                                <HStack spacing={2}
                                                        p={0}
                                                        justifyContent="flex-end"
                                                        w="100%">
                                                    <UpdateButton onClick={() => handleUpdate(item)}/>
                                                    <DeleteButton onClick={() => handleDelete(item)}/>
                                                </HStack>
                                            </Td>
                                        </FramerTableTr>
                                    );
                                })}
                        </Tbody>
                    </Table>
                </FramerTable>
            </TableContainer>
            {dataSet && (
                <Bill_historyDeletePage isOpen={delOpen} onClose={delClose} data={dataSet}/>

            )} {dataSet && (
            <BillHistoryUpdatePage
                isOpen={editOpen}
                onClose={editClose}
                data={dataSet}/>

        )}

        </Box>
    );
};

export default Bill_historyTablePage;