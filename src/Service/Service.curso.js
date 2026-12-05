
import cursoRepository from "../Repository/Repository.curso.js";

async function createcursoService(novocurso) {
  const cursoSalvo = await cursoRepository.createcursoRepository(novocurso);

  if (!cursoSalvo) {
    throw new Error("Erro ao criar o novo curso");
  }

  return cursoSalvo;
}

async function readcursoService() {
  const cursos = await cursoRepository.readAllcursoRepository();
  return cursos;
}

async function deleteCursoService(id) {
    const mensagemRetorno = await cursoRepository.deleteCursoRepository(id);

    if (!mensagemRetorno) {
        throw new Error(`Erro ao excluir curso`);
    }

    return mensagemRetorno;
}

async function updateCursoService(id, cursoAtualizado) {
    const cursoRetorno = await cursoRepository.updateCursoRepository(id, cursoAtualizado);

    if (!cursoRetorno) {
        throw new Error(`Erro ao atualizar curso `);
    }

    return cursoRetorno;
}

export default {
  createcursoService,
  readcursoService,
  deleteCursoService,
  updateCursoService
};