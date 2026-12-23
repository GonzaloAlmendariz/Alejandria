# Cómo se escribe una ficha

El id, el título, el capítulo, la clase y lo que necesita salen de `contenido/temario.txt`. El resto va en `contenido/fichas/<id>.md`.

## Cabecera
`en`, `simbolos`, `alias`, `preguntas`, `respuesta` (hasta 25 palabras), `formula`, `figura`, `calculadora`, `ejercicios` (ids del banco), `apuesta` (`p`, `o` con la correcta primero, `x`), `confunde` (pares id y texto), `borrador`, `falta`.

## Secciones
La idea, Notación, Definición y supuestos, Teorema, Demostración, Comprobarlo a mano, Un ejemplo resuelto, Problemas, Cuándo no vale, En R, Para el informe, De vuelta a Lohr (o Dónde leerlo) y Explícalo sin mirar. Una figura extra es `## Figura nombre | Título`.

- **Notación:** una fila por símbolo, `- símbolo | qué es | en las cuatro casas`.
- **Teorema:** cada `### a. …` va en la banda azul. **Demostración:** un `###` por paso.

## Bloques
Se abren con `:::` y se cierran con `:::`.

- Al lado de un paso: `:::usa id-de-ficha`, `:::casas`, `:::nota Título`, `:::cuenta Título`.
- En un problema: `:::respuesta valor [tolerancia]`, `:::si valor` para un error previsible, `:::opciones` (la primera es la correcta, `texto :: explicación`), `:::pista` y `:::solución`.
- En un capítulo: `:::margen Título`.

Un término enlazado es `[[id|texto]]` y una cita, `@lohr(2.3)`.

## Comprobación
En `verificacion/capNN.py`, `comprueba("id", …)` recibe los valores recalculados de cada `:::respuesta`, en orden. Si falta una ficha, `npm run cuentas` falla.
