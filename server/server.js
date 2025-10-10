import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDb from "./configs/db.js";
import { clerkMiddleware } from '@clerk/express'
import clerkWebHook from "./middlewares/clerkWebHooks.js";

const app = express();
app.use(cors());


        // middleware 
app.use(express.json());
app.use(clerkMiddleware())

        // mongo db coneection 
connectDb();


        // api listen to webhook 
app.use("/api/clerk" , clerkWebHook)

app.get("/", (req, res) => res.send("Hello World!"));


        // server connection 
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
