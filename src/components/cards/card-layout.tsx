import {Card} from "@chakra-ui/react";
import {useSelector} from "react-redux";
import {RootState} from "../../stores";
import {BgBodyColor} from "@utils/constant/body";
import {CardScreenHeight} from "@utils/constant/height.ts";
import {CardLayoutProps} from "@models/funtion.ts";

const CardLayout = ({children}: CardLayoutProps) => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)


    return (
        <Card roundedTop={rounded.card}
              roundedBottom={'none'}
              bg={BgBodyColor()}
              height={CardScreenHeight()}>

            {/*=================Start Body Section=================*/}
            {children}
            {/*=================End Body Section=================*/}
        </Card>
    )
}
export default CardLayout