import dotenv from "dotenv"
import connectDB from "./config/database.js";
import app from "./app";

dotenv.config({
    path: './.env'//giving path from which envi var are readable 
});

//craeting var to start server 
const startServer = async() => {
    try {
        await connectDB

        app.on("error",(error) => {
            console.log("ERROR", error);
            throw error;
        })

        app.listen(process.env.PORT || 8000 ,() =>{
            console.log(`server running on PORT ${process.env.PORT}`);
        })
    //we are first using the env port if thats not work we will use 8000 port
    } catch (error) {
        console.log("mongo connection failed ",error)
    }
}

startServer();