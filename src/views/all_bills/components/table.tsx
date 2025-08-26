import {Box, HStack, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr, useDisclosure} from "@chakra-ui/react";
import {useState} from "react";
import {TextBodySize} from "@utils/constant/body";
import {BorderColor, BorderSize} from "@utils/constant/border";
import {textAlignMap} from "@models/funtion.ts";
import DeleteButton from "@components/buttons/delete.tsx";
import {IAll_billsTable} from "@views/all_bills/interface/props.ts";
import All_billsDeletePage from "@views/all_bills/components/delete.tsx";
import {ItemAll_bills} from "@views/all_bills/mock";
import FramerTable from "@components/animation/table.tsx";
import FramerTableTr from "@components/animation/table_tr.tsx";
import Empty_screen from "@components/empty/empty_screen";
import {IAll_billsData} from "@views/all_bills/interface/model.ts";

const All_billsTablePage = ({header, data}: IAll_billsTable) => {

    //===============Constant===============//
    const {isOpen: delOpen, onOpen: delOnOpen, onClose: delClose} = useDisclosure();

    const [dataSet, setDataSet] = useState(ItemAll_bills)

    const handleDelete = (data: IAll_billsData) => {
        setDataSet(data);
        delOnOpen();
    };
    return (
        <Box>
            <TableContainer>
                <FramerTable>
                    <Table size={{base: "sm"}}>
                        <Thead h={"40px"} fontSize={TextBodySize()}>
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
                                data?.map((item: IAll_billsData, key: number) => (
                                    <FramerTableTr key={key}>
                                        <Td borderY={BorderSize()}
                                            borderColor={BorderColor()}>
                                            <Text>{item?.name}</Text>
                                        </Td>
                                        <Td borderY={BorderSize()}
                                            textAlign={"right"}
                                            borderColor={BorderColor()}>
                                            <Text>{item.quantity}</Text>
                                        </Td>
                                        <Td borderY={BorderSize()}
                                            textAlign={"right"}
                                            borderColor={BorderColor()}>
                                            <Text>{item.price}</Text>
                                        </Td> <Td borderY={BorderSize()}
                                                  textAlign={"right"}
                                                  borderColor={BorderColor()}>
                                        <Text>{item.total_price}</Text>
                                    </Td>
                                        <Td borderY={BorderSize()}
                                            p={0}
                                            pr={2}
                                            textAlign={"right"}
                                            borderColor={BorderColor()}>
                                            <HStack spacing={2}
                                                    p={0}
                                                    justifyContent="flex-end"
                                                    w="100%">
                                                <DeleteButton onClick={() => handleDelete(item)}/>
                                            </HStack>
                                        </Td>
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

            <All_billsDeletePage isOpen={delOpen}
                                 onClose={delClose}
                                 data={dataSet}/>


        </Box>
    );
};

export default All_billsTablePage;


