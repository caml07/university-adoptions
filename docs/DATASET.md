# Dataset de adopciones académicas

Estado: esquema aprobado por el usuario; dataset sintético creado en [data/adoptions.json](../data/adoptions.json).

El PDF exige AdoptionID, UniversityID y una fecha de adopción; no describe
el resto del esquema ni define el significado de la adopción. Se propone
interpretarla como la adopción de un libro de texto por una universidad
para un curso. Los datos serán ficticios y no representarán adopciones
reales ni el archivo original del libro.

## Contrato

| Campo | Tipo | Regla |
|---|---|---|
| AdoptionID | entero positivo | Único |
| UniversityID | entero positivo | Puede repetirse |
| AdoptionDate | string ISO YYYY-MM-DD | Fecha válida, ordenable |
| UniversityName | string | Nombre ficticio, consistente por UniversityID |
| BookTitle | string | Título ficticio |
| CourseCode | string | Código de curso ficticio |

Ejemplo incluido en el archivo:

```json
{
  "AdoptionID": 14,
  "UniversityID": 100724,
  "AdoptionDate": "2026-08-17",
  "UniversityName": "Northbridge University",
  "BookTitle": "Foundations of Web Development",
  "CourseCode": "CS-301"
}
```

## Cobertura

- 24 registros deterministas, 4 universidades ficticias, IDs únicos de 1 a 24.
- Al menos 3 registros para UniversityID 100724, incluido AdoptionID 14.
- Fechas no ordenadas en el JSON, con fechas repetidas para verificar desempate.
- Un ID inexistente (9999) y una universidad inexistente (999999) para probar respuestas vacías/404.
- Sin datos personales; no inventar errores en el informe de validación.
- Guardar en data/adoptions.json como array; importar mediante mongoimport --jsonArray.
- Si se consigue el dataset oficial, revisar esquema y adaptar importación y pruebas.

La sustitución fue autorizada por el usuario, no confirmada por el profesor.
