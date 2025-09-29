import express from "express";
import dotenv from "dotenv";
import bruxosRoutes from "./src/routes/bruxosRoutes.js"


const app =express();
app.use(express.json());

dotenv.config();
const serverPort = process.env.PORT || 3000;


app.get("/",(req,res)=> {
    res.send("servidor funcionando 🚀")
})


app.use("/bruxos",bruxosRoutes);

app.listen(serverPort,() => {
    console.log(`servidor rodando em http://localhost:${serverPort}`);
    
});