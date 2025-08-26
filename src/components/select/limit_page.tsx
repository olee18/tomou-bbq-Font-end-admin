import {limitPageInterfaceProp, paginateInterfaceData} from "@models/funtion.ts";
import {Select} from "@chakra-ui/react";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";

const SelectLimit = ({value, data, onClick}: limitPageInterfaceProp) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded);
    return (
        <Select
            size="sm"
            rounded={rounded.button}
            value={value}
            border="none"
            boxShadow="none"
            _hover={{
                border: "none",
                boxShadow: "none",
            }}
            _active={{
                border: "none",
                boxShadow: "none",
            }}
            onChange={(e) => onClick(e.target.value)}>
            {data?.map((item: paginateInterfaceData, key: number) => (
                <option key={key} value={item.value}>
                    {item.name}
                </option>
            ))}
        </Select>
    );
};
export default SelectLimit;