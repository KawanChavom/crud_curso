import { Router } from "express";

import cursoController from "../Controller/Controller.curso.js";


const cursoRouter = Router();

cursoRouter.post("/curso", cursoController.createcursoController);

cursoRouter.get('/curso', cursoController.readAllcursoController);

cursoRouter.delete("/cursos/:id", cursoController.deleteCursoController);

cursoRouter.put("/cursos/:id", cursoController.updateCursoController);

export default cursoRouter;