import ModalsSection from "@components/modals/delete.tsx";
import {IAll_billsDelete} from "@views/all_bills/interface/props.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {useDeleteBillsItemMutation} from "@stores/services/user.ts";
import {useNavigate} from "react-router-dom";
import {useToast} from "@chakra-ui/react";

const All_billsDeletePage = ({isOpen, onClose, data}: IAll_billsDelete) => {
    const toast = useToast()
    const navigate = useNavigate();
    const [deleteBillsitem, {isLoading: deleteUSerLoaidng}] = useDeleteBillsItemMutation()
    const handleDelete = async () => {
        const {data: res, error: err}: any = await deleteBillsitem({
            id: Number(data?.id)
        });

        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Delete Order", err);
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
export default All_billsDeletePage

