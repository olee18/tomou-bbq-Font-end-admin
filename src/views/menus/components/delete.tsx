import ModalsSection from "@components/modals/delete.tsx";
import {IMenusDelete} from "@views/menus/interface/props.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {useDeleteMenusMutation} from "@stores/services/user.ts";
import {useNavigate} from "react-router-dom";
import {useToast} from "@chakra-ui/react";

const MenusDeletePage = ({isOpen, onClose, data}: IMenusDelete) => {
    const toast = useToast()
    const navigate = useNavigate();

    const [deleteUser, {isLoading: deleteUSerLoaidng}] = useDeleteMenusMutation()

    const handleDelete = async () => {
        const {data: res, error: err}: any = await deleteUser({
            id: Number(data?.id)
        });

        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Delete Role", err);
            return;
        }
        if (res !== undefined) {
            toast({
                title: `ລົບ ${data.name} ສໍາເລັດແລ້ວ`,
                status: "success",
                duration: 3000,
                isClosable: true,
                position: "top",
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
export default MenusDeletePage

