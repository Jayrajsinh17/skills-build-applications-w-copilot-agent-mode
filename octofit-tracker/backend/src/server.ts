import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

import './config/database';
import apiRoutes from './routes/api';

dotenv.config();

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 8000;
const HOST = '0.0.0.0';
const codespaceName = process.env.CODESPACE_NAME;
const API_BASE_URL = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : `http://localhost:${PORT}`;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api', apiRoutes);

app.listen(PORT, HOST, () => {
  console.log(`OctoFit backend running at ${API_BASE_URL}`);
});
