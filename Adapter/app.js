import express from 'express';
import cors from 'cors';
import { PORT } from './src/config/env.js';
import cookieParser from 'cookie-parser';
import adapterRoutes from './src/routes/adapter.routes.js';
import legacyRoutes from './src/routes/legacy.routes.js';
import { registerAdapter } from './src/controller/adapter.controller.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use((req, res, next) => {
    console.log(req.path, req.method);
    next();
});

app.post('/', registerAdapter);

app.use('/api/adapter', adapterRoutes);
app.use('/api/legacy', legacyRoutes);

app.listen(PORT, () => {
    try {
        console.log(`Adapter running on http://localhost:${PORT}`);
    } catch (err) {
        console.log(err);
    }
});

