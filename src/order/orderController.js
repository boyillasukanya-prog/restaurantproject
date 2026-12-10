
import{
    getAllOrdersWithDetails,
    getOrderById,
    createOrderTransaction
} from './orderModel.js';

export const fetchOrders = async (req, res,next) => {   
    try {
        const orders = await getAllOrdersWithDetails();
        res.status(200).json({success: true, count: orders.length, data: orders});
    } catch (error) {
        next(error);
    }
};  
export const fetchOrderById = async (req, res, next) => {
    try {
        const order = await getOrderById(req.params.id);
        if (!order) {
            return res.status(404).json({success: false, message: 'Order not found'});
        }
        res.status(200).json({success: true, data: order});
    } catch (error) {
        next(error);
    }
};
export const placeOrder = async (req, res, next) => {
    try {
        const { user_id, table_id, status, items } = req.body;
        if (!user_id || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'user_id and non-empty items are required'
            });
        }
        const createdOrder= await createOrderTransaction({ user_id, table_id, status, items });
        res.status(201).json({success: true, message: 'Order placed successfully', orderId: createdOrder.orderId});     
    } catch (error) {
        next(error);
    }
};  