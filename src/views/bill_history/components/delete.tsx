import ModalsSection from "@components/modals/delete.tsx";
import {IBill_historyDelete} from "@views/bill_history/interface/props.ts";
import {useDeleteBillHistoryMutation} from "@stores/services/user.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {useToast} from "@chakra-ui/react";
import {useNavigate} from "react-router-dom";

const Bill_historyDeletePage = ({isOpen, onClose, data}: IBill_historyDelete) => {

    const toast = useToast()
    const navigate = useNavigate();

    const [deleteUser, {isLoading: deleteUSerLoaidng}] = useDeleteBillHistoryMutation()

    const handleDelete = async () => {
        const {data: res, error: err}: any = await deleteUser({
            id: Number(data?.id)
        });

        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Delete Bill-History", err);
            return;
        }
        if (res !== undefined) {
            toast({
                title: `ລົບ ${data.table_number} `,
                status: "success",
                duration: 3000,
                isClosable: true,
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
export default Bill_historyDeletePage

