import {
    Box,
    Card,
    CardBody,
    CardHeader,
    Slider,
    SliderFilledTrack,
    SliderMark,
    SliderThumb,
    SliderTrack,
    Text,
    Tooltip
} from "@chakra-ui/react";
import {useState} from "react";
import {GetCookie} from "src/utils/function/set_cookie.ts";
import {useDispatch, useSelector} from "react-redux";
import {fetch_rounded} from "../../../stores/feature/rounded.ts";
import {RootState} from "../../../stores";
import {CheckBoxColor, TextBodyColor, TextBodySize, TextBodyTitleSize} from "../../../utils/constant/body";

const RoundedSection = () => {
    const dispatch = useDispatch();
    const cookieValue = GetCookie('round_btn');
    const initialValue = cookieValue !== undefined ? parseInt(cookieValue) : 0;
    const [sliderValue, setSliderValue] = useState(initialValue);
    const [showTooltip, setShowTooltip] = useState(false);
    const rounded = useSelector((state: RootState) => state.rounded.rounded)

    const handleRounded = (value: number) => {
        setSliderValue(value)
        const rounded = value <= 0 ? 0 : 5;
        dispatch(fetch_rounded({
            button: value.toString(),
            card: (value + rounded).toString(),
        }));
    };
    return (
        <Card bg={'none'} rounded={'none'} color={TextBodyColor()} fontSize={TextBodySize()}>
            <CardHeader h={'10px'}
                        fontSize={TextBodyTitleSize()}
                        fontWeight={'bold'}>
                <Text>Rounded Using ( {rounded.button} px)</Text>
            </CardHeader>
            <CardBody p={'40px'}>
                <Box textAlign={'center'}>
                    <Slider
                        id='slider'
                        defaultValue={parseInt(rounded.button)}
                        min={0}
                        max={15}
                        colorScheme={CheckBoxColor()}
                        onChange={(v) => handleRounded(v)}
                        onMouseEnter={() => setShowTooltip(true)}
                        onMouseLeave={() => setShowTooltip(false)}
                    >
                        <SliderMark value={0} mt='1' ml='-2.5' fontSize='lg'>
                            0px
                        </SliderMark>
                        <SliderMark value={5} mt='1' ml='-2.5' fontSize='lg'>
                            5px
                        </SliderMark>
                        <SliderMark value={10} mt='1' ml='-2.5' fontSize='lg'>
                            10px
                        </SliderMark>
                        <SliderMark value={15} mt='1' ml='-2.5' fontSize='lg'>
                            15px
                        </SliderMark>
                        <SliderTrack>
                            <SliderFilledTrack/>
                        </SliderTrack>
                        <Tooltip
                            hasArrow
                            rounded={rounded.button}
                            placement='top'
                            isOpen={showTooltip}
                            label={`${sliderValue}px`}
                        >
                            <SliderThumb/>
                        </Tooltip>
                    </Slider>
                </Box>
            </CardBody>
        </Card>
    )
}
export default RoundedSection