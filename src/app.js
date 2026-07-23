import express from 'express';
import cors from 'cors';
import router from './routes/index.js';
import errorMiddleware from './common/middleware/error.middleware.js';

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", router);

app.use(errorMiddleware);

export default app;