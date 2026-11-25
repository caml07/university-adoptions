# Chapter 14 — Project 2

Signature Assignment de Web Development II (COP3851).

Proyecto en fase de planificación. API de adopciones con Node.js, MongoDB
en Podman y frontend React, acompañado de un informe de validación W3C.

- [Plan y requisitos](PLAN.md)
- [Rúbrica de evaluación](RUBRIC.md)
- [Contrato y procedencia del dataset sintético](DATASET.md)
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

La API y el frontend todavía no están implementados.
