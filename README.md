# DevOps Web Simple

Aplicación web simple (lista de tareas) con un pipeline DevOps completo: control de versiones, integración continua, contenedores, pruebas automatizadas y monitoreo básico.

## Stack

- **Frontend:** HTML, CSS, JavaScript vanilla
- **Backend:** Node.js + Express
- **Base de datos:** SQLite
- **CI/CD:** GitHub Actions
- **Contenedores:** Docker

## Estructura del proyecto

```
devops-project/
├── src/                  # Backend (Express + SQLite)
│   ├── server.js
│   └── db.js
├── public/               # Frontend estático
│   ├── index.html
│   ├── style.css
│   └── script.js
├── tests/                # Pruebas unitarias e integración
│   └── server.test.js
├── .github/workflows/    # Pipeline CI/CD
│   └── ci-cd.yml
├── docs/                 # Documentación del proyecto
├── Dockerfile
├── docker-compose.yml
└── package.json
```

## Guía de instalación (local)

```bash
# 1. Clonar el repositorio
git clone <url-del-repo>
cd devops-project

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor
npm start
# La app queda disponible en http://localhost:3000
```

## Ejecutar con Docker

```bash
docker compose up --build
```

## Pruebas

```bash
npm test        # pruebas unitarias + integración con cobertura
npm run lint     # análisis de código estático
```

## Endpoints

| Método | Ruta                        | Descripción                  |
|--------|-----------------------------|-------------------------------|
| GET    | `/health`                   | Health check (monitoreo)      |
| GET    | `/metrics`                  | Métricas básicas de uso       |
| GET    | `/api/tareas`                | Listar tareas                 |
| POST   | `/api/tareas`                | Crear tarea                   |
| PUT    | `/api/tareas/:id/completar`  | Marcar tarea como completada  |
| DELETE | `/api/tareas/:id`            | Eliminar tarea                |

## Pipeline CI/CD

En cada `push` a `main`/`develop` o pull request:
1. Instala dependencias
2. Corre lint (análisis estático)
3. Corre pruebas con cobertura
4. (En `main`) Construye y publica la imagen Docker en GHCR
5. (En `main`) Ejecuta el paso de despliegue

Ver `.github/workflows/ci-cd.yml`.

## Monitoreo

- `GET /health` — estado del servicio, usado también por el `HEALTHCHECK` de Docker
- `GET /metrics` — contador de requests y uso de memoria
- Logs centralizados vía `morgan` (formato `combined`), listos para redirigir a un colector (ej. Loki, CloudWatch)
