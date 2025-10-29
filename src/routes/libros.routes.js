import { Router } from "express";
import { crearLibro, getLibros } from "../controllers/libros.controller.js";

export const router = Router();
router.post("/", crearLibro);
router.get("/", getLibros);
