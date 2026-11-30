
import sqlite3 from "sqlite3";

const db = new sqlite3.Database("Database.sqlite3", (err) => {
  if (err) {
    console.err("Erro ao abrir o banco: ", err.message);
  }

  else {
  console.log("Conectado ao banco de dados com sucesso. ") }
  }


  
);

export default db;