import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/movies', (req, res) => {});

app.listen(3000, () => 
  console.log('servidor rodando na porta 3000'));