import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import authRoutes from './routes/auth';
import categoryRoutes from './routes/category';

const app = express();

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(bodyParser.json());
app.use('/api', authRoutes);
app.use('/api', categoryRoutes);

export default app;
