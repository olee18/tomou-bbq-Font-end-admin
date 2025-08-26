import {Box, Card, CardBody, CardHeader, Flex, SimpleGrid, Text, useColorMode} from "@chakra-ui/react";
import {useSelector} from "react-redux";
import {RootState} from "../../../stores";
import {TextBodyColor, TextBodyTitleSize} from "../../../utils/constant/body";
import {GiCheckMark} from "react-icons/gi";
import {BgButtonMainColor} from "../../../utils/constant/button";
import FramerMotionClick from "@components/animation/on_click.tsx";

const ThemeModeSection = () => {
    const {colorMode, setColorMode} = useColorMode();
    const rounded = useSelector((state: RootState) => state.rounded.rounded)

    return (
        <Card bg={'none'}
              color={TextBodyColor()}
              fontSize={TextBodyTitleSize()}
              rounded={'none'}>
            <CardHeader h={'10px'}
                        fontSize={TextBodyTitleSize()}
                        fontWeight={'bold'}>
                <Text>Theme Using ( {colorMode} )</Text>
            </CardHeader>
            <CardBody p={'0'}>
                <Box textAlign={'center'}>
                    <SimpleGrid columns={{base: 1, md: 2, lg: 3, xl: 4}} spacing={'20px'} p={'20px'}>
                        <Box h={'auto'} justifyContent={'center'}>
                            <FramerMotionClick>
                                <Card rounded={rounded.card}
                                      cursor={'pointer'}
                                      onClick={() => setColorMode('light')}
                                      p={10}
                                      bg={BgButtonMainColor()}
                                      pb={0}
                                      pr={0}>
                                    <CardBody bg={'gray.200'}
                                              p={20}
                                              rounded={'none'}
                                              roundedTopLeft={rounded.card}
                                              roundedBottomRight={rounded.card}>
                                        <Flex justifyContent={'space-between'}
                                              fontWeight={'bold'}
                                              color={'black'}>
                                            <Text fontSize={TextBodyTitleSize()}>
                                                Light
                                            </Text>
                                            {colorMode === 'light' ? (<GiCheckMark/>) : <></>}
                                        </Flex>
                                    </CardBody>
                                </Card>
                            </FramerMotionClick>
                        </Box>
                        <Box h={'auto'} justifyContent={'center'}>
                            <FramerMotionClick>
                                <Card rounded={rounded.card}
                                      cursor={'pointer'}
                                      onClick={() => setColorMode('dark')}
                                      bg={BgButtonMainColor()}
                                      p={10}
                                      pb={0}
                                      pr={0}>
                                    <CardBody bg={'gray.700'}
                                              p={20}
                                              rounded={'none'}
                                              roundedTopLeft={rounded.card}
                                              roundedBottomRight={rounded.card}>
                                        <Flex justifyContent={'space-between'}
                                              fontWeight={'bold'}
                                              color={'white'}>
                                            <Text fontSize={TextBodyTitleSize()}>
                                                Dark
                                            </Text>
                                            {colorMode === 'dark' ? (<GiCheckMark/>) : <></>}
                                        </Flex>
                                    </CardBody>
                                </Card>
                            </FramerMotionClick>
                        </Box>
                    </SimpleGrid>
                </Box>
            </CardBody>
        </Card>
    )
}
export default ThemeModeSection