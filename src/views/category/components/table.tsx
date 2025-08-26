import {Box, HStack, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr, useDisclosure} from "@chakra-ui/react";
import {useState} from "react";
import {TextBodySize} from "@utils/constant/body";
import {BorderColor, BorderSize} from "@utils/constant/border";
import {textAlignMap} from "@models/funtion.ts";
import UpdateButton from "@components/buttons/edit.tsx";
import DeleteButton from "@components/buttons/delete.tsx";
import {ICategoryTable} from "@views/category/interface/props.ts";
import CategoryUpdatePage from "@views/category/components/update.tsx";
import CategoryDeletePage from "@views/category/components/delete.tsx";
import {ItemCategory} from "@views/category/mock";
import FramerTable from "@components/animation/table.tsx";
import FramerTableTr from "@components/animation/table_tr.tsx";
import Empty_screen from "@components/empty/empty_screen";
import {ICategoryData} from "@views/category/interface/model.ts";

const CategoryTablePage = ({header, data}: ICategoryTable) => {

    const {isOpen: editOpen, onOpen: editOnOpen, onClose: editClose} = useDisclosure();
    const {isOpen: delOpen, onOpen: delOnOpen, onClose: delClose} = useDisclosure();
    const [dataSet, setDataSet] = useState(ItemCategory)
    const handleUpdate = (data: ICategoryData) => {
        setDataSet(data);
        editOnOpen();
    };

    const handleDelete = (data: ICategoryData) => {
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
                                data?.map((item: ICategoryData, key: number) => (
                                    <FramerTableTr key={key}>
                                        {/*<Td borderY={BorderSize()}*/}
                                        {/*    borderColor={BorderColor()}>*/}
                                        {/*    <Text>{i fontWeight={"bold"}tem?.id}</Text>*/}
                                        {/*</Td>*/}
                                        <Td borderY={BorderSize()}
                                            textAlign={"left"}

                                            borderColor={BorderColor()}>
                                            <Text fontWeight={"bold"}>{item?.name}</Text>
                                        </Td>

                                        <Td borderY={BorderSize()}
                                            textAlign={"right"}
                                            borderColor={BorderColor()}>
                                            <Text fontWeight={"bold"}>{item.created_at}</Text>
                                        </Td>
                                        <Td borderY={BorderSize()}
                                            textAlign={"right"}
                                            borderColor={BorderColor()}>
                                            <Text fontWeight={"bold"}>{item.created_at}</Text>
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
            <CategoryDeletePage isOpen={delOpen}
                                onClose={delClose}
                                data={dataSet}/>

            {/* Update Section */}
            <CategoryUpdatePage
                isOpen={editOpen}
                onClose={editClose}
                data={dataSet}/>
        </Box>
    );
};

export default CategoryTablePage;


