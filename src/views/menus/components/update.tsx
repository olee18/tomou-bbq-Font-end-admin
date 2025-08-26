import {checkErrorResponse} from "@responses/response.ts";
import {IMenusUpdate} from "@views/menus/interface/props.ts";
import {Card, CardBody, Input, InputGroup, Radio, RadioGroup, SimpleGrid, useToast} from "@chakra-ui/react";
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import {ItemMenuS} from "@views/menus/mock";
import {useSelector} from "react-redux";
import DrawerSection from "@components/drawers";
import {BorderSize} from "@utils/constant/border";
import {useUpdateMenuMutation} from "@stores/services/user.ts";
import {BgButtonMainColor, BgColorScheme} from "@utils/constant/button";
import {RootState} from "@stores/index.ts";

const MenusUpdatePage = ({isOpen, onClose, data}: IMenusUpdate) => {
    const toast = useToast();
    const navigate = useNavigate();

    const [dataSet, setDataSet] = useState({
        ...ItemMenuS,
        imageFile: null as File | null,
        imagePreview: "",
    });

    const {name, status, price, category_id, imageFile, imagePreview} = dataSet;

    const rounded = useSelector((state: RootState) => state.rounded.rounded);
    const [menuUpdate, {isLoading: menuUpdateLoading}] = useUpdateMenuMutation();
    const handleUpdate = async () => {
        console.log("handleUpdate called");
        console.log("Current form data:", {id: data?.id, name, category_id, price, status, imageFile, imagePreview});

        const formData = new FormData();
        formData.append("id", String(data?.id));
        formData.append("name", name);
        formData.append("category_id", String(category_id));
        formData.append("price", String(price));
        formData.append("status", String(status));

        if (data?.image) {
            formData.append("current_image", data.image);
        }

        if (imageFile) {
            formData.append("image", imageFile);
            console.log("Image file appended:", imageFile.name);
        } else {
            console.log("No new image file selected, but current_image is sent");
        }

        const {data: res, error: err}: any = await menuUpdate(formData);
        console.log("API response:", {res, err});

        if (err !== undefined) {
            checkErrorResponse(toast, navigate, `Update Menu`, err);
        }
        if (res !== undefined) {
            toast({
                title: `ອັບເດດ ${name} ແລ້ວ`,
                status: "success",
                duration: 3000,
                isClosable: true,
            });
            onClose();
        }
    };

    const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = event.target;
        console.log(`handleOnChange: field=${name}, value=${value}`);
        setDataSet((prev) => ({
            ...prev,
            [name]: name === "category_id" || name === "price" ? Number(value) : value,
        }));
    };

    const handleStatusChange = (value: string) => {
        console.log("handleStatusChange:", value);
        setDataSet((prevState) => ({
            ...prevState,
            status: value === "true",
        }));
    };

    useEffect(() => {
        console.log("useEffect data changed:", data);
        if (data?.id > 0) {
            setDataSet({
                ...data,
                imageFile: null,
                imagePreview: data?.image || "",
            });
        }
    }, [data]);

    return (
        <DrawerSection
            title={"Update Menu"}
            isLoading={menuUpdateLoading}
            textLoading={"Updating"}
            text={"Save"}
            onClick={handleUpdate}
            isOpen={isOpen}
            onClose={onClose}
        >
            <InputGroup>
                <Input
                    value={name}
                    name="name"
                    type="text"
                    border={BorderSize()}
                    borderColor={BgButtonMainColor()}
                    rounded={rounded.button}
                    placeholder="Enter Name"
                    onChange={handleOnChange}
                />
            </InputGroup>

            <InputGroup>
                <Input

                    value={category_id}
                    name="category_id"
                    type="number"
                    border={BorderSize()}
                    borderColor={BgButtonMainColor()}
                    rounded={rounded.button}
                    placeholder="Enter Category ID"
                    onChange={handleOnChange}
                />
            </InputGroup>

            <InputGroup>
                <Input
                    value={price}
                    name="price"
                    type="number"
                    border={BorderSize()}
                    borderColor={BgButtonMainColor()}
                    rounded={rounded.button}
                    placeholder="Enter Price"
                    onChange={handleOnChange}
                />
            </InputGroup>

            <Card rounded={rounded?.card} border="none" boxShadow="none" bg="transparent">
                <CardBody pt={0}>
                    <RadioGroup
                        name="status"
                        value={String(status)}
                        onChange={handleStatusChange}
                    >
                        <SimpleGrid columns={2} spacing={5}>
                            <Radio colorScheme={BgColorScheme()} value="true">
                                True
                            </Radio>
                            <Radio colorScheme={BgColorScheme()} value="false">
                                False
                            </Radio>
                        </SimpleGrid>
                    </RadioGroup>
                </CardBody>
            </Card>
            <InputGroup>
                <input
                    id="imageUpload"
                    type="file"
                    accept="image/*"
                    style={{display: "none"}}
                    onChange={(event) => {
                        const file = event.target.files?.[0];
                        console.log("Image selected:", file);
                        if (file) {
                            const previewUrl = URL.createObjectURL(file);
                            setDataSet((prev) => ({
                                ...prev,
                                imageFile: file,
                                imagePreview: previewUrl,
                            }));
                        }
                    }}
                />
                <label
                    htmlFor="imageUpload"
                    style={{
                        display: "inline-block",
                        padding: "8px 16px",
                        backgroundColor: BgButtonMainColor(),
                        color: "#fff",
                        borderRadius: rounded.button,
                        cursor: "pointer",
                        textAlign: "center",
                        width: "100%",
                    }}
                >
                    Upload Image
                </label>
            </InputGroup>

            {imagePreview && (
                <img
                    src={imagePreview}
                    alt="Preview"
                    style={{
                        width: 60,
                        height: 60,
                        objectFit: "cover",
                        marginTop: 8,
                        borderRadius: 6,
                    }}
                />
            )}
        </DrawerSection>
    );
};

export default MenusUpdatePage;
