import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/movies', (req, res) => {
  const filmes = db.prepare('SELECT * FROM filmes ORDER BY id DESC').all();
  res.json(filmes);
});

app.post('/movies', (req, res) => {
  const {
    titulo,
    diretor,
    ano,
    genero,
    sinopse,
    imagem,
    anotacao,
    nota,
  } = req.body ?? {};

  const camposTexto = [titulo, diretor, genero, sinopse, imagem, anotacao];
  if (camposTexto.some(campo => typeof campo !== 'string' || campo.trim() === '')) {
    return res.status(400).json({ error: 'Preencha todos os campos de texto.' });
  }

  if (!Number.isInteger(ano) || ano < 1) {
    return res.status(400).json({ error: 'Informe um ano válido.' });
  }

  if (typeof nota !== 'number' || !Number.isFinite(nota) || nota < 0 || nota > 10) {
    return res.status(400).json({ error: 'A nota deve estar entre 0 e 10.' });
  }

  try {
    const resultado = db.prepare(`
      INSERT INTO filmes (titulo, diretor, ano, genero, sinopse, imagem, anotacao, nota)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      titulo.trim(),
      diretor.trim(),
      ano,
      genero.trim(),
      sinopse.trim(),
      imagem.trim(),
      anotacao.trim(),
      nota,
    );

    const filme = db.prepare('SELECT * FROM filmes WHERE id = ?').get(resultado.lastInsertRowid);
    return res.status(201).json(filme);
  } catch (error) {
    console.error('Erro ao salvar filme:', error);
    return res.status(500).json({ error: 'Não foi possível salvar o filme.' });
  }
});

app.listen(3000, () => 
  console.log('servidor rodando na porta 3000'));