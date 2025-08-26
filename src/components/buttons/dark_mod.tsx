// Chakra Imports
import {Button, Icon, useColorMode} from '@chakra-ui/react';
// Custom Icons
import {IoMdMoon, IoMdSunny} from 'react-icons/io';
import {ToolLipT} from "../toolip";
import {IconBodyTitleSize} from "@utils/constant/body";
import {
    BgButtonMainColor,
    BgButtonMainHoverColor,
    TextButtonMainColor,
    TextButtonMainHoverColor
} from "@utils/constant/button";

export default function FixedDarkMode() {
    const {colorMode, toggleColorMode} = useColorMode();
    return (
        <ToolLipT text={'Dark Mode'}>
            <Button
                h='50px'
                w='50px'
                bg={BgButtonMainColor()}
                color={TextButtonMainColor()}
                _hover={{
                    bg: BgButtonMainHoverColor(),
                    color: TextButtonMainHoverColor(),
                }}
                zIndex='99'
                position='fixed'
                variant='no-effects'
                left={document.documentElement.dir === 'rtl' ? '35px' : ''}
                right={document.documentElement.dir === 'rtl' ? '' : '35px'}
                bottom='30px'
                rounded={'full'}
                onClick={toggleColorMode}
                display='flex'
                p='0px'
                alignItems='center'
                justifyContent='center'>
                <Icon fontSize={IconBodyTitleSize()}
                      h='24px'
                      w='24px'
                      color={TextButtonMainColor()}
                      as={colorMode === 'light' ? IoMdMoon : IoMdSunny}/>
            </Button>
        </ToolLipT>
    );
}
