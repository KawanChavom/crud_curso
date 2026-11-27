
import db from "../Config/Database.js";

db.run(`
  CREATE TABLE IF NOT EXISTS curso (
    id_cursos INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL UNIQUE,
    area TEXT NOT NULL,
    nivel TEXT NOT NULL,
    modalidade TEXT NOT NULL
  )
`);

function createcursoRepository(novocurso) {
  return new Promise((res, rej) => {
   
    const { nome, 
      area, 
      nivel, 
      modalidade } = novocurso;

    db.run(
      `INSERT INTO curso (nome, area, nivel, modalidade) VALUES (?,?,?,?)`,
      [nome, area, nivel, modalidade],
      function (error) {
        if (error) {
          rej(error); 

        } else {
          res(novocurso); 
        }
      }
    );
  });
}

function readAllcursoRepository() {
  return new Promise((res, rej) => {
    db.all(`SELECT * FROM curso`, [], (err, rows) => {
      if (err) {
        rej(err);
      } else {
        res(rows); 
      }
    });
  });
}

export default {
  createcursoRepository,
  readAllcursoRepository
};