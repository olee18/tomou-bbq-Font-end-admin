import ModalsSection from "@components/modals/delete.tsx";
import {TableCustomerDelete} from "@views/table_customer/interface/props.ts";
import {useDeleteTablecustomerMutation} from "@stores/services/user.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {useToast} from "@chakra-ui/react";
import {useNavigate} from "react-router-dom";

const TableCustomerDeletePage = ({isOpen, onClose, data}: TableCustomerDelete) => {
    const toast = useToast()
    const navigate = useNavigate();

    const [deleteUser, {isLoading: deleteUSerLoaidng}] = useDeleteTablecustomerMutation()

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
                title: `ລົບໂຕະ ${data.table_number} ສໍາເລັດ`,
                status: "success",
                duration: 3000,
                isClosable: true,
                position: "bottom-right",
            });
            onClose();
        }
    };
    return (
        <ModalsSection text={'Delete'}
                       name={`${data.table_number}`}
                       isOpen={isOpen}
                       onClose={onClose}
                       isLoading={deleteUSerLoaidng}
                       textLoading={'Deleting'}
                       onClick={handleDelete}/>
    )
}
export default TableCustomerDeletePage

