import express from "express";
import router from "./src/Routes.js";
import { connect } from "./src/db.js";
import dotenv from "dotenv";
import { rateLimit } from "./src/middleware.js";
import cors from "cors";
import path from "path";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const __dirname = path.resolve();

if (process.env.NODE_ENV !== "production") {
  app.use(cors({
    origin: process.env.FRONTEND_URL,
  }));
}

app.use(express.json());
app.use(rateLimit);

// API routes (ALWAYS available)
app.use("/api/notes", router);

// Serve frontend only in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
}

connect().then(() => {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
});