import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js"
import companyRoute from "./routes/company.route.js"
dotenv.config({})
import jobRoute from "./routes/job.route.js"
import applicationRoute from "./routes/application.route.js"
import { resumesDirectory } from "./utils/uploadPaths.js"

const app = express();



//midleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
const corsOption = {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials:true
}
app.use(cors(corsOption));
app.use("/uploads/resumes", express.static(resumesDirectory, {
    dotfiles: "deny",
    index: false,
    setHeaders: response => response.setHeader("Cache-Control", "private, no-store")
}));

const PORT = process.env.PORT || 8001;

app.use("/api/v1/user",userRoute);
app.use("/api/v1/company",companyRoute);
app.use("/api/v1/job",jobRoute);
app.use("/api/v1/application",applicationRoute);


const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`server running at port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
