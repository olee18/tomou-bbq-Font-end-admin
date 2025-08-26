import ModalsSection from "@components/modals/delete.tsx";
import {ICategoryDelete} from "@views/category/interface/props.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {useToast} from "@chakra-ui/react";
import {useNavigate} from "react-router-dom";
import {useDeleteCategoryMutation} from "@stores/services/user.ts";

const CategoryDeletePage = ({isOpen, onClose, data}: ICategoryDelete) => {
    const toast = useToast()
    const navigate = useNavigate();
    const [deleteUser, {isLoading: deleteUSerLoaidng}] = useDeleteCategoryMutation()
    const handleDelete = async () => {
        const {data: res, error: err}: any = await deleteUser({
            id: Number(data?.id)
        });

        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Delete Catagory", err);
            return;
        }
        if (res !== undefined) {
            toast({
                title: `ລົບ ${data.name} `,
                status: "success",
                duration: 3000,
                isClosable: true,
            });
            onClose();
        }

    };
    return (
        <ModalsSection text={'Delete'}
                       name={`${data.name}`}
                       isOpen={isOpen}
                       onClose={onClose}
                       isLoading={deleteUSerLoaidng}
                       textLoading={'Deleting'}
                       onClick={handleDelete}/>
    )
}
export default CategoryDeletePage

