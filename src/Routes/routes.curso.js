import { Router } from "express";

import cursoController from "../Controller/Controller.curso.js";


const cursoRouter = Router();

cursoRouter.post("/curso", cursoController.createcursoController);

cursoRouter.get('/curso', cursoController.readAllcursoController);

export default cursoRouter;