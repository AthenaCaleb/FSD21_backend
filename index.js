import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './DataBase/connection.js';
import authRouter from './Routers/authRouter.js';
import articleRouter from './Routers/articleRouter.js';
import cookieParser from 'cookie-parser';

dotenv.config();
const port = process.env.PORT || 8080;
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors());

app.get("/", (req, res) => {
    res.status(200).json({ msg: "Knowledge Base API Server is running on port " + port });
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/articles", articleRouter);

app.listen(port, () => {
    connectDB();
    console.log("Knowledge Base server is running on port", port);
});
