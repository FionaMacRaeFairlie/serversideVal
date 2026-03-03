// app.js
import express from "express";
import userRouter from "./routes/users.js";

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.use("/api", userRouter);

export default app;
