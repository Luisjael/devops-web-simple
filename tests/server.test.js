const request = require('supertest');
const fs = require('fs');
const path = require('path');

// Usar una base de datos de prueba aislada
const TEST_DB = path.join(__dirname, 'test.sqlite');
process.env.DB_PATH = TEST_DB;

const app = require('../src/server');

afterAll(() => {
  if (fs.existsSync(TEST_DB)) fs.unlinkSync(TEST_DB);
});

describe('Health check', () => {
  test('GET /health responde con status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('Metricas', () => {
  test('GET /metrics responde con contador de requests', async () => {
    const res = await request(app).get('/metrics');
    expect(res.statusCode).toBe(200);
    expect(typeof res.body.total_requests).toBe('number');
  });
});

describe('API de tareas', () => {
  let tareaId;

  test('POST /api/tareas crea una tarea nueva', async () => {
    const res = await request(app)
      .post('/api/tareas')
      .send({ titulo: 'Escribir pipeline CI/CD' });
    expect(res.statusCode).toBe(201);
    expect(res.body.titulo).toBe('Escribir pipeline CI/CD');
    tareaId = res.body.id;
  });

  test('POST /api/tareas sin titulo devuelve 400', async () => {
    const res = await request(app).post('/api/tareas').send({});
    expect(res.statusCode).toBe(400);
  });

  test('GET /api/tareas devuelve un arreglo con la tarea creada', async () => {
    const res = await request(app).get('/api/tareas');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('PUT /api/tareas/:id/completar marca la tarea como completada', async () => {
    const res = await request(app).put(`/api/tareas/${tareaId}/completar`);
    expect(res.statusCode).toBe(200);
    expect(res.body.completada).toBe(1);
  });

  test('DELETE /api/tareas/:id elimina la tarea', async () => {
    const res = await request(app).delete(`/api/tareas/${tareaId}`);
    expect(res.statusCode).toBe(204);
  });
});
