import CardLayout from "@components/cards/card-layout.tsx";
import {Box, Card, CardBody, SimpleGrid, Spinner, Text, useToast} from "@chakra-ui/react";
import {TextBodyColor} from "@utils/constant/body";
import OrderTablePage from "@views/order/components/table.tsx";
import {useSelector} from "react-redux";
import {RootState} from "@stores/index.ts";
import {getDashboardCards, ItemOrderHeaderTable} from "@views/order/mock";
import {checkErrorResponse} from "@responses/response.ts";
import {convertToErrorResponse} from "@utils/convertErrors.ts";
import {useGetOrderQuery} from "@stores/services/user.ts";
import {useNavigate} from "react-router-dom";
import {useEffect} from "react";

const Dashboard = () => {
    const toast = useToast();
    const navigate = useNavigate();
    const rounded = useSelector((state: RootState) => state.rounded.rounded);
    const {
        data: OrderDashBoardData,
        isSuccess: OrderDashBoardSuccess,
        isError: OrderDashBoardIsError,
        isLoading: OrderDashBoardLoading,
        error: OrderDashBoardError,
    } = useGetOrderQuery({});

    useEffect(() => {
    }, [OrderDashBoardSuccess, OrderDashBoardData]);

    useEffect(() => {
        if (OrderDashBoardIsError) {
            checkErrorResponse(toast, navigate, `DashBoard`, convertToErrorResponse(OrderDashBoardIsError));
        }
    }, [OrderDashBoardIsError, OrderDashBoardError]);

    const orders = OrderDashBoardData?.data ?? [];
    const cards = getDashboardCards(orders);
    return (
        <CardLayout>
            <SimpleGrid py={2} px={2} columns={{base: 1, md: 3}} spacing={2}>
                {cards.map((item, idx) => (
                    <Card
                        key={idx}
                        p={5}
                        rounded={rounded.button}

                        backdropFilter="blur(14px)"
                        border="1px solid rgba(255, 255, 255, 0.25)"
                        boxShadow="0 8px 32px rgba(31, 38, 135, 0.2)"
                        bg="rgba(255, 255, 255, 0.12)"
                        _hover={{
                            transform: "translateY(-4px)",

                        }}
                    >
                        <Box display="flex" justifyContent="space-between" alignItems="center">
                            <Box display="flex" alignItems="center" gap={3}>
                                <Box
                                    bg="rgba(255, 255, 255, 0.2)"
                                    p={2}
                                    borderRadius="full"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                    backdropFilter="blur(6px)"
                                    boxShadow="0 2px 6px rgba(255,255,255,0.1)"
                                >
                                    <item.icon size={20} color="#F37199"/>
                                </Box>
                                <Text fontWeight="semibold" fontSize="lg" color={TextBodyColor()}>
                                    {item.label}
                                </Text>
                            </Box>
                            <Text fontSize="2xl" fontWeight="bold" color={TextBodyColor()}>
                                {item.value}
                            </Text>
                        </Box>
                    </Card>
                ))}
            </SimpleGrid>
            <CardBody overflowY="auto" p={0} color={TextBodyColor()}>
                <Box textAlign="center">
                    {OrderDashBoardLoading ? (
                        <Spinner/>
                    ) : (
                        <OrderTablePage header={ItemOrderHeaderTable} data={orders}/>
                    )}
                </Box>
            </CardBody>
        </CardLayout>
    );
};
export default Dashboard;
