import {BgBodyColor, TextBodyColor, TextBodySize} from "@utils/constant/body";
import {Button, Card, CardBody, CardFooter, CardHeader, Stack, Text} from "@chakra-ui/react";
import FramerMotionAppear from "@components/animation/appear.tsx";
import {
    BgButtonMainColor,
    BgButtonMainHoverColor,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";
import FramerMotionClick from "@components/animation/on_click.tsx";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {AuthCardProps} from "@views/auth/interface/index.ts";

const AuthCardSection = ({title, subtitle, children, onClick, isLoading, textLoading}: AuthCardProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)

    return (
        <Card w={{base: '90%', md: '40%', lg: '30%', xl: '20%'}}
              boxShadow={'md'}
              bg={BgBodyColor()}
              color={TextBodyColor()}
              fontSize={TextBodySize()}
              rounded={rounded.card}>
            <CardHeader>
                <FramerMotionAppear>
                    <Text fontSize={{base: '40', md: '50'}}>
                        {title}
                    </Text>
                </FramerMotionAppear>
                <Text mt={2}
                      color={TextBodyColor()}
                      fontSize={TextBodySize()}>
                    {subtitle}
                </Text>
            </CardHeader>
            <CardBody py={'10'}>
                <Stack spacing={4}>
                    {children}
                </Stack>
            </CardBody>
            <CardFooter p={'1'}
                        bg={BgButtonMainColor()}
                        color={TextButtonMainColor()}
                        _hover={{
                            bg: BgButtonMainHoverColor(),
                            color: TextButtonMainHoverColor()
                        }}
                        roundedBottom={rounded.card}>
                <Button w={'full'}
                        rounded={'none'}
                        isLoading={isLoading}
                        loadingText={textLoading}
                        bg={'unset'}
                        onClick={onClick}
                        color={TextButtonMainColor()}
                        _hover={{
                            bg: 'unset'
                        }}>
                    <FramerMotionClick>
                        <Text fontSize={'17px'}>
                            LOGIN TOMOUBBQ
                        </Text>
                    </FramerMotionClick>
                </Button>
            </CardFooter>
        </Card>
    )
}
export default AuthCardSection