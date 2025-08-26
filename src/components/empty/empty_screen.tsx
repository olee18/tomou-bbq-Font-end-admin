import {Center, Icon, Text} from "@chakra-ui/react";
import {motion} from "framer-motion";
import {FaFolderOpen} from "react-icons/fa";
import {BgButtonMainColor} from "@utils/constant/button";

const MotionText = motion(Text);
const MotionBox = motion.div;

interface EmptyScreenPageProps {
    message?: string;
}

const EmptyScreenPage = ({message = "Data Empty"}: EmptyScreenPageProps) => {
    return (
        <MotionBox
            animate={{y: [0, -30, 0]}}
            transition={{repeat: Infinity, duration: 2, ease: "easeInOut"}}
        >
            <Center height="85vh" flexDirection="column">
                <Icon
                    fontSize={{
                        base: "50px",
                        md: "55px",
                        lg: "60px"
                    }}
                    color={BgButtonMainColor()}
                    as={FaFolderOpen}
                />
                <MotionText
                    initial={{opacity: 0, y: -20}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.5, ease: "easeOut"}}
                    color={BgButtonMainColor()}
                    fontSize="lg"
                    mt={2}
                >
                    {message}
                </MotionText>
            </Center>
        </MotionBox>
    );
};

export default EmptyScreenPage;
