import "dotenv/config";
import cors from 'cors'
import express from "express";
import usersRouter from "./router/users.js";
import jobsRouter from "./router/jobs.js";
import authRouter from './router/auth.js'
import {authMiddleWare} from '../middleware/authMiddleware.js'

const app = express();

app.use(cors())
const port = 3000;

app.use(express.json());



app.use("/users", usersRouter);
app.use("/jobs", authMiddleWare, jobsRouter);
app.use("/auth", authRouter)

app.listen(port, () => {
  console.log("Server running on port 3000");
});