import express from 'express';
import bodyParser from 'body-parser';
import authRoutes from './routes/auth';
import categoryRoutes from './routes/category';

const app = express();

app.use(bodyParser.json());
app.use('/api', authRoutes);
app.use('/api', categoryRoutes);

export default app;
