---
en: Peruvian National Household Survey
simbolos: []
alias: [enaho, encuesta nacional de hogares, inei, sumaria, factor07, mieperho, facpob07, conglome, base de hogares, factor de expansión de la enaho]
preguntas: ["¿Cómo se usa la ENAHO?", "¿Qué factor de expansión pongo?", "¿Sirve la ENAHO para un distrito?"]
respuesta: "Es la encuesta anual de hogares del INEI. De ella salen la pobreza y las condiciones de vida del Perú, a nivel nacional y por departamento."
formula: |
  $$\n{1}{w_{\text{persona}}}=\n{2}{\text{FACTOR07}}\times\n{3}{\text{MIEPERHO}}$$
  1 abajo | a cuántas personas representa un hogar
  2 arriba | a cuántos hogares representa
  3 abajo | miembros del hogar
  lee | el factor del hogar, multiplicado por las personas que viven en él.
figura: enaho
confunde:
  - [factor-expansion, "**\"Con FACTOR07 ya sale el porcentaje de personas pobres.\"** Es falso. Ese factor cuenta hogares. La pobreza se publica en personas, y los hogares pobres suelen ser más grandes. La otra ficha explica cómo se construye un factor. Esta, cuál usar aquí."]
---
## La idea
La ENAHO visita hogares todos los meses del año y pregunta por vivienda, educación, salud, empleo, ingresos y gastos. Estos son los datos del diseño de 2024, según su ficha técnica:

| Dato | ENAHO 2024 |
|:--|:--|
| Muestra | 36 594 viviendas en 5359 conglomerados |
| Diseño | Por áreas, estratificado, independiente en cada departamento |
| Resultados anuales | País, urbano y rural, regiones naturales y 24 departamentos |
| Resultados trimestrales | País, urbano y rural |
| Fuera de la muestra | Cuarteles, cárceles, hospitales, hoteles |
| Panel | Cerca de un tercio de las viviendas se visita cada año |

**La base viene en archivos,** uno por tema. La **sumaria** tiene una fila por hogar, con el gasto, la línea de pobreza y la condición de pobreza ya calculados.

**Para unir archivos** se usan las llaves:

- De hogar: `CONGLOME`, `VIVIENDA` y `HOGAR`.
- De persona: las tres anteriores y `CODPERSO`.

**El factor depende de la fila.** En la sumaria es `FACTOR07` y cuenta hogares. En el archivo de miembros es `FACPOB07` y cuenta personas. Los demás archivos traen el suyo, y el diccionario de cada año dice cuál es.

## Un ejemplo resuelto
Tres hogares inventados:

| Hogar | FACTOR07 | Miembros | ¿Pobre? | Personas que representa |
|:--|:--|:--|:--|:--|
| A | 200 | 5 | Sí | 1000 |
| B | 300 | 2 | No | 600 |
| C | 250 | 4 | No | 1000 |

:::anota
$$\frac{\n{1}{1000}}{1000+600+1000}=\n{2}{38.5\,\%}$$
1 arriba | personas en hogares pobres
2 abajo | de las personas; de los hogares es 26.7 %
:::
**Las dos cifras son correctas y dicen cosas distintas.** El INEI publica la primera.

## Problemas
### Personas en situación de pobreza
Tres hogares tienen factores 100, 300 y 250, y 6, 3 y 2 miembros. Solo el primero es pobre. ¿Qué porcentaje de las personas es pobre?
:::respuesta 30 %
Correcto.
:::
:::si 15.4
Ese es el porcentaje de hogares: 100 de 650. Falta multiplicar por los miembros.
:::
:::si 54.5
Contaste personas y no usaste el factor: 6 de 11. Cada hogar representa a otra cantidad.
:::
:::pista
El primer hogar representa a $100\cdot6$ personas.
:::
:::solución
$$\frac{600}{600+900+500}=\frac{600}{2000}=30\,\%$$
:::
### Resultado para un distrito
Un cliente pide la pobreza de su distrito con la ENAHO del último año. En la base hay 40 hogares de ahí. ¿Qué respondes?
:::opciones
- Que la encuesta llega a departamento, y que para distritos hay un mapa de pobreza :: Correcto. Con 40 hogares de dos o tres manzanas el margen es enorme, y la muestra no se diseñó para ese distrito.
- La cifra de los 40 hogares, con su margen :: Los conglomerados de ese distrito son muy pocos: ni el margen sale confiable.
- La cifra del departamento, porque el distrito está adentro :: Un distrito puede ser muy distinto de su departamento. Se puede dar como referencia, con su nombre.
:::
:::pista
¿Hasta qué nivel dice la ficha técnica que hay resultados?
:::
:::solución
La primera. Ese mapa combina la encuesta con el censo, como explica la ficha de [[areas|áreas pequeñas]].
:::
### Unión de la sumaria con educación
Quieres los años de estudio de cada persona junto con la condición de pobreza de su hogar. ¿Cómo unes los archivos?
:::opciones
- Por conglomerado, vivienda y hogar: varias personas para cada hogar :: Correcto. La sumaria tiene una fila por hogar, y su dato se repite en cada miembro.
- Por conglomerado, vivienda, hogar y persona :: La sumaria no tiene el código de persona.
- Por el orden de las filas :: Los archivos no tienen las mismas filas. Quedarían datos de una casa en otra.
:::
:::pista
¿Qué llaves existen en los dos archivos?
:::
:::solución
La primera. Después de unir se cuentan las filas: deben ser las mismas que en educación.
:::

## Cuándo no vale
- **El 07 del factor no es un código eterno.** Indica las proyecciones de población usadas, las del censo de 2007. Si el INEI cambia de censo, cambian el nombre y la serie, y hay que volver a bajar los años anteriores.
- **Una persona puede informar por otra.** En opiniones contesta la persona elegida. En gastos informa quien maneja el dinero.
- **Comparar años** pide revisar si cambiaron la pregunta y el marco.
- **Los datos de esta ficha son de 2024.** Para otro año se abre la ficha técnica de ese año.

## En R
```r
f <- c(200, 300, 250); m <- c(5, 2, 4); pobre <- c(1, 0, 0)
round(100 * c(hogares = weighted.mean(pobre, f), personas = weighted.mean(pobre, f * m)), 1)   # 26.7 38.5
# con la base:
# d <- svydesign(ids = ~CONGLOME, strata = ~ESTRATO, weights = ~I(FACTOR07 * MIEPERHO),
#                data = sumaria, nest = TRUE)
```
En la ficha técnica el sorteo es independiente en cada departamento. Si tienes el departamento, cruza `ESTRATO` con él.

## Para el informe
:::anota
"Fuente: {1:INEI, ENAHO 2024}. Cálculos propios. {2:Los porcentajes son de personas.}"
1 arriba | la institución, la encuesta y el año
2 abajo | si son hogares, se dice
:::

## Dónde leerlo
- <a href="https://proyectos.inei.gob.pe/iinei/srienaho/Descarga/DocumentosMetodologicos/2024-63/01_Ficha_Tecnica.pdf" target="_blank" rel="noreferrer">INEI, ficha técnica de la ENAHO 2024</a>, abierta.
- <a href="https://proyectos.inei.gob.pe/iinei/srienaho/Descarga/DocumentosMetodologicos/2023-55/20_Diccionario_2023.pdf" target="_blank" rel="noreferrer">INEI, diccionario de la ENAHO 2023</a>, abierto. Dice las llaves y los factores de cada archivo.
