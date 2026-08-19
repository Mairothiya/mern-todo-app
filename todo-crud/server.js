import cors from 'cors';
import express from 'express';
import todoRoutes from './routes/todo.route.js'
import dotenv from 'dotenv';
import {connectDB} from './config/db.js';

dotenv.config();


const app=express();

//Middleware
app.use(cors());
app.use(express.json());

connectDB();

//Routes
app.use("/api",todoRoutes);

//Server
const PORT = process.env.PORT||3001;
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`);
});