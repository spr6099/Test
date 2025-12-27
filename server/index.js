import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import db from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();

const PORT = process.env.PORT;

app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

db();

app.use("/auth", authRouter);
app.use("/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("backend connected");
});

app.listen(PORT, () => {
  console.log(`backend connected on PORT ${PORT}`);
});
