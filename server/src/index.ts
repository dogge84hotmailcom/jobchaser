import express from "express";
import usersRouter from "./router/users.js";
import jobsRouter from "./router/jobs.js";

const app = express();
const port = 3000;

app.use(express.json());

app.use("/users", usersRouter);
app.use("/jobs", jobsRouter);

app.listen(port, () => {
  console.log("Server running on port 3000");
});