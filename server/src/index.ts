import "dotenv/config"
import cors from 'cors'
import express from "express";
import usersRouter from "./router/users.js";
import jobsRouter from "./router/jobs.js";
import authRouter from './router/auth.js'
import {authMiddleWare} from '../middleware/authMiddleware.js'
import { db } from "./db/index.js";
import { users } from "./db/schema.js";


console.log("TEST_VAR:", process.env.TEST_VAR);


console.log("DATABASE_URL:", process.env.DATABASE_URL);
console.log("JWT_SECRET:", process.env.JWT_SECRET);




const app = express();

app.use(cors())
const port = 3000;

app.use(express.json());

console.log("DATABASE_URL:", process.env.DATABASE_URL);

app.use("/users", usersRouter);
app.use("/jobs", authMiddleWare, jobsRouter);
app.use("/auth", authRouter)

app.listen(port, async () => {
  console.log("Server running on port 3000");
  
  try {
    const result = await db.select().from(users).limit(1);
    console.log("Database connection works! Users:", result);
  } catch (err) {
    console.error("Database connection FAILED:", err);
  }
});
