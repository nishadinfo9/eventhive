import express from "express";
import globalErrorHandler from "./middleware/error.middleware";
import authRoute from "./modules/auth/auth.route";

const app = express();
app.use(express.json());
app.use(express.urlencoded());

app.use("/api/v1", authRoute);

//middleware
app.use(globalErrorHandler);

export default app;
