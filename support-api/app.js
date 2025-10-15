import express from "express";
import cors from "cors";
import tasksRouter from "./routes/tasks.js";
import dateCalculatorRouter from "./routes/dates.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();
const PORT = 3000;

app.use(cors()); 
app.use(express.json());
app.use("/tasks", tasksRouter);
app.use("/date-calculator", dateCalculatorRouter);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
