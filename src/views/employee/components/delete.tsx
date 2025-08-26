import ModalsSection from "@components/modals/delete.tsx";
import {useToast} from "@chakra-ui/react";
import {checkErrorResponse} from "@responses/response.ts";
import {useNavigate} from "react-router-dom";
import {useDeleteUserMutation} from "@stores/services/user.ts";
import {deleteUserProps} from "@views/employee/interface/props.ts";

const DeleteSection = ({isOpen, onClose, dataUser}: deleteUserProps) => {
    // const [isLoading, setIsLoading] = useState(false);
    //===============Start DataSet===============//
    const toast = useToast()
    const navigate = useNavigate();
    //===============End DataSet===============//

    //===============Start Redux ===============//
    const [deleteUser, {isLoading: deleteUSerLoaidng}] = useDeleteUserMutation()
    //===============End Redux ===============//

    //===============Start Handle===============//
    const handleDelete = async () => {
        const {data: res, error: err}: any = await deleteUser({
            id: Number(dataUser?.id)
        });

        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Delete Role", err);
            return;
        }

        if (res !== undefined) {
            toast({
                title: `ລົບ ${dataUser.name} ສໍາເລັດແລ້ວ`,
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
                       name={`${dataUser.name}`}
                       isOpen={isOpen}
                       onClose={onClose}
                       isLoading={deleteUSerLoaidng}
                       textLoading={'Deleting'}
                       onClick={handleDelete}/>
    )
}
export default DeleteSection

