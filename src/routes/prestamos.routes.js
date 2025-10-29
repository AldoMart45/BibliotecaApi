import { Router } from "express";
import { crearPrestamo, devolverLibro, prestamosActivos, prestamosVencidos, historialUsuario } from "../controllers/prestamos.controller.js";

export const router = Router();
router.post("/", crearPrestamo);
router.put("/:id/devolver", devolverLibro);
router.get("/activos", prestamosActivos);
router.get("/vencidos", prestamosVencidos);
router.get("/historial/:usuario_id", historialUsuario);
