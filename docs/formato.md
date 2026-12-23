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

## Guías, `contenido/guias/<id>.md`
Cabecera: `orden`, `titulo` y `preguntas` (como las buscaría). El cuerpo son entre tres y cinco pasos con `##`. Un paso puede llevar `:::calculadora <id> campo=valor` con una calculadora ya rellena, y `:::copia` con un texto listo para copiar.

## Historias, `contenido/historias/<id>.md`
Cabecera: `titulo`, `anio` (negativo si es antes de Cristo), `cuando` si no basta el año, `lugar`, `capitulos` que cierra, `fichas` y `linea`. Después del relato van tres secciones: `## Qué te queda`, `## Lo que no se sabe` (o `## Lo que está en disputa`) y `## Fuentes`. Sin alguna de ellas no compila.

## Laboratorio, `contenido/laboratorio/<id>.md`
```
orden: 1
titulo: La montaña antes de verla
capitulo: 1
fichas: [error-estandar]    # la primera recibe la explicación escrita y el gemelo
linea: "Una frase para la lista."
apuesta:
  p: "¿Qué se apuesta?"
  unidad: soles             # o bien `o: [correcta, otra, otra]`
  min: -100                 # si no se pone, no acepta negativos; también hay `max`
  rangos:
    - [20, 1000, "Qué confundió quien apostó en este rango."]
```
El cuerpo es el encargo. Después van `## Después` (la explicación), `## Se nota que lo aprendiste cuando` y `## Gemelo`, con un solo problema en el formato de las fichas. La figura se llama igual que el archivo en `JUEGOS`, dentro de `src/laboratorio/juegos.ts`, y sus números se rehacen en `verificacion/laboratorio.py`.
