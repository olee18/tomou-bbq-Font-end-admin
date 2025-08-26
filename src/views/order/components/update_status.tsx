import {IOrderUpdates} from "@views/order/interface/props.ts";
import ModalsUpdateSection from "@components/modals/update_status.tsx";
import {useToast} from "@chakra-ui/react";
import {useNavigate} from "react-router-dom";
import {useUpdateOrdersMutation} from "@stores/services/user.ts";
import {checkErrorResponse} from "@responses/response.ts";

const OrderUpdatesPage = ({isOpen, onClose, data}: IOrderUpdates) => {
    const toast = useToast()
    const navigate = useNavigate();

    const [updateOrder, {isLoading: UpdateOrderLoaidng}] = useUpdateOrdersMutation()

    const handleUpdate = async () => {
        const {data: res, error: err}: any = await updateOrder({
            id: Number(data?.id)
        });

        if (err !== undefined) {
            checkErrorResponse(toast, navigate, "Update Menu_Status", err);
            return;
        }
        if (res !== undefined) {
            toast({
                title: `ຈັດຕຽມອາຫານໂຕະ${data.table_number} ສໍາເລັດແລ້ວ`,
                status: "success",
                duration: 3000,
                isClosable: true,
            });
            onClose();
        }
    };

    return (
        <ModalsUpdateSection
            text={'Update'}
            name={data.table_number}
            isOpen={isOpen}
            onClose={onClose}
            isLoading={UpdateOrderLoaidng}
            onClick={handleUpdate}
            textLoading="Loading..."
        />
    )
}
export default OrderUpdatesPage

