import {Center} from "@chakra-ui/react";
import FixedDarkMode from "@components/buttons/dark_mod.tsx";
import SignInPage from "@views/auth/sign-in.tsx";
import {TextBodyColor, TextBodySize} from "@utils/constant/body";
import {BgBackMainColor} from "@utils/constant/navigation";
import {MainAuthScreenHeight} from "@utils/constant/height.ts";

const AuthLayout = () => {

    return (
        <Center bg={BgBackMainColor()}
                position="fixed"
                top={0}
                right={0}
                bottom={0}
                left={0}
                overflow="auto"
                height={MainAuthScreenHeight()}
                fontSize={TextBodySize()}
                color={TextBodyColor()}
                textAlign={'center'}>
            {/*Sign In Page*/}
            <SignInPage/>
            {/*Fixed Dark Mode*/}
            <FixedDarkMode/>
        </Center>
    )
}
export default AuthLayout