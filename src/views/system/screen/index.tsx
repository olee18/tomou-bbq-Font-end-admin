import {useEffect} from 'react';
import {AbsoluteCenter, Box, Card, CardBody, Spinner} from "@chakra-ui/react";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {CardScreenHeight} from "@utils/constant/height.ts";
import {GetCookie} from "src/utils/function/set_cookie.ts";
import {useNavigate} from "react-router-dom";
import {BgBodyColor, TextBodyColor, TextBodySize} from "@utils/constant/body";
import {BgButtonMainColor} from "@utils/constant/button";
import environment from "@environment/environment.ts";

const ScreenPage = () => {
    const navigateTo = useNavigate();
    const rounded = useSelector((state: RootState) => state.rounded.rounded);
    const accessToken = GetCookie(environment.VITE_WEB_HEADER_NAME as string);

    useEffect(() => {
        const hasReloaded = sessionStorage.getItem('hasReloaded');

        if (!hasReloaded) {
            sessionStorage.setItem('hasReloaded', 'true');
            window.location.reload();
        } else {
            if (accessToken === undefined) {
                navigateTo("/auth-sign-in");
            } else {
                navigateTo("/dashboard");
            }
        }
    }, [accessToken, navigateTo]);

    return (
        <Card roundedTop={rounded.card}
              roundedBottom={'none'}
              fontSize={TextBodySize()}
              color={TextBodyColor()}
              bg={BgBodyColor()}
              height={CardScreenHeight()}>
            <CardBody overflowY={'auto'} p={0}>
                <Box position='relative' h={CardScreenHeight()}>
                    <AbsoluteCenter>
                        <Spinner
                            thickness='8px'
                            speed='0.65s'
                            emptyColor='gray.200'
                            color={BgButtonMainColor()}
                            size={'xl'}
                        />
                    </AbsoluteCenter>
                </Box>
            </CardBody>
        </Card>
    );
}

export default ScreenPage;
