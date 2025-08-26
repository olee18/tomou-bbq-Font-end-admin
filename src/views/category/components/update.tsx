import {Input, InputGroup, useToast} from "@chakra-ui/react";
import DrawerSection from "@components/drawers";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {useEffect, useState} from "react";
import {ItemCategory} from "@views/category/mock";
import {ICategoryUpdate} from "@views/category/interface/props.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {useNavigate} from "react-router-dom";
import {useUpdateCategoryMutation} from "@stores/services/user.ts";
import {BorderSize} from "@utils/constant/border";
import {BgButtonMainColor} from "@utils/constant/button";

const CategoryUpdatePage = ({isOpen, onClose, data}: ICategoryUpdate) => {
    const [dataSet, setDataSet] = useState(ItemCategory);
    const toast = useToast();
    const navigate = useNavigate();
    const {id, name} = dataSet;
    const rounded = useSelector((state: RootState) => state.rounded.rounded);
    const [
        updateCategory,
        {isLoading: categoryUpdateLoading}
    ] = useUpdateCategoryMutation();
    const handleUpdate = async () => {
        const {data: res, error: err}: any = await updateCategory({
            id,
            name,
        });
        if (err !== undefined) {
            checkErrorResponse(toast, navigate, `Update Menu`, err)
        }
        if (res !== undefined) {
            toast({
                title: `ອັບເດດ${data.name} `,
                status: "success",
                duration: 3000,
                isClosable: true,
            });
            onClose();
        }
    };
    const handleOnChange = (event: any) => {
        const {name, value} = event.target;
        setDataSet(() => {
            return {
                ...dataSet,
                [name]: value
            };
        });
    };

    useEffect(() => {
        if (data?.id > 0) {
            setDataSet({
                id: data.id,
                name: data.name,
                created_at: data.created_at ?? "",
                updated_at: data.updated_at ?? ""
            });
        }
    }, [data]);
    return (
        <DrawerSection
            title={'Update Menu'}
            isLoading={categoryUpdateLoading}
            textLoading={'Updating'}
            text={'Save'}
            onClick={handleUpdate}
            isOpen={isOpen}
            onClose={onClose}
        >
            <InputGroup>
                <Input value={name}
                       name={"name"}
                       type='text'
                       border={BorderSize()}
                       borderColor={BgButtonMainColor()}
                       rounded={rounded.button}
                       placeholder='Enter  Name'
                       onChange={handleOnChange}
                />
            </InputGroup>
        </DrawerSection>
    );
};

export default CategoryUpdatePage;
