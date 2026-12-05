
import cursoService from "../Service/Service.curso.js";

async function createcursoController(req, res) {
  const novocurso = req.body;
  try {
    const cursoSalvo = await cursoService.createcursoService(novocurso);

    res.status(201).send(cursoSalvo); 
  } catch (error) {
    res.status(400).send(error.message); 
  }
}

async function readAllcursoController(req, res) {
  try {
    const cursos = await cursoService.readcursoService();
    res.status(200).send(cursos); 
    
  } catch (error) {
    res.status(404).send(error.message); 
  }
}

async function deleteCursoController(req, res) {
    const { id } = req.params;

    try {
        const retorno = await cursoService.deleteCursoService(id);

        res.status(200).send(retorno);
    } catch(error) {
        res.status(400).send(error.message);
    }
  }

async function updateCursoController(req, res) {
    const { id } = req.params;
    const cursoAtualizado = req.body;

    try {
        const cursoRetorno = await cursoService.updateCursoService(id, cursoAtualizado);

        res.status(200).send(cursoRetorno);
    } catch(error) {
        res.status(400).send(error.message);
    }
}  

export default {
  createcursoController,
  readAllcursoController,
  deleteCursoController,
  updateCursoController
};