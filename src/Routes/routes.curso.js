
import cursoController from "../Controller/Controller.curso.js";

import { Router } from "express";

const cursoRouter = Router();

cursoRouter.post("/curso", cursoController.createcursoController);

cursoRouter.get('/curso', cursoController.readcursoController);

export default cursoRouter;