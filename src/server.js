const express = require('express');
const morgan = require('morgan');
const path = require('path');
const { getDb } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(morgan('combined'));
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// --- Monitoreo básico: health check ---
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() });
});

// --- Métricas básicas ---
let requestCount = 0;
app.use((req, res, next) => {
  requestCount += 1;
  next();
});
app.get('/metrics', (req, res) => {
  res.json({ total_requests: requestCount, memory: process.memoryUsage() });
});

// --- API: tareas (CRUD simple) ---
app.get('/api/tareas', async (req, res) => {
  try {
    const db = await getDb();
    const tareas = await db.all('SELECT * FROM tareas ORDER BY id DESC');
    res.json(tareas);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener tareas' });
  }
});

app.post('/api/tareas', async (req, res) => {
  const { titulo } = req.body;
  if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
    return res.status(400).json({ error: 'El campo titulo es requerido' });
  }
  try {
    const db = await getDb();
    const result = await db.run('INSERT INTO tareas (titulo) VALUES (?)', titulo.trim());
    const nuevaTarea = await db.get('SELECT * FROM tareas WHERE id = ?', result.lastID);
    res.status(201).json(nuevaTarea);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear tarea' });
  }
});

app.put('/api/tareas/:id/completar', async (req, res) => {
  try {
    const db = await getDb();
    await db.run('UPDATE tareas SET completada = 1 WHERE id = ?', req.params.id);
    const tarea = await db.get('SELECT * FROM tareas WHERE id = ?', req.params.id);
    if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
    res.json(tarea);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar tarea' });
  }
});

app.delete('/api/tareas/:id', async (req, res) => {
  try {
    const db = await getDb();
    await db.run('DELETE FROM tareas WHERE id = ?', req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar tarea' });
  }
});

// Solo levantar el servidor si este archivo se ejecuta directamente (no en tests)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

module.exports = app;
