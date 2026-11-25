# Dirección visual — University Textbook Adoption Portal

Referencia visual: https://dribbble.com/shots/27500983-University-Website-UI-Design

Paleta elegida por el usuario: https://coolors.co/6b6054-929487-a1b0ab-c3dac3-d5ecd4

| Token CSS propuesto | Hex | Uso |
|---|---|---|
| --stone-brown | #6B6054 | Navegación y acciones principales con texto blanco |
| --grey-olive | #929487 | Superficies secundarias |
| --ash-grey | #A1B0AB | Separación y superficies secundarias |
| --tea-green | #C3DAC3 | Tarjetas y selección |
| --frosted-mint | #D5ECD4 | Fondo y paneles |
| --ink | #252A25 | Texto oscuro de apoyo |
| --white | #FFFFFF | Texto sobre Stone Brown |

Contrastes calculados (WCAG, texto normal AA >= 4.5:1):
blanco sobre Stone Brown 6.13:1; ink sobre Grey Olive 4.74:1,
Ash Grey 6.48:1, Tea Green 9.84:1 y Frosted Mint 11.68:1.
No usar texto blanco sobre los colores claros.

Implementación: interfaz institucional en inglés, encabezado editorial de
registro académico, formulario con tres modos, tabla semántica y sello
de catálogo como detalle visual. Sin imágenes externas ni bibliotecas CSS.
Pruebas de las tres consultas realizadas en navegador. Queda pendiente
la validación W3C y la auditoría completa de accesibilidad.
