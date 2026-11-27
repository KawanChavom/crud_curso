import express from "express";

import cursoRoutes from "./src/Routes/routes.curso.js";

const app = express();

app.use(express.json());

app.use(cursoRoutes);

app.listen(3000, () => {
    console.log("Server está rodando na porta 3000");
});
