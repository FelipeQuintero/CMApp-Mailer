import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import modelRoutes from './routes/modelsRoutes.js'
import credentialsRoutes from './routes/credentialsRoutes.js'
import pqrRoutes from './routes/pqrRoutes.js'
import forgotPasswordRoutes from "./routes/forgotPasswordRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use(express.json());

app.use('/api', modelRoutes);
app.use('/api', credentialsRoutes);
app.use('/api', pqrRoutes);
app.use('/api', forgotPasswordRoutes);

app.get('/health', (req, res) => {
  res.status(200).send('Service is healthy');
});

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});