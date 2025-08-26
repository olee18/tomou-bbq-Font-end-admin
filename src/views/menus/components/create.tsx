import {Input, InputGroup, useToast} from "@chakra-ui/react";
import DrawerSection from "@components/drawers";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {useState} from "react";
import {BorderSize} from "@utils/constant/border";
import {BgButtonMainColor} from "@utils/constant/button";
import {IMenusCreate} from "@views/menus/interface/props.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {ToastCreated} from "@utils/constant/toasts";
import {useNavigate} from "react-router-dom";
import {ItemMenuS} from "@views/menus/mock";
import {useCreateMenuMutation} from "@stores/services/user.ts";

const MenusCreatePage = ({isOpen, onClose}: IMenusCreate) => {
    const toast = useToast();
    const navigate = useNavigate();
    const [dataMenu, setDataMenu] = useState({...ItemMenuS, imageFile: null as File | null, imagePreview: ""});
    const {name, category_id, price, imageFile, imagePreview} = dataMenu;
    const rounded = useSelector((state: RootState) => state.rounded.rounded);

    const [
        MenuCreate,
        {isLoading: MenuCreateLoading}
    ] = useCreateMenuMutation();

    const handleCreate = async () => {
        const formData = new FormData();
        formData.append("name", name);
        formData.append("category_id", String(category_id));
        formData.append("price", String(price));
        if (imageFile) {
            formData.append("image", imageFile);
        }

        const {data: res, error: err}: any = await MenuCreate(formData);
        console.log("📦 res:", res);
        console.log("❌ err:", err);

        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Create Menu", err);
        }
        if (res !== undefined) {
            ToastCreated(toast, `${name}`);
            onClose();
        }
    };

    const handleOnChange = (event: any) => {
        const {name, value} = event.target;
        setDataMenu({
            ...dataMenu,
            [name]: name === "price" ? parseFloat(value) : value,
        });
    };
    return (
        <DrawerSection title={'Create Menu'}
                       isLoading={MenuCreateLoading}
                       textLoading={'Saving'}
                       text={'Save'}
                       onClick={handleCreate}
                       isOpen={isOpen}
                       onClose={onClose}>
            <InputGroup>
                <Input value={name}
                       name="name"
                       border={BorderSize()}
                       borderColor={BgButtonMainColor()}
                       rounded={rounded.button}
                       placeholder='Enter Name'
                       onChange={handleOnChange}
                />
            </InputGroup>

            <InputGroup>
                <Input
                    value={category_id === 0 ? "" : category_id}
                    name="category_id"
                    border={BorderSize()}
                    borderColor={BgButtonMainColor()}
                    rounded={rounded.button}
                    placeholder='Enter Category ID'
                    onChange={handleOnChange}
                />
            </InputGroup>

            <InputGroup>
                <Input
                    value={price === 0 ? "" : price}
                    name="price"
                    border={BorderSize()}
                    borderColor={BgButtonMainColor()}
                    rounded={rounded.button}
                    placeholder='Enter price'
                    onChange={handleOnChange}
                />
            </InputGroup>
            <InputGroup>
                <input
                    id="imageUpload"
                    type="file"
                    accept="image/*"
                    style={{display: "none"}}
                    onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) {
                            const previewUrl = URL.createObjectURL(file);
                            setDataMenu({
                                ...dataMenu,
                                imageFile: file,
                                imagePreview: previewUrl,
                            });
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
                    style={{width: 60, height: 60, objectFit: "cover", marginTop: 8, borderRadius: 6}}
                />
            )}
        </DrawerSection>
    );
};

export default MenusCreatePage;
