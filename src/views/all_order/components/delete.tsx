import ModalsSection from "@components/modals/delete.tsx";
import {IAll_orderDelete} from "@views/all_order/interface/props.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {useToast} from "@chakra-ui/react";
import {useNavigate} from "react-router-dom";
import {useDeleteorderItemsMutation} from "@stores/services/user.ts";

const All_orderDeletePage = ({isOpen, onClose, data}: IAll_orderDelete) => {

    const toast = useToast()
    const navigate = useNavigate();
    const [deleteOrderitem, {isLoading: deleteUSerLoaidng}] = useDeleteorderItemsMutation()
    const handleDelete = async () => {
        const {data: res, error: err}: any = await deleteOrderitem({
            id: Number(data?.id)
        });

        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Delete Order", err);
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
export default All_orderDeletePage

