import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import routes from "./src/Routes/routes.js"



const app = express();


app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(cookieParser());

app.use(cors({
    origin : "http://localhost:5173",
    credentials : true
}));


app.use("health" , (_,res) =>{
    res.send("✅Ok report")
})

app.use("/api" , routes)



app.listen(3000 , (req,res) =>{
    console.log("server is running on port 3000");
})

