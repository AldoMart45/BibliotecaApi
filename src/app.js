import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { router as libroRouter } from './routes/libros.routes.js';
import { router as usuarioRouter } from './routes/usuarios.routes.js';
import { router as prestamoRouter } from './routes/prestamos.routes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/libros', libroRouter);
app.use('/api/usuarios', usuarioRouter);
app.use('/api/prestamos', prestamoRouter);

app.listen(process.env.PORT, () => {
    console.log(`Servidor corriendo en puerto ${process.env.PORT}`);
});
