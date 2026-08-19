\# Especificación de Requisitos de Software (SRS)

\## Proyecto: DevOps Web Simple



\*\*Versión:\*\* 1.0

\*\*Fecha:\*\* Agosto 2026

\*\*Repositorio:\*\* https://github.com/Luisjael/devops-web-simple

\*\*URL en producción:\*\* https://devops-web-simple.onrender.com



\---



\## 1. Introducción



\### 1.1 Propósito

Este documento describe los requisitos funcionales y no funcionales de la aplicación \*\*DevOps Web Simple\*\*, una aplicación web de lista de tareas construida para demostrar la implementación de un pipeline DevOps completo: control de versiones, integración continua, contenedores, pruebas automatizadas, despliegue automatizado y monitoreo básico.



\### 1.2 Alcance

El sistema permite a un usuario crear, listar, completar y eliminar tareas a través de una interfaz web simple. El foco del proyecto no es la complejidad funcional de la aplicación, sino la robustez del proceso DevOps que la rodea: cada cambio de código pasa por análisis estático, pruebas automatizadas, construcción de imagen Docker y despliegue automático antes de llegar a producción.



\### 1.3 Definiciones y acrónimos



| Término | Definición |

|---|---|

| CI/CD | Integración continua / Despliegue continuo |

| SRS | Software Requirements Specification |

| API | Interfaz de programación de aplicaciones |

| CRUD | Create, Read, Update, Delete |



\---



\## 2. Descripción general



\### 2.1 Perspectiva del producto

Aplicación web monolítica de tres capas: frontend estático, backend REST en Node.js/Express, y persistencia en SQLite. Se empaqueta en un contenedor Docker y se despliega en Render, con el ciclo de vida completo automatizado vía GitHub Actions.



\### 2.2 Funciones del producto

\- Crear tareas

\- Listar tareas existentes

\- Marcar tareas como completadas

\- Eliminar tareas

\- Exponer estado de salud y métricas básicas del servicio



\### 2.3 Usuarios objetivo

Usuario final que necesita un gestor de tareas simple; y, desde la perspectiva del proyecto académico, el equipo evaluador que revisa la implementación del pipeline.



\### 2.4 Restricciones

\- Plan gratuito de Render: la instancia entra en reposo tras inactividad y la primera petición tras ese reposo puede tardar 50+ segundos.

\- Base de datos SQLite: adecuada para el alcance del proyecto, no pensada para alta concurrencia.



\---



\## 3. Requisitos funcionales



| ID | Requisito | Prioridad |

|---|---|---|

| RF-01 | El sistema debe permitir crear una tarea con un título obligatorio. | Alta |

| RF-02 | El sistema debe rechazar la creación de una tarea sin título (HTTP 400). | Alta |

| RF-03 | El sistema debe listar todas las tareas ordenadas por fecha de creación descendente. | Alta |

| RF-04 | El sistema debe permitir marcar una tarea como completada. | Alta |

| RF-05 | El sistema debe permitir eliminar una tarea. | Alta |

| RF-06 | El sistema debe exponer un endpoint `/health` que reporte el estado del servicio. | Media |

| RF-07 | El sistema debe exponer un endpoint `/metrics` con el conteo de peticiones y uso de memoria. | Media |

| RF-08 | El frontend debe reflejar visualmente si el servidor está activo o no. | Baja |



\## 4. Requisitos no funcionales



| ID | Requisito | Categoría |

|---|---|---|

| RNF-01 | El código debe pasar análisis estático (ESLint) antes de integrarse a `main`. | Calidad |

| RNF-02 | Toda funcionalidad crítica debe estar cubierta por pruebas automatizadas (mínimo 80% de cobertura de líneas). | Calidad |

| RNF-03 | La aplicación debe ejecutarse dentro de un contenedor Docker reproducible. | Portabilidad |

| RNF-04 | El pipeline debe ejecutarse automáticamente en cada `push` a `main` o `develop`, y en cada pull request hacia `main`. | Automatización |

| RNF-05 | El despliegue a producción debe ser automático tras pasar las pruebas. | Automatización |

| RNF-06 | El servicio debe responder al \*health check\* en menos de 1 segundo en condiciones normales. | Rendimiento |

| RNF-07 | Las credenciales y tokens no deben quedar expuestos en el código fuente. | Seguridad |



\## 5. Requisitos del sistema / arquitectura

