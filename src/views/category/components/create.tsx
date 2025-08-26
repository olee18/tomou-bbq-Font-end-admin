import {Input, InputGroup, useToast} from "@chakra-ui/react";
import DrawerSection from "@components/drawers";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {useState} from "react";
import {BorderSize} from "@utils/constant/border";
import {BgButtonMainColor} from "@utils/constant/button";
import {ICategoryCreate} from "@views/category/interface/props.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {ToastCreated} from "@utils/constant/toasts";
import {useNavigate} from "react-router-dom";
import {useCreateCategoryMutation} from "@stores/services/user.ts";
import {ItemCategory} from "@views/category/mock";

const CategoryCreatePage = ({isOpen, onClose}: ICategoryCreate) => {
    const toast = useToast();
    const navigate = useNavigate();
    const [dataCategory, setDataCategory] = useState(ItemCategory);
    const {name} = dataCategory;

    const rounded = useSelector((state: RootState) => state.rounded.rounded);
    const [
        CategoryCreate,
        {
            isLoading: CategoryCreateLoading
        }
    ] = useCreateCategoryMutation();

    const handleCreate = async () => {
        const {data: res, error: err}: any = await CategoryCreate({
            name: name,
        });
        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Create Category", err);
        }
        if (res !== undefined) {
            ToastCreated(toast, `${name}`);
            onClose();
        }
    };

    const handleOnChange = (event: any) => {
        const {name, value} = event.target;
        setDataCategory(() => {
            return {
                ...dataCategory,
                [name]: value,
            };
        });
    };
    return (
        <DrawerSection title={'Create Category'}
                       isLoading={CategoryCreateLoading}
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
        </DrawerSection>
    );
};

export default CategoryCreatePage;



