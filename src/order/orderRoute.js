
import {Router } from "express";
import { fetchOrders, placeOrder, fetchOrderById } from "./orderController.js";

const router = Router();

router.get('/', fetchOrders);
router.post('/', placeOrder);
router.get('/:id', fetchOrderById);

export default router;