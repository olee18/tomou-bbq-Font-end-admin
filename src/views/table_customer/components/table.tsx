import {Box, HStack, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr, useDisclosure} from "@chakra-ui/react";
import {useState} from "react";
import {TextBodySize} from "@utils/constant/body";
import {BorderColor, BorderSize} from "@utils/constant/border";
import {textAlignMap} from "@models/funtion.ts";
import UpdateButton from "@components/buttons/edit.tsx";
import DeleteButton from "@components/buttons/delete.tsx";
import {ItemTableCustomer} from "@views/table_customer/mock";
import {TableCustomerTable} from "@views/table_customer/interface/props.ts";
import {TableCustomerDataRes} from "@views/table_customer/interface/model.ts";
import FramerTable from "@components/animation/table.tsx";
import FramerTableTr from "@components/animation/table_tr.tsx";
import {TagOutline} from "@components/tag/outline.tsx";
import {FaCheckCircle} from "react-icons/fa";
import {MdBlock} from "react-icons/md";
import Empty_screen from "@components/empty/empty_screen.tsx";
import TableCustomerDeletePage from "@views/table_customer/components/delete.tsx";
import TableCustomerUpdatePage from "@views/table_customer/components/update.tsx";


const TableCustomerPage = ({header, data}: TableCustomerTable) => {
    const {isOpen: editOpen, onOpen: editOnOpen, onClose: editClose} = useDisclosure();
    const {isOpen: delOpen, onOpen: delOnOpen, onClose: delClose} = useDisclosure();
    const [dataSet, setDataSet] = useState(ItemTableCustomer)
    const handleUpdate = (data: TableCustomerDataRes) => {
        setDataSet(data);
        editOnOpen();
    };
    const handleDelete = (data: TableCustomerDataRes) => {
        setDataSet(data);
        delOnOpen();
    };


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
                                data?.map((item: TableCustomerDataRes, key: number) => (
                                    <FramerTableTr key={key}>

                                        {/*<Td borderY={BorderSize()}*/}
                                        {/*    textAlign={"left"}*/}
                                        {/*    borderColor={BorderColor()}>*/}
                                        {/*    <Text fontWeight={"bold"}>{item.id}</Text>*/}
                                        {/*</Td>*/}

                                        <Td borderY={BorderSize()}
                                            textAlign={"left"}
                                            borderColor={BorderColor()}>
                                            <Text fontWeight={"bold"}>{item.table_number}</Text>
                                        </Td>

                                        <Td borderY={BorderSize()}
                                            textAlign={"left"}
                                            borderColor={BorderColor()}>
                                            <Text fontWeight={"bold"}>{item.adults}</Text>
                                        </Td>

                                        <Td borderY={BorderSize()}
                                            textAlign={"left"}
                                            borderColor={BorderColor()}>
                                            <Text fontWeight={"bold"}>{item.children}</Text>
                                        </Td>

                                        <Td borderY={BorderSize()}
                                            textAlign={"left"}
                                            borderColor={BorderColor()}>
                                            <Text fontWeight={"bold"}>{item.total_customer}</Text>
                                        </Td>

                                        <Td borderY={BorderSize()}
                                            borderColor={BorderColor()}>
                                            {item.status ? (
                                                <TagOutline label='Active'
                                                            w={'100px'}
                                                            size='sm'
                                                            icon={FaCheckCircle}
                                                            color={'green'}/>
                                            ) : (
                                                <TagOutline label='Vacant'
                                                            w={'100px'}
                                                            size='sm'
                                                            icon={MdBlock}
                                                            color={'yellow'}/>
                                            )}
                                        </Td>

                                        <Td borderY={BorderSize()}
                                            textAlign={"right"}
                                            borderColor={BorderColor()}>
                                            <Text fontWeight={"bold"}>{item.created_at}</Text>
                                        </Td>

                                        <Td borderY={BorderSize()}
                                            textAlign={"right"}
                                            borderColor={BorderColor()}>
                                            <Text fontWeight={"bold"}>{item.updated_at}</Text>
                                        </Td>

                                        <Td borderY={BorderSize()}
                                            p={0}
                                            pr={2}
                                            textAlign="right"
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
                                ))
                            )}
                        </Tbody>
                    </Table>
                    {data?.length === 0 && (
                        <Empty_screen/>
                    )}
                </FramerTable>
            </TableContainer>

            {/* Delete Section */}
            <TableCustomerDeletePage isOpen={delOpen}
                                     onClose={delClose}
                                     data={dataSet}/>

            {/* Update Section */}
            <TableCustomerUpdatePage
                isOpen={editOpen}
                onClose={editClose}
                data={dataSet}/>
        </Box>
    );
};

export default TableCustomerPage;


