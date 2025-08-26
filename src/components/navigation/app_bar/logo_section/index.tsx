import {HStack, Image, Text} from "@chakra-ui/react";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {TextNavigationColor, TextNavigationSize} from "@utils/constant/navigation";
import {useNavigate} from "react-router-dom";
import Logo from "/public/tomou.png"
import FramerMotionClick from "@components/animation/on_click";


const LogoSection = () => {
    const navigate = useNavigate()
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    const handleHome = async () => {
        navigate("/dashboard")
    }

    return (
        <FramerMotionClick>
            <HStack cursor={'pointer'}
                    onClick={handleHome}
                    fontSize={TextNavigationSize()}
                    fontFamily="monospace"
                    color={TextNavigationColor()}
                    px={'15px'}
                    py={'7px'}
                    mt={'10px'}
                    fontWeight={'bold'}
                    style={{textTransform: 'uppercase'}}
                    roundedRight={rounded.card}>
                <Image w={{base: "10%", md: "25%"}} src={Logo} alt={'image'}/>
                <Text textTransform={'capitalize'}>
                    TOMOU ADMIN
                </Text>
            </HStack>
        </FramerMotionClick>
    )
}
export default LogoSection
