import {Flex, HStack, IconButton} from "@chakra-ui/react";
import {FiMenu} from "react-icons/fi";
import {NavbarProps} from "@models/funtion.ts";
import BreadcrumbSection from "./breadcrumb";
import ProfileSection from "./profile";
import {BgNavigationColor, IconNavigationSize, TextNavigationColor} from "@utils/constant/navigation";


const Navbar = ({onOpen}: NavbarProps) => {

    return (
        <Flex
            position="fixed"
            top="0"
            left="0"
            right="0"
            zIndex="999"
            ml={{base: 0, md: 60}}
            px={{base: 4, md: 4}}
            height="50px"
            alignItems="center"
            bg={BgNavigationColor()}
            color={TextNavigationColor()}
            justifyContent={'space-between'}>
            <IconButton
                fontSize={IconNavigationSize()}
                display={{base: 'flex', md: 'none'}}
                onClick={onOpen}
                variant="outline"
                aria-label="open menu"
                icon={<FiMenu/>}
            />
            <BreadcrumbSection/>
            <HStack spacing={{base: '0', md: '6'}}>
                {/*Dark Mode*/}
                {/*<DarkModeSection/>*/}
                <Flex alignItems={'center'}>
                    {/*Profile*/}
                    <ProfileSection/>
                </Flex>
            </HStack>
        </Flex>
    )
}
export default Navbar