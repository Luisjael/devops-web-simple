\# Manual de Operaciones

\## Proyecto: DevOps Web Simple



\*\*Repositorio:\*\* https://github.com/Luisjael/devops-web-simple

\*\*Producción:\*\* https://devops-web-simple.onrender.com

\*\*Registro de imágenes:\*\* ghcr.io/luisjael/devops-web-simple



\---



\## 1. Componentes del sistema



| Componente | Dónde vive | Propósito |

|---|---|---|

| Código fuente | GitHub (`main`) | Fuente de verdad del proyecto |

| Pipeline CI/CD | GitHub Actions | Pruebas, build y publicación de imagen Docker |

| Imagen Docker | GitHub Container Registry | Artefacto desplegable versionado |

| Aplicación en producción | Render | Instancia corriendo la app públicamente |

| Base de datos | SQLite (dentro del contenedor) | Persistencia de tareas |



\## 2. Flujo de despliegue (cómo llega un cambio a producción)



1\. Se hace `push` a la rama `main` (o se mergea un PR).

2\. GitHub Actions dispara el workflow `CI/CD Pipeline`:

&#x20;  - Job \*\*test\*\*: instala dependencias, corre `eslint` y `jest`.

&#x20;  - Job \*\*build-and-push\*\*: si `test` pasó, construye la imagen Docker y la publica en GHCR.

&#x20;  - Job \*\*deploy\*\*: paso de referencia/documentación del despliegue.

3\. Render detecta el nuevo commit en `main` (Auto-Deploy: On Commit) y reconstruye/redespliega automáticamente el servicio, independientemente del job `deploy` de GitHub Actions.



\## 3. Operaciones comunes



\### 3.1 Ver el estado del pipeline

1\. Ir a `https://github.com/Luisjael/devops-web-simple/actions`

2\. Revisar el run más reciente: cada job debe mostrar ✓ verde.

3\. Si algún job falla, hacer clic en él para ver el log detallado.



\### 3.2 Ver logs de la aplicación en producción

1\. Entrar al dashboard de Render → servicio `devops-web-simple`.

2\. Pestaña de logs (vista por defecto tras un deploy): muestra logs en vivo, incluyendo las líneas generadas por `morgan` (formato `combined`) para cada request HTTP.



\### 3.3 Verificar salud del servicio

```bash

curl https://devops-web-simple.onrender.com/health

```

Respuesta esperada:

```json

{"status": "ok", "uptime": 1234.5, "timestamp": "..."}

```



\### 3.4 Verificar métricas básicas

```bash

curl https://devops-web-simple.onrender.com/metrics

```

Devuelve el total de requests atendidos y el uso de memoria del proceso.



\### 3.5 Forzar un redeploy manual (sin cambios de código)

En el dashboard de Render → servicio → botón \*\*Manual Deploy\*\* → \*\*Deploy latest commit\*\*.



\### 3.6 Ejecutar el proyecto en local

```bash

git clone https://github.com/Luisjael/devops-web-simple.git

cd devops-web-simple

npm install

npm start

\# App disponible en http://localhost:3000

```



\### 3.7 Ejecutar el proyecto con Docker en local

```bash

docker compose up --build

```



\### 3.8 Correr las pruebas

```bash

npm test

```



\## 4. Resolución de problemas (troubleshooting)



| Síntoma | Causa probable | Solución |

|---|---|---|

| Job `build-and-push` falla con `denied: installation not allowed to Create organization package` | Falta el permiso `packages: write` en el job del workflow | Agregar bloque `permissions: contents: read / packages: write` al job en `ci-cd.yml` |

| La app tarda \~50s en responder tras un rato sin uso | Instancia free de Render entra en reposo por inactividad | Esperar la primera respuesta, o subir a un plan pago si esto es inaceptable en producción real |

| `git push` pide usuario/contraseña y falla | Autenticación HTTPS sin token configurado | Usar `gh auth login` (GitHub CLI) o configurar un Personal Access Token |

| Las pruebas fallan localmente pero pasan en CI (o viceversa) | Diferencias de entorno (versión de Node, variables de entorno) | Confirmar que la versión local de Node coincide con la definida en el workflow (`node-version: "20"`) |

| Los datos de tareas desaparecen tras un redeploy | SQLite vive dentro del contenedor; un nuevo build no persiste el archivo `.sqlite` anterior | Aceptable para este proyecto académico; en un entorno real se usaría un volumen persistente o una base de datos gestionada |



\## 5. Roles y responsabilidades (equipo del proyecto)



| Rol | Responsabilidad |

|---|---|

| Mantenedor del repositorio | Revisar y aprobar pull requests, gestionar la rama `main` |

| Responsable de CI/CD | Mantener y ajustar `.github/workflows/ci-cd.yml` |

| Responsable de infraestructura | Mantener la configuración del servicio en Render |



\## 6. Contacto y escalamiento



Para incidentes durante la presentación o evaluación, el primer paso es siempre:

1\. Revisar la pestaña \*\*Actions\*\* de GitHub para confirmar si el pipeline pasó.

2\. Revisar los logs en el dashboard de Render.

3\. Si el problema persiste, hacer rollback desplegando manualmente un commit anterior conocido como estable desde Render → \*\*Manual Deploy\*\* → seleccionar commit.

