import express from "express";
import router from "./src/Routes.js";
import {connect}  from "./src/db.js";
import dotenv from "dotenv";
import { rateLimit } from "./src/middleware.js";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors({
  origin: process.env.FRONTEND_URL,
}));

const port = process.env.PORT || 3000;

app.use(express.json());
app.use(rateLimit);
app.use("/api/notes", router);

connect().then(() => {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
});
