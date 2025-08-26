import {Box, Card, Drawer, DrawerContent, useDisclosure} from "@chakra-ui/react";
import {MainScreenHeight} from "@utils/constant/height.ts";
import Navbar from "@components/navigation/app_bar";
import NavigationDraw from "@components/navigation/slide_bar";
import MainRouters from "@routers/main.tsx";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index";
import {BgBackMainColor, BgNavigationColor} from "@utils/constant/navigation";

const MainLayout = () => {
    const {isOpen, onOpen, onClose} = useDisclosure()
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    // Determine whether to display the NavigationDraw based on screen size
    return (
        <Box bg={BgNavigationColor()}
             position="fixed"
             top={0}
             right={0}
             bottom={0}
             left={0}
             overflow="auto">
            <Navbar onOpen={onOpen}/>
            <NavigationDraw onClose={() => onClose} display={{base: 'none', md: 'block'}}/>
            <Drawer
                isOpen={isOpen}
                placement="left"
                onClose={onClose}
                returnFocusOnClose={false}
                onOverlayClick={onClose}
                size="full">
                <DrawerContent>
                    <NavigationDraw onClose={onClose}/>
                </DrawerContent>
            </Drawer>
            <Box ml={{base: 0, md: 60}} p="1">
                <Card roundedTop={rounded.card}
                      roundedBottom={'none'}
                      p={'1'}
                      bg={BgBackMainColor()}
                      height={MainScreenHeight()}
                      mt='50px'>
                    <MainRouters/>
                </Card>
            </Box>
        </Box>
    )
}
export default MainLayout