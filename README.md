# Chapter 14 — Project 2

Signature Assignment de Web Development II (COP3851).

API de adopciones con Node.js y MongoDB en Podman, con frontend React.
Informe de validación W3C completado: [reporte](docs/VALIDATION_REPORT.md).

- [Plan y requisitos](docs/PLAN.md)
- [Rúbrica de evaluación](docs/RUBRIC.md)
- [Contrato y procedencia del dataset sintético](docs/DATASET.md)
- [Datos de adopciones](data/adoptions.json)
- [Enunciado original (copia local)](sources/Chapter%2014%20Project%202.pdf)

## Base de datos local

Requiere Podman. Desde la raíz del repositorio:

```sh
bash scripts/mongo-setup.sh
```

El script inicia MongoDB 8.0 en un contenedor aislado, crea los índices,
importa el dataset sintético mediante upsert y verifica las consultas
del enunciado. Puede ejecutarse de nuevo sin duplicar registros.

- URI local: `mongodb://127.0.0.1:27018/adoptions`
- Base y colección: `adoptions` (se usa el nombre solicitado en el texto del PDF).
- Sin autenticación, limitado a loopback y datos ficticios; no apto para producción.
- Evidencia: [importación](evidence/mongo-import.txt) y [consultas](evidence/mongo-queries.txt).

Para detener MongoDB sin eliminar los datos:

```sh
podman stop cop3851-ch14-project2-mongo
```

Para reanudarlo, ejecutar nuevamente el script. No se configura inicio automático.

## API REST

Con MongoDB activo, ejecutar:

```sh
npm ci
npm run build
npm start
```

La aplicación y la API escuchan en http://127.0.0.1:3090 por defecto. Variables opcionales:
`PORT`, `MONGODB_URI` y `MONGODB_DB`.

| Método y ruta | Resultado |
|---|---|
| GET /api/adoptions | Array ordenado por fecha ascendente e ID |
| GET /api/adoptions/14 | Objeto de adopción |
| GET /api/adoptions/university/100724 | Array de seis adopciones |

Los IDs no válidos devuelven 400; una adopción inexistente, 404;
una universidad sin registros, un array vacío con 200.

`npm test` ejecuta siete pruebas HTTP contra el MongoDB local.
Evidencia: [resultados](evidence/api-tests.txt).
El build de React se sirve desde Express en el mismo origen. Para desarrollo,
con la API activa, ejecutar `npm run dev`; Vite usa un proxy para /api.
Los tres modos de búsqueda fueron verificados en Terminal Browser.
Capturas y resultados en `evidence/ui-*`.
Ver [diseño](docs/DESIGN.md).

## Validación W3C

Ver [informe de validación](docs/VALIDATION_REPORT.md) y [registro de mensajes](docs/ISSUES.md). HTML final: 0 mensajes. CSS final: 0 errores y 22 advertencias intencionales de responsive, documentadas.
