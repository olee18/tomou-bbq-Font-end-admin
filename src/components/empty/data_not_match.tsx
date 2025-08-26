import {Center, Text} from "@chakra-ui/react";

export const DataNotMatchPage = () => {
    return (
        <Center h={'80vh'}>
            <Text fontWeight={'bold'} fontSize={"40px"}>
                <span style={{color: "red", paddingRight: "30px"}}>Opp!</span>
                Data not match
            </Text>
        </Center>
    );
};