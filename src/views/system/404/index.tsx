import {Box, Card, CardBody, CardHeader, Text} from "@chakra-ui/react";
import {CardScreenHeight} from "@utils/constant/height.ts";
import FramerMotionAppear from "@components/animation/appear.tsx";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {BgBodyColor, TextBodyColor, TextBodySize, TextBodyTitleSize} from "@utils/constant/body";

const PageNotFound = () => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <Card roundedTop={rounded.card}
              roundedBottom={'none'}
              fontSize={TextBodySize()}
              color={TextBodyColor()}
              bg={BgBodyColor()}
              height={CardScreenHeight()}>

            <CardHeader fontSize={TextBodyTitleSize()}>
                <Box textAlign={'center'}>
                    <Text fontSize={{
                        base: '30',
                        md: '40',
                        lg: '45',
                        xl: '50',
                        "2xl": '60'
                    }}>Uh-Oh...</Text>
                    <Text>
                        The page you are looking for may have been moved, deleted or possibly never existed.
                    </Text>
                </Box>
            </CardHeader>
            <CardBody overflowY={'auto'}
                      fontSize={{base: '120px', md: '200px', lg: '300px', xl: '3500px', "2xl": '400px'}}>
                <Box textAlign={'center'}>
                    <FramerMotionAppear>
                        <Text>
                            404
                        </Text>
                    </FramerMotionAppear>
                </Box>
            </CardBody>
        </Card>
    )
}
export default PageNotFound