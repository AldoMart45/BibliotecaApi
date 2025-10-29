import { pool } from "../db.js";

// Registrar nuevo libro
export const crearLibro = async (req, res) => {
  const { titulo, autor, isbn, anio, categoria, copias_disponibles } = req.body;

  try {
    const existe = await pool.query("SELECT * FROM libros WHERE isbn = $1", [isbn]);
    if (existe.rows.length > 0)
      return res.status(400).json({ mensaje: "El ISBN ya está registrado." });

    const result = await pool.query(
      "INSERT INTO libros (titulo, autor, isbn, anio, categoria, copias_disponibles) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [titulo, autor, isbn, anio, categoria, copias_disponibles]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Listar todos los libros
export const getLibros = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM libros");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
