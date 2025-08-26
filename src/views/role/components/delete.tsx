import ModalsSection from "@components/modals/delete.tsx";
import {checkErrorResponse} from "@responses/response.ts";
import {useDeleteRoleMutation} from "@stores/services/role.ts";
import {useNavigate} from "react-router-dom";
import {useToast} from "@chakra-ui/react";
import {deleteRoleProps} from "@views/role/interface/props.ts";

const DeleteSection = ({isOpen, onClose, dataRole}: deleteRoleProps) => {
    const toast = useToast()
    const navigate = useNavigate();

    const [deleteRole, {isLoading: deleteRoleLoaidng}] = useDeleteRoleMutation()

    const handleDelete = async () => {
        const {data: res, error: err}: any = await deleteRole({
            id: dataRole?.id
        })
        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Delete Role", err)
        }
        if (res !== undefined) {
            toast({
                title: `ລົບຕໍາແໝ່ງ ${dataRole.name} ສໍາເລັດແລ້ວ`,
                status: "success",
                duration: 3000,
                isClosable: true,
                position: "bottom-right",
            });
            onClose();
        }
    }

    return (
        <ModalsSection text={'Delete'}
                       name={`${dataRole.name}`}
                       isOpen={isOpen}
                       onClose={onClose}
                       isLoading={deleteRoleLoaidng}
                       textLoading={'Deleting'}
                       onClick={handleDelete}/>
    )
}
export default DeleteSection