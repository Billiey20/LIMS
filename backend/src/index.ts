import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import patientsRouter from './routes/patients';
import settingsRouter from './routes/settings';
import dashboardRouter from './routes/dashboard';
import testsRouter from './routes/tests';
import labRouter from './routes/lab';
import billingRouter from './routes/billing';
import stockRouter from './routes/stock';
import usersRouter from './routes/users';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());

// Routes
app.use('/api/patients', patientsRouter);
app.use('/api/tests', testsRouter);
app.use('/api/lab', labRouter);
app.use('/api/billing', billingRouter);
app.use('/api/stock', stockRouter);
app.use('/api/users', usersRouter);
app.use('/api/settings', settingsRouter);
app.use('/api/dashboard', dashboardRouter);

// Basic health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 LIMS Backend running on http://localhost:${PORT}`);
});
