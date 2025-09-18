import express from "express";
import {
  getOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  deleteOrder,
} from "../controllers/orderControllers.js";

const router = express.Router();

// Order routes
router.get("/", getOrders);              // Get all orders
router.get("/:id", getOrderById);        // Get order by ID
router.post("/", createOrder);           // Create new order
router.put("/:id", updateOrderStatus);   // Update order status
router.delete("/:id", deleteOrder);      // Delete order

export default router;
