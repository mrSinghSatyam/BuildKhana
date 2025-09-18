import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
    itemName: String,
    price: Number,
    available: {type: Boolean, default: true}
});



export default mongoose.model("Menu", menuSchema);