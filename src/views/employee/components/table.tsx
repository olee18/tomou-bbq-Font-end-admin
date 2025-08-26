import {Box, HStack, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr} from "@chakra-ui/react";
import {TextBodySize} from "@utils/constant/body";
import FramerTable from "@components/animation/table.tsx";
import {textAlignMap} from "@models/funtion.ts";
import {BorderColor, BorderSize} from "@utils/constant/border";
import FramerTableTr from "@components/animation/table_tr.tsx";
import Empty_screen from "@components/empty/empty_screen.tsx";
import {TagOutline} from "@components/tag/outline.tsx";
import {FaCheckCircle} from "react-icons/fa";
import {MdBlock} from "react-icons/md";
import {show_Employee_InterfaceRes} from "@views/employee/interface/model.ts";
import {showEmployeeTableHeaderInterface} from "@views/employee/interface/props.ts";
import DeleteButton from "@components/buttons/delete.tsx";
import {useState} from "react";
import DeleteSection from "@views/employee/components/delete.tsx";

const ShowEmployeeTable = ({header, data}: showEmployeeTableHeaderInterface) => {
    {/* Delete Section */
    }
    const [isModal, setModal] = useState(false);
    const [dataUsers, setDataUsers] = useState<show_Employee_InterfaceRes | null>(null);
    const handleDelete = (dataUser: show_Employee_InterfaceRes) => {
        setDataUsers(dataUser);
        setModal(true);
    };
    return (
        <Box>
            <TableContainer>
                <FramerTable>
                    <Table size={{base: "sm"}}>
                        <Thead h={"35px"} my={10} fontSize={TextBodySize()}>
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
                                data?.map((item: show_Employee_InterfaceRes, key: number) => (
                                    <FramerTableTr key={key}>
                                        {/*<Td*/}
                                        {/*    textAlign={"left"}*/}
                                        {/*    borderY={BorderSize()}*/}
                                        {/*    borderColor={BorderColor()}*/}
                                        {/*>*/}
                                        {/*    <Text fontWeight={"bold}>{item?.id}</Text>*/}
                                        {/*</Td>*/}
                                        <Td
                                            textAlign={"left"}
                                            borderY={BorderSize()}
                                            borderColor={BorderColor()}

                                        >
                                            <Text fontWeight={"bold"}>{item?.name}</Text>
                                        </Td>
                                        <Td
                                            textAlign={"left"}
                                            borderY={BorderSize()}
                                            borderColor={BorderColor()}
                                        >
                                            <Text fontWeight={"bold"}>{item?.username}</Text>
                                        </Td>
                                        <Td
                                            textAlign={"left"}
                                            borderY={BorderSize()}
                                            borderColor={BorderColor()}
                                        >
                                            <Text fontWeight={"bold"}>{item?.role}</Text>
                                        </Td>
                                        <Td
                                            textAlign={"center"} borderY={BorderSize()}
                                            p={0}
                                            borderColor={BorderColor()}>
                                            {item.access_status ? (
                                                <TagOutline label='Active'
                                                            w={'100px'}
                                                            size='sm'
                                                            icon={FaCheckCircle}
                                                            color={'green'}/>
                                            ) : (
                                                <TagOutline label='Blocked'
                                                            w={'100px'}
                                                            size='sm'
                                                            icon={MdBlock}
                                                            color={'red'}/>
                                            )}
                                        </Td>
                                        <Td
                                            textAlign={"right"}
                                            borderY={BorderSize()}
                                            borderColor={BorderColor()}
                                        >
                                            <Text fontWeight={"bold"}>{item?.login_at}</Text>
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

            {dataUsers && <DeleteSection isOpen={isModal} onClose={() => setModal(false)} dataUser={dataUsers}/>}
        </Box>
    );
}

export default ShowEmployeeTable;
