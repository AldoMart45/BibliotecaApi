import { pool } from "../db.js";

// Crear nuevo préstamo
export const crearPrestamo = async (req, res) => {
  const { usuario_id, libro_id } = req.body;

  try {
    // 1️⃣ Verificar copias disponibles
    const libro = await pool.query("SELECT * FROM libros WHERE id = $1", [libro_id]);
    if (libro.rows.length === 0)
      return res.status(404).json({ mensaje: "Libro no encontrado." });

    if (libro.rows[0].copias_disponibles <= 0)
      return res.status(400).json({ mensaje: "No hay copias disponibles." });

    // 2️⃣ Verificar que el usuario no tenga más de 3 préstamos activos
    const prestamosUsuario = await pool.query(
      "SELECT COUNT(*) FROM prestamos WHERE usuario_id = $1 AND devuelto = false",
      [usuario_id]
    );

    if (parseInt(prestamosUsuario.rows[0].count) >= 3)
      return res.status(400).json({ mensaje: "El usuario ya tiene 3 préstamos activos." });

    // 3️⃣ Crear préstamo (10 días)
    const result = await pool.query(
      "INSERT INTO prestamos (usuario_id, libro_id, fecha_prestamo, fecha_devolucion) VALUES ($1, $2, CURRENT_DATE, CURRENT_DATE + INTERVAL '10 days') RETURNING *",
      [usuario_id, libro_id]
    );

    // 4️⃣ Reducir copia disponible
    await pool.query("UPDATE libros SET copias_disponibles = copias_disponibles - 1 WHERE id = $1", [libro_id]);

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Registrar devolución
export const devolverLibro = async (req, res) => {
  const { id } = req.params;

  try {
    const prestamo = await pool.query("SELECT * FROM prestamos WHERE id = $1", [id]);
    if (prestamo.rows.length === 0)
      return res.status(404).json({ mensaje: "Préstamo no encontrado." });

    if (prestamo.rows[0].devuelto)
      return res.status(400).json({ mensaje: "El libro ya fue devuelto." });

    await pool.query("UPDATE prestamos SET devuelto = true WHERE id = $1", [id]);
    await pool.query("UPDATE libros SET copias_disponibles = copias_disponibles + 1 WHERE id = $1", [prestamo.rows[0].libro_id]);

    res.json({ mensaje: "Libro devuelto correctamente." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Consultar préstamos activos
export const prestamosActivos = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM prestamos WHERE devuelto = false");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Consultar préstamos vencidos
export const prestamosVencidos = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM prestamos WHERE devuelto = false AND fecha_devolucion < CURRENT_DATE");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Historial de préstamos por usuario
export const historialUsuario = async (req, res) => {
  const { usuario_id } = req.params;

  try {
    const result = await pool.query("SELECT * FROM prestamos WHERE usuario_id = $1", [usuario_id]);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
