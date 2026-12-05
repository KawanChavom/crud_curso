
import db from "../Config/Database.js";

db.run(`
  CREATE TABLE IF NOT EXISTS curso (
    id_cursos INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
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

function deleteCursoRepository(id) {
    return new Promise((resolve, reject) => {
        db.run(`DELETE FROM curso WHERE id_cursos = ?`, [id], 
            function (error) {
             if (error) {
                reject(error);
             } else {
                resolve({
                    message: `Curso com excluído com sucesso!`
                });
            }
        });
    });
}

function updateCursoRepository(id, cursoAtualizado) {
    return new Promise((resolve, reject) => {
        const { nome, area, nivel, modalidade } = cursoAtualizado;

        db.run(
            `UPDATE curso SET nome = ?, area = ?, nivel = ?, modalidade = ? WHERE id_cursos = ?`,
            [nome, area, nivel, modalidade, id],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(cursoAtualizado);
                }
            }
        );
    });
}

export default {
  createcursoRepository,
  readAllcursoRepository,
  deleteCursoRepository,
  updateCursoRepository
};