import express from "express";
import cors from "cors";

import menuRoutes from "./routes/menuRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import userRoutes from "./routes/authRoutes.js";

const PORT = process.env.PORT || 5000;

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("🚀 BuildKhana Backend Running on live");
});

app.listen(PORT, ()=>{
    console.log(`server is running on http://localhost:${PORT}`)
})