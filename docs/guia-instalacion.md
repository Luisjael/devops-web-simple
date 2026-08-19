# Guía de instalación

## Requisitos previos

- Node.js 20+
- npm 10+
- Docker (opcional, para contenedores)
- Cuenta de GitHub (para el pipeline CI/CD)

## Instalación local

1. Clona el repositorio:
   ```bash
   git clone <url-del-repo>
   cd devops-project
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Levanta el servidor:
   ```bash
   npm start
   ```
4. Abre `http://localhost:3000` en el navegador.

## Instalación con Docker

```bash
docker compose up --build
```

Esto construye la imagen, crea el contenedor y expone la app en el puerto 3000, con `HEALTHCHECK` activo.

## Configuración del pipeline CI/CD

1. Sube el proyecto a un repositorio de GitHub.
2. El workflow en `.github/workflows/ci-cd.yml` se activa automáticamente en cada `push` o `pull request`.
3. No requiere secretos adicionales: usa el `GITHUB_TOKEN` automático para publicar la imagen en GitHub Container Registry (GHCR).
4. Para habilitar el paso de despliegue real, edita el job `deploy` con los comandos de tu proveedor (SSH, Railway, Render, Fly.io, etc.).

## Variables de entorno

| Variable  | Descripción                  | Default |
|-----------|-------------------------------|---------|
| `PORT`    | Puerto del servidor            | `3000`  |
| `DB_PATH` | Ruta del archivo SQLite        | `./data.sqlite` |
