import express from "express";
import "dotenv/config";
import connectDB from "./db/db.js";
import userRoute from "./routes/user.route.js";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());

const port = process.env.PORT || 3000;
connectDB();

//apis
app.use("/api/v1/user", userRoute);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
