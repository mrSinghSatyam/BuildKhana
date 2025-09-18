import mongoose, { model } from "mongoose";

const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    uniqueId: String
});

export default mongoose.model("User", userSchema);