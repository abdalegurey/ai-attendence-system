
import cookieParser from "cookie-parser";
import express from "express"
import { crossOriginResourcePolicy } from "helmet";
import { config } from "./config";
 import v1Routes from "./routes/vi/index"
 import cors from "cors";

const app =express();

//express middleware


// app.use(crossOriginResourcePolicy({
//     origin: config.frontendUrl,
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization", "Cookie", "stripe-signature"],
// }))


app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
       methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
 allowedHeaders: ["Content-Type", "Authorization", "Cookie", "stripe-signature"],
  })
);

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(cookieParser())


app.get("/health",(req,res)=>{
    res.json({
        status:"welcome"
    })
})

app.get("/",(req,res)=>{
    res.json({
    
        success:"succesfully"
    })
})

//TODO:Routes

app.use("/api/v1",v1Routes)
//TODO: 404 HANDLING
//TODO:ERROR HANDLING


export default app