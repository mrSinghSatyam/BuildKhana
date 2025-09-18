import express from "express";
import { getMenu, addMenuItem, updateMenuItem, deleteMenuItem } from "../controllers/menuControllers.js";

const router = express.Router();

// Routes for menu
router.get("/", getMenu);             
router.post("/", addMenuItem);        
router.put("/:id", updateMenuItem);   
router.delete("/:id", deleteMenuItem); 

export default router;
