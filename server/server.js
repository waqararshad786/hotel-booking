import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDb from "./configs/db.js";
import { clerkMiddleware } from '@clerk/express'
import clerkWebHooks from "./controllers/clerkWebhooks.js";

connectDb();

const app = express();
app.use(cors());

    //   middlwares 
app.use(express.json());
 app.use(clerkMiddleware());


app.use("/api/clerk", clerkWebHooks);
app.get("/", (req, res) => res.send("Hello World!")); 

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
