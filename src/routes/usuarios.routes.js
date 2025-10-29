import { Router } from "express";
import { crearUsuario, getUsuarios } from "../controllers/usuarios.controller.js";

export const router = Router();
router.post("/", crearUsuario);
router.get("/", getUsuarios);
