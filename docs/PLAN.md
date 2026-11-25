# Chapter 14 Project 2 — Signature Assignment

Estado: Batches 1 y 2 verificados; frontend implementado y tres consultas verificadas en navegador. Validación W3C y reporte completados; empaquetado y entrega pendientes. Fecha: 2026-11-25.
Entrega Blackboard: 11:00 AM CST, un intento, 100 puntos.

## Fuentes y alcance

- [Enunciado del libro](../sources/Chapter%2014%20Project%202.pdf), página 775, Project 2 solamente.
- [Rúbrica de Blackboard](RUBRIC.md), consultada en Terminal Browser.
- El profesor exige React, accesibilidad, CSS optimizado y validación HTML/CSS documentada con W3C.
- No incluye CRUD, login, deployment ni Project 3.

## Cam Route

Modo Standard, fase actual: plan sin código. Ruta de planificación técnica y doc-system para la trazabilidad; al autorizar implementación, ai-native-workflow Standard con tdd para la API y comprobación real de interfaz mediante un driver mínimo/Terminal Browser. Mantener la solución pequeña. No añadir microservicios, Redux, Mongoose ni frameworks CSS salvo requisito posterior. No commits/push/submit automáticos.

## Diseño propuesto (reversible)

Node.js + Express + driver oficial MongoDB; React + Vite + CSS nativo; MongoDB local aislado en Podman (confirmado por el usuario). En desarrollo Vite proxy /api y en entrega Express puede servir dist para usar un mismo origen (CORS sólo si se usan orígenes diferentes). Reutilizar instalación de Node/Podman, no modificar datos de otros labs. Nombre propuesto de base: adoptions, colección adoptions; el PDF contradice su comando (project3). Documentar la elección y usar MONGODB_DB configurable. Orden cronológico ascendente propuesto, con AdoptionID como desempate. El usuario autorizó crear un dataset sintético por falta del original; ver [DATASET.md](DATASET.md). El diseño universitario se trabajará con Impeccable usando [esta referencia](https://dribbble.com/shots/27500983-University-Website-UI-Design).

## Requisitos y aceptación

| ID | Requisito | Prueba observable |
|---|---|---|
| FR-01 | Importar adoptions.json sintético (sustituto autorizado por el usuario) | Conteo MongoDB igual al JSON; registrar import y tipos de IDs/fecha; declarar procedencia |
| FR-02 | Ejecutar consultas de shell | Capturar findOne({AdoptionID:14}) y find({UniversityID:100724}) con el tipo real |
| FR-03 | GET /api/adoptions | HTTP 200, array JSON completo y ordenado por fecha |
| FR-04 | GET /api/adoptions/:id | HTTP 200, objeto único coincidente para 14; 404 si no existe, 400 si ID inválido |
| FR-05 | GET /api/adoptions/university/:id | HTTP 200, array donde todos los UniversityID coinciden; [] si no hay coincidencias |
| FR-06 | React con fetch para cada ruta | Tres acciones visibles: listar, buscar adopción, filtrar universidad; resultados, carga, vacío y errores |
| NFR-01 | Accesibilidad | HTML semántico, labels, teclado, focus visible, contraste, aria-live para estados; comprobar manualmente |
| NFR-02 | CSS optimizado | CSS nativo, reglas reutilizadas, responsive, sin estilos muertos; build limpio |
| NFR-03 | Validación W3C HTML y CSS | Baseline real, logs y capturas antes/después, errores corregidos y resultado final; advertencias explicadas |
| NFR-04 | Documentación profesional | Informe en inglés propuesto, cinco secciones mapeadas a rúbrica, evidencia identificada, README de ejecución |

## Batches por prioridad y gates

1. Dataset y entorno (objetivo 5 min): definir y generar JSON sintético identificado como tal, comprobar estructura y campos, arrancar Mongo aislado (puerto alternativo si hay colisión), importar con mongoimport y ejecutar consultas shell. Guardar salidas y capturas. Gate: conteo y queries reales; no presentar datos sintéticos como originales.
2. API + integración (objetivo 7 min): usar una conexión Mongo reutilizable; implementar tres rutas. Tests con node:test y fetch contra Mongo real; verificar coincidencia, orden, 400/404, filtro vacío, conteo. Gate: todas las pruebas pasan.
3. React (objetivo 8 min): vista sencilla de listado, búsqueda por AdoptionID y UniversityID, formulario con etiquetas, estado y resultados. No añadir navegación ni funciones ajenas. Gate: las tres acciones hacen fetch real y funcionan con teclado/móvil.
4. Validación y correcciones (objetivo 10 min): ejecutar build; validar index.html y exportar HTML renderizado de cada estado representativo (W3C no ejecuta React en un HTML estático). Usar Nu HTML Checker https://validator.w3.org/nu/ y CSS Validator https://jigsaw.w3.org/css-validator/ mediante upload/textarea o sus servicios oficiales. Capturar el primer resultado real, guardar mensajes íntegros, archivo/linea, categoría y causa, aplicar fixes y volver a validar. Guardar diff/snippets antes y después y captura/log final. Si el baseline es limpio, reportarlo honestamente; no fabricar errores. Si se hace demostración controlada en una copia, etiquetarla como tal, no como defecto observado de la app. Verificar teclado y contraste aparte (validadores no prueban toda accesibilidad ni rendimiento). Gate: cero errores o explicar bloqueo real, registrar todas las advertencias.
5. Informe + entrega (objetivo 7 min): completar las cinco secciones con evidencias reales; explicar compatibilidad, accesibilidad, rendimiento (sin prometer mejoras no medidas), mantenibilidad y cumplimiento. Incluir README y ZIP sin node_modules, secretos ni datos ajenos. Revisar ZIP y ejecutar desde instrucciones, guardar tiempo para entrega manual. Gate: checklist completa; no subir automáticamente.

Los tiempos son presupuestos del plan, no una promesa de ejecución. Priorizar el informe y validación sin omitir funcionalidad.

## Evidencias y entregables

- evidence/mongo-import.txt, mongo-queries.txt
- evidence/api-tests.txt
- evidence/ui-*.png
- evidence/html-before.*, html-after.* y css-before.*, css-after.*
- evidence/issues.md: ID, validator, mensaje exacto, categoría, ubicación, causa, before, after, re-test, evidencia.
- docs/VALIDATION_REPORT.md o PDF final: cinco secciones de la rúbrica.
- README.md, package-lock.json, código, dataset sintético, instrucciones de importación y nota de procedencia.

## Bloqueos / decisiones

- adoptions.json no encontrado en búsqueda de archivos de Documents, Downloads y Projects. El usuario autorizó crear un sustituto sintético y aprobó el esquema; archivo creado en data/adoptions.json. No se conoce si el profesor acepta sustituir el archivo original.
- Nombre de BD contradictorio en PDF: propuesta adoptions, no decisión aprobada.
- Dirección de orden y herramientas concretas propuestas; confirmar esquema y política del curso al implementar.
- Batch 1: MongoDB 8.0.38 en Podman, puerto 27018, base/colección adoptions. Importación y consultas comprobadas: 24 documentos, AdoptionID 14 y seis resultados de UniversityID 100724. Evidencias en evidence/.
- Batch 2: API Express 5 y driver MongoDB, tres endpoints verificados mediante siete pruebas de integración HTTP con la base real. Logs red/green en evidence/.
- Batch 3: frontend React con paleta aprobada en [DESIGN.md](DESIGN.md); tres consultas verificadas en Terminal Browser (24, 1 y 6 registros). Evidencias en ../evidence/. Validación W3C realizada: HTML 0 mensajes; CSS 0 errores, 22 advertencias intencionales de responsive. Ver [informe](VALIDATION_REPORT.md).
