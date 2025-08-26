import {Input, InputGroup, useToast} from "@chakra-ui/react";
import DrawerSection from "@components/drawers";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {useEffect, useState} from "react";
import {BorderSize} from "@utils/constant/border";
import {BgButtonMainColor} from "@utils/constant/button";
import {ItemTableCustomer} from "@views/table_customer/mock";
import {TableCustomerUpdate} from "@views/table_customer/interface/props.ts";
import {checkErrorResponse} from "@responses/response.ts";
import {useNavigate} from "react-router-dom";
import {useUpdateTableCustomerMutation} from "@stores/services/user.ts";

const TableCustomerUpdatePage = ({isOpen, onClose, data}: TableCustomerUpdate) => {
    {
        const toast = useToast();
        const navigate = useNavigate();

        const [dataSet, setDataSet] = useState(ItemTableCustomer)
        const {table_number, adults, children, total_customer, status} = dataSet

        const rounded = useSelector((state: RootState) => state.rounded.rounded);
        const [
            table_customerUpdate,
            {
                isLoading: table_customerUpdateLoading
            }
        ] = useUpdateTableCustomerMutation()
        const handleUpdate = async () => {
            console.log("Sending update with payload:", {
                id: parseInt(String(data?.id)),
                table_number,
                adults,
                total_customer,
                children,
                status,
            });
            const {data: res, error: err}: any = await table_customerUpdate({
                id: parseInt(String(data?.id)),
                table_number: table_number,
                adults: adults,
                total_customer: total_customer,
                children: children,
                status: status,
            })
            if (err !== undefined) {
                console.error("Update error:", err);
                checkErrorResponse(toast, navigate, `Update Menu`, err)
            }
            if (res !== undefined) {
                console.log("Update successful:", res);
                toast({
                    title: `ອັບເດດ${data.table_number} `,
                    status: "success",
                    duration: 3000,
                    isClosable: true,
                });
                onClose();
            }
        };
        const handleOnChange = (event: any) => {
            const {name, value} = event.target;
            const numericFields = ['adults', 'children', 'total_customer'];
            const newValue = numericFields.includes(name) ? Number(value) : value;

            console.log("Changed:", name, "to", newValue);

            setDataSet(prev => ({
                ...prev,
                [name]: newValue,
            }));
        };
        useEffect(() => {
            if (data?.id > 0) {
                setDataSet({
                    id: data?.id,
                    table_number: data?.table_number,
                    adults: data?.adults,
                    children: data?.children,
                    status: data?.status,
                    total_customer: data?.total_customer,
                    created_at: data?.created_at ?? '',
                    updated_at: data?.updated_at ?? '',
                });
                console.log("Loaded data into form:", data);
            }
        }, [data])

        return (
            <DrawerSection
                title={'Update Table Customer'}
                isLoading={table_customerUpdateLoading}
                textLoading={'Updating'}
                text={'Save'}
                onClick={handleUpdate}
                isOpen={isOpen}
                onClose={onClose}
            >
                <InputGroup>
                    <Input value={table_number}
                           name="table_number"
                           type='text'
                           border={BorderSize()}
                           borderColor={BgButtonMainColor()}
                           rounded={rounded.button}
                           placeholder='Enter  table_number'
                           onChange={handleOnChange}
                    />
                </InputGroup>
                <InputGroup>
                    <Input value={adults}
                           name="adults"
                           type="number"
                           border={BorderSize()}
                           borderColor={BgButtonMainColor()}
                           rounded={rounded.button}
                           placeholder="Enter number of adults"
                           onChange={handleOnChange}
                    />
                </InputGroup>
                <InputGroup>
                    <Input value={children}
                           name="children"
                           type="number"
                           border={BorderSize()}
                           borderColor={BgButtonMainColor()}
                           rounded={rounded.button}
                           placeholder="Enter number of children"
                           onChange={handleOnChange}
                    />
                </InputGroup>

            </DrawerSection>
        );
    }
}
export default TableCustomerUpdatePage;



