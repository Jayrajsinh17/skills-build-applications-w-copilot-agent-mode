import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

import './config/database';

dotenv.config();

const app = express();
const PORT = 8000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`OctoFit backend running on port ${PORT}`);
});
