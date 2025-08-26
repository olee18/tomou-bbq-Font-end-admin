import {Input, InputGroup, useToast} from "@chakra-ui/react";
import DrawerSection from "@components/drawers";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {useEffect, useState} from "react";
import {checkErrorResponse} from "@responses/response.ts";
import {useNavigate} from "react-router-dom";
import {BorderSize} from "@utils/constant/border";
import {BgButtonMainColor} from "@utils/constant/button";
import {useUpdateBillHistoryMutation} from "@stores/services/user.ts";
import {ItemBill_history} from "@views/bill_history/mock";
import {IBill_historyData, ItemBillData} from "@views/bill_history/interface/model.ts";
import {IBill_historyUpdate} from "@views/bill_history/interface/props.ts";

const BillHistoryUpdatePage = ({isOpen, onClose, data}: IBill_historyUpdate) => {
    const [dataSet, setDataSet] = useState<IBill_historyData>(ItemBill_history);
    const toast = useToast();
    const navigate = useNavigate();
    const rounded = useSelector((state: RootState) => state.rounded.rounded);

    const [updateBillHistory, {isLoading: updateBillHistoryLoading}] =
        useUpdateBillHistoryMutation();

    // Populate form with passed data
    useEffect(() => {
        if (data) {
            setDataSet({...data});
        }
    }, [data]);

    // Handle general field changes (table number, adults, children)
    const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = event.target;
        const parsedValue = ["adults", "children", "total_customer"].includes(name)
            ? Number(value)
            : value;

        setDataSet((prev) => ({
            ...prev,
            [name]: parsedValue,
        }));
    };

    // Handle changes in food items (name, quantity, price)
    const handleItemChange = (
        index: number,
        field: string,
        value: string | number
    ) => {
        setDataSet((prev) => {
            const updatedItems = prev.items.map((item, i) => {
                if (i === index) {
                    const updatedItem = {
                        ...item,
                        [field]: field === "name" ? value : Number(value),
                    };

                    // Recalculate total price if quantity or price changes
                    if (field === "quantity" || field === "price") {
                        updatedItem.total_price = updatedItem.quantity * updatedItem.price;
                    }

                    return updatedItem;
                }
                return item;
            });

            return {
                ...prev,
                items: updatedItems,
            };
        });
    };

    // Handle form submission
    const handleUpdate = async () => {
        if (!dataSet.id) {
            toast({
                title: "Sorry",
                description: "Bill ID not found",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
            return;
        }

        try {
            await updateBillHistory(dataSet).unwrap();
            toast({
                title: `Updated bill for Table ${dataSet.table_number}`,
                description: "Data has been saved successfully",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
            onClose();
        } catch (err: any) {
            checkErrorResponse(toast, navigate, "Update Bill", err);
        }
    };

    return (
        <DrawerSection
            title="Update Bilss"
            isLoading={updateBillHistoryLoading}
            textLoading="Saving..."
            text="Save"
            onClick={handleUpdate}
            isOpen={isOpen}
            onClose={onClose}
        >
            {/* Table Number */}
            <InputGroup mt={2}>
                <Input
                    name="table_number"
                    value={dataSet.table_number}
                    type="text"
                    placeholder="Table Number"
                    onChange={handleOnChange}
                    border={BorderSize()}
                    borderColor={BgButtonMainColor()}
                    rounded={rounded.button}
                />
            </InputGroup>

            {/* Number of Adults */}
            <InputGroup mt={2}>
                <Input
                    name="adults"
                    value={dataSet.adults}
                    type="number"
                    placeholder="Adults"
                    onChange={handleOnChange}
                    border={BorderSize()}
                    borderColor={BgButtonMainColor()}
                    rounded={rounded.button}
                />
            </InputGroup>

            {/* Number of Children */}
            <InputGroup mt={2}>
                <Input
                    name="children"
                    value={dataSet.children}
                    type="number"
                    placeholder="Children"
                    onChange={handleOnChange}
                    border={BorderSize()}
                    borderColor={BgButtonMainColor()}
                    rounded={rounded.button}
                />
            </InputGroup>

            {/* Food Items List */}
            {dataSet.items.map((item: ItemBillData, index: number) => (
                <InputGroup
                    key={index}
                    mt={3}
                    display="flex"
                    gap={2}
                    alignItems="center"
                >
                    {/* Food Name */}
                    <Input
                        value={item.name}
                        placeholder="Food Name"
                        onChange={(e) => handleItemChange(index, "name", e.target.value)}
                        border={BorderSize()}
                        borderColor={BgButtonMainColor()}
                        rounded={rounded.button}
                        flex="1"
                    />

                    {/* Quantity */}
                    <Input
                        value={item.quantity}
                        type="number"
                        placeholder="Qty"
                        onChange={(e) => handleItemChange(index, "quantity", e.target.value)}
                        border={BorderSize()}
                        borderColor={BgButtonMainColor()}
                        rounded={rounded.button}
                        w="80px"
                    />
                </InputGroup>
            ))}
        </DrawerSection>
    );
};

export default BillHistoryUpdatePage;