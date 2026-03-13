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

app.use(express.json());
app.use(rateLimit);

app.use("/api/notes", router);

if(process.env.NODE_ENV === "production") {

  app.use(express.static(path.join(__dirname,"frontend/vite-project/dist")));

  app.get("*", (req,res)=>{
    res.sendFile(path.join(__dirname,"frontend/vite-project/dist/index.html"));
  });

}else{

  app.use(cors({
    origin: process.env.FRONTEND_URL
  }));

}

connect().then(()=>{
  app.listen(port,()=>{
    console.log(`Server running on port ${port}`);
  });
});