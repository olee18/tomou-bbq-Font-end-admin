import {Box, Center, Spinner} from "@chakra-ui/react";
import {SpinnerSize, SpinnerSpeed, SpinnerThickSize} from "@utils/constant/spinner";
import {BgButtonMainColor} from "@utils/constant/button";

const LoadingScreenCardPage = () => {
    return (
        <Box bg={"none"}>
            <Center h={'40vh'}>
                <Spinner
                    thickness={SpinnerThickSize()}
                    speed={SpinnerSpeed()}
                    color={BgButtonMainColor()}
                    size={SpinnerSize()}
                />
            </Center>
        </Box>
    )
}
export default LoadingScreenCardPage;