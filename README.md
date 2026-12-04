# Gestor de Tareas — CI con GitHub Actions

[![CI](https://github.com/GimenaIbarra/TP_Gestion_Desarrollo_Software_Ibarra_Leipold/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/GimenaIbarra/TP_Gestion_Desarrollo_Software_Ibarra_Leipold/actions/workflows/ci.yml)

SPA mínima de lista de tareas (HTML + JavaScript) con una suite de tests end-to-end en **Playwright**, ejecutada automáticamente por **GitHub Actions** en cada pull request contra `main`. El workflow funciona como *quality gate*: si un test falla, la branch protection rule bloquea el merge.

Trabajo práctico de **Gestión de Desarrollo de Software** — UTN FRA, Tecnicatura Universitaria en Programación.

## Funcionalidades

- Agregar tareas (no se permiten tareas vacías).
- Marcar tareas como completadas y eliminarlas.
- Filtrar por todas / pendientes / completadas.
- Contador de tareas **pendientes**.

## Cómo ejecutarlo localmente

```bash
npm install                      # instala dependencias
npx playwright install chromium  # descarga el navegador
npm start                        # SPA en http://localhost:3000
npm test                         # corre los tests
npm run report                   # abre el reporte HTML
```

## Integración continua

El workflow está en [`.github/workflows/ci.yml`](.github/workflows/ci.yml) y se dispara en:

| Evento | Para qué |
|---|---|
| `pull_request` a `main` | Valida cada PR y reporta el status check |
| `push` a `main` | Mantiene actualizado el badge después de cada merge |
| `workflow_dispatch` | Ejecución manual desde la pestaña Actions |

El reporte HTML de Playwright se publica como artifact (`playwright-report`) en cada ejecución.
