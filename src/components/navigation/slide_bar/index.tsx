import {Box, CloseButton, Flex} from "@chakra-ui/react";
import {SidebarProps} from "@models/funtion.ts";
import LogoSection from "@components/navigation/app_bar/logo_section";
import GroupMenuSection from "@components/navigation/slide_bar/group";
import {BgNavigationColor, TextNavigationColor} from "@utils/constant/navigation";


const NavigationDraw = ({onClose}: SidebarProps) => {
    return (
        <Box
            boxShadow={'none'}
            bg={BgNavigationColor()}
            color={TextNavigationColor()}
            w={{base: 'full', md: 60}}
            pos="fixed"
            h="full">
            <Flex h="50"
                  onClick={onClose}
                  alignItems="center"
                  justifyContent="space-between">
                <Box>
                    {/*Logo*/}
                    <LogoSection/>
                </Box>
                {/*Close drawer*/}
                <CloseButton display={{base: 'flex', md: 'none'}} onClick={onClose}/>
            </Flex>
            {/*Menu Section*/}
            <GroupMenuSection onClose={onClose}/>
        </Box>
    )
}
export default NavigationDraw