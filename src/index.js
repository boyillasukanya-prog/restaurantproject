
import express from 'express';
import cors from 'cors';        

import menuRoutes from './menu/menuRoute.js';
import orderRoutes from './order/orderRoute.js';
import tableRoutes from './table/tableRoute.js';
import userRoutes from './user/userRoute.js';

const app = express();
app.use(express.json());

app.use(cors());
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/tables', tableRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
    res.status(200).json({ message: 'Welcome to the Restaurant API' });
});

export default app;