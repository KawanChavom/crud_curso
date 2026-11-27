
import cursoRepository from "../Repository/Repository.curso.js";

async function createcursoService(novocurso) {
  const cursoSalvo = await cursoRepository.createcursoRepository(novocurso);

  if (!cursoSalvo) {
    throw new Error("Erro ao criar novo curso");
  }

  return cursoSalvo;
}

async function readcursoService() {
  const cursos = await cursoRepository.readAllcursoRepository();
  return cursos;
}

export default {
  createcursoService,
  readcursoService,
};