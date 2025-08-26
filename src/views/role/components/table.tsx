import {Box, HStack, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr, useDisclosure} from "@chakra-ui/react";
import {useState} from "react";
import {TextBodySize} from "@utils/constant/body";
import {BorderColor, BorderSize} from "@utils/constant/border";
import {textAlignMap} from "@models/funtion.ts";
import UpdateButton from "@components/buttons/edit.tsx";
import DeleteButton from "@components/buttons/delete.tsx";
import FramerTable from "@components/animation/table.tsx";
import FramerTableTr from "@components/animation/table_tr.tsx";
import Empty_screen from "@components/empty/empty_screen";
import {dataRole, headerRole} from "@views/role/interface/model.ts";
import DeleteSection from "@views/role/components/delete.tsx";
import UpdateRolePage from "@views/role/components/update.tsx";

const RoleTablePage = ({header, data, permission}: headerRole) => {
    const {isOpen, onOpen, onClose} = useDisclosure();
    const [isModal, setModal] = useState(false);
    const [dataRoles, setDataRoles] = useState<dataRole | null>(null);
    const handleUpdate = (dataRole: dataRole) => {
        setDataRoles(dataRole);
        onOpen();
    };

    const handleDelete = (dataRole: dataRole) => {
        setDataRoles(dataRole);
        setModal(true);
    };
    return (
        <Box>
            <TableContainer>
                <FramerTable>
                    <Table size={{base: "sm"}}>
                        <Thead h={"35px"} my={"10"} fontSize={TextBodySize()}>
                            <Tr>
                                {header.map((item, key: number) => (
                                    <Th borderY={"2px"}
                                        w={item.w}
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
                                data?.map((item: dataRole, key: number) => (
                                    <FramerTableTr key={key}>
                                        {/*<Td borderY={BorderSize()} borderColor={BorderColor()}>*/}
                                        {/*    <Text>{item.id}</Text>*/}
                                        {/*</Td> */}
                                        <Td borderY={BorderSize()} borderColor={BorderColor()}>
                                            <Text fontWeight={"bold"}>{item.name}</Text>
                                        </Td>
                                        <Td borderY={BorderSize()} textAlign={"right"} borderColor={BorderColor()}>
                                            <Text fontWeight={"bold"}>{item.created_at}</Text>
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

            {dataRoles && <DeleteSection isOpen={isModal} onClose={() => setModal(false)} dataRole={dataRoles}/>}

            {dataRoles && (
                <UpdateRolePage isOpen={isOpen} onClose={onClose} data={dataRoles} permission={permission}/>
            )}
        </Box>
    );
};

export default RoleTablePage;

