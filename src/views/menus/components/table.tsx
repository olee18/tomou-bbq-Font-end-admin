import {
    Box,
    HStack,
    Image,
    Table,
    TableContainer,
    Tbody,
    Td,
    Text,
    Th,
    Thead,
    Tr,
    useDisclosure
} from "@chakra-ui/react";
import {useState} from "react";
import {TextBodySize} from "@utils/constant/body";
import {BorderColor, BorderSize} from "@utils/constant/border";
import {IMAGE_BASE_URL, textAlignMap} from "@models/funtion.ts";
import UpdateButton from "@components/buttons/edit.tsx";
import DeleteButton from "@components/buttons/delete.tsx";
import {IMenusTable} from "@views/menus/interface/props.ts";
import MenusUpdatePage from "@views/menus/components/update.tsx";
import MenusDeletePage from "@views/menus/components/delete.tsx";
import FramerTable from "@components/animation/table.tsx";
import FramerTableTr from "@components/animation/table_tr.tsx";
import Empty_screen from "@components/empty/empty_screen";
import {IMenusData} from "@views/menus/interface/model.ts";
import {TagOutline} from "@components/tag/outline.tsx";
import {FaCheckCircle} from "react-icons/fa";
import {MdBlock} from "react-icons/md";
import {ItemMenuS} from "@views/menus/mock";

const MenusTablePage = ({header, data}: IMenusTable) => {

    const {isOpen: editOpen, onOpen: editOnOpen, onClose: editClose} = useDisclosure();
    const {isOpen: delOpen, onOpen: delOnOpen, onClose: delClose} = useDisclosure();
    const [dataSet, setDataSet] = useState(ItemMenuS)
    const handleUpdate = (data: IMenusData) => {
        setDataSet(data);
        editOnOpen();
    };
    const handleDelete = (data: IMenusData) => {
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
                                data.map((item: IMenusData, key: number) => {
                                    // console.log("IMAGE URL:", `${import.meta.env.VITE_BASE_IMAGE_URL}${item.image}`);
                                    // console.log("IMAGE URL:", item.image);

                                    return (
                                        <FramerTableTr key={key}>
                                            {/*<Td borderY={BorderSize()} borderColor={BorderColor()}>*/}
                                            {/*    <Text fontWeight={"bold"}>{item?.id}</Text>*/}
                                            {/*</Td>*/}
                                            <Td borderY={BorderSize()} borderColor={BorderColor()}>
                                                <Text fontWeight={"bold"}>{item?.name}</Text>
                                            </Td>
                                            <Td borderY={BorderSize()} borderColor={BorderColor()}>
                                                <Text fontWeight={"bold"}>{item?.category_id}</Text>
                                            </Td>
                                            <Td borderY={BorderSize()} borderColor={BorderColor()}>
                                                <Text fontWeight={"bold"}>{item?.category_name}</Text>
                                            </Td>
                                            <Td borderY={BorderSize()} borderColor={BorderColor()} textAlign="center">
                                                {item?.image ? (
                                                    <Image
                                                        src={`${IMAGE_BASE_URL}${item.image}`}
                                                        boxSize="50px"
                                                        objectFit="cover"
                                                        fallbackSrc="/no-image.png"
                                                    />
                                                ) : (
                                                    <Text color="gray.400">ບໍ່ມີຮູບ</Text>
                                                )}
                                            </Td>
                                            <Td borderY={BorderSize()} textAlign={"right"} borderColor={BorderColor()}>
                                                <Text fontWeight={"bold"}>{item.price}</Text>
                                            </Td>
                                            <Td textAlign={"right"} borderY={BorderSize()} p={0}
                                                borderColor={BorderColor()}>
                                                {item.status ? (
                                                    <TagOutline label="OPEN" w="100px" size="sm" icon={FaCheckCircle}
                                                                color="green"/>
                                                ) : (
                                                    <TagOutline label="CLOSE" w="100px" size="sm" icon={MdBlock}
                                                                color="red"/>
                                                )}
                                            </Td>
                                            {/*<Td borderY={BorderSize()} textAlign={"right"} borderColor={BorderColor()}>*/}
                                            {/*    <Text fontWeight={"bold"}>{item.created_at}</Text>*/}
                                            {/*</Td>*/}

                                            <Td borderY={BorderSize()} textAlign={"right"} borderColor={BorderColor()}>
                                                <Text fontWeight={"bold"}>{item.updated_at}</Text>
                                            </Td>
                                            <Td borderY={BorderSize()} p={0} pr={2} textAlign={"right"}
                                                borderColor={BorderColor()}>
                                                <HStack spacing={2} p={0}>
                                                    <UpdateButton onClick={() => handleUpdate(item)}/>
                                                    <DeleteButton onClick={() => handleDelete(item)}/>
                                                </HStack>
                                            </Td>
                                        </FramerTableTr>
                                    );
                                })
                            )}
                        </Tbody>
                    </Table>
                    {data?.length === 0 && (
                        <Empty_screen/>
                    )}
                </FramerTable>
            </TableContainer>

            {/* Delete Section */}
            <MenusDeletePage isOpen={delOpen}
                             onClose={delClose}
                             data={dataSet}/>

            {/* Update Section */}
            <MenusUpdatePage
                isOpen={editOpen}
                onClose={editClose}
                data={dataSet}/>
        </Box>
    );
};

export default MenusTablePage;


