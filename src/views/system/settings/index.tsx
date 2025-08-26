import {Card, CardBody, CardFooter} from "@chakra-ui/react";
import {CardScreenHeight} from "@utils/constant/height.ts";
import Dividers from "@components/divider";
import RoundedSection from "@components/settings/rounded";
import ThemeModeSection from "@components/settings/theme";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {BgBodyColor, TextBodyColor, TextBodySize} from "@utils/constant/body";

const Settings = () => {
    const rounded = useSelector((state: RootState) => state.rounded.rounded)
    return (
        <Card roundedTop={rounded.card}
              roundedBottom={'none'}
              color={TextBodyColor()}
              fontSize={TextBodySize()}
              bg={BgBodyColor()}
              height={CardScreenHeight()}>
            <CardBody overflowY={'auto'} p={0}>
                {/*Theme*/}
                <ThemeModeSection/>
                {/*Rounded*/}
                <RoundedSection/>

            </CardBody>
            <Dividers/>
            <CardFooter p={'2'}>

            </CardFooter>
        </Card>
    )
}
export default Settings