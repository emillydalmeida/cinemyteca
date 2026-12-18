import database from "better-sqlite3";
const db = new database("cinemyteca.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS filmes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    diretor TEXT NOT NULL,
    ano INTEGER NOT NULL,
    genero TEXT NOT NULL,
    sinopse TEXT NOT NULL,
    imagem TEXT NOT NULL,
    nota REAL NOT NULL
  )
`);

export default db;