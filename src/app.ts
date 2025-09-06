import express from 'express';
import cors from 'cors';
import userRoutes from './routes/UserRoute';
import noteRoutes from './routes/TaskRoute'
import 'reflect-metadata';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(cors({
  origin: 'http://10.0.2.2:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());
app.use('/api/users', userRoutes);
app.use('/api/tasks', noteRoutes )

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor corriendo en http://0.0.0.0:${PORT}`);
});
