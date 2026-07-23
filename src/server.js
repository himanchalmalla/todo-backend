
/**Server initialization for TODO app */
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import app from './app.js';
import connectDB from './config/db.js';



const port = process.env.PORT || 3000;

const startServer = async () =>{
    try{

        await connectDB();
        
        app.listen(port, () => {
            console.log(`Example app listening on port ${port}`);
        });

    }catch(error){
        console.log(error);
    }
}

startServer();