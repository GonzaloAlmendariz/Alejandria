---
en: rounding percentages, largest remainder method
simbolos: []
alias: [porcentajes que no suman 100, suma 99, suma 101, redondear, redondeo, método del resto mayor, decimales, largest remainder]
preguntas: ["¿Por qué mis porcentajes suman 101?", "¿Redondeo antes o después de restar?"]
respuesta: "Cada redondeo mueve hasta medio punto, y esos errores no siempre se compensan. Es normal que la suma dé 99 o 101. Se avisa en una nota."
formula: |
  $$\n{1}{43}+\n{2}{29+29}=\n{3}{101}$$
  1 abajo | 42.86 exacto: 3 de 7 personas
  2 arriba | 28.57 exacto: 2 de 7, dos veces
  3 abajo | los tres subieron
  lee | cuarenta y tres más veintinueve más veintinueve da ciento uno, aunque los porcentajes exactos sumen cien.
figura: redondeo-total
calculadora: redondeo-total
confunde:
  - [cuanta-gente, "Redondear a un entero mueve medio punto como máximo. El margen de una encuesta es de varios. Por eso los decimales casi nunca aportan."]
---
## La idea
Un porcentaje exacto como 42.86 se escribe 43. El cambio es de 0.14 puntos. Con tres o más respuestas, los cambios se suman, y a veces pasan de medio punto en total: la tabla da 99 o 101.

**No es un error,** y es más común de lo que parece. Si todos los repartos son igual de probables:

| Respuestas | Veces que la suma da 100 |
|--:|--:|
| 2 | siempre, salvo empates en .5 |
| 3 | 75 % |
| 4 | 67 % |
| 5 | 60 % |
| 10 | 43 % |

**Qué se hace:**
1. **Una nota:** "Los porcentajes pueden no sumar 100 por el redondeo". Es lo más honesto y lo más usado.
1. **El resto mayor,** si la suma tiene que dar 100, como en un gráfico circular o un reparto de cupos. Se toma la parte entera de cada uno y los puntos que faltan se dan a los que tenían los decimales más grandes.

**Se redondea una sola vez, al final.** Las sumas, las restas y los promedios se hacen con los números completos.

## Un ejemplo resuelto
De 7 personas, 3 eligen A, 2 eligen B y 2 eligen C. Con el resto mayor:

| | Exacto | Entero | Decimales | Se le da | Queda |
|:--|--:|--:|--:|--:|--:|
| A | 42.86 | 42 | 0.86 | 1 | 43 |
| B | 28.57 | 28 | 0.57 | 1 | 29 |
| C | 28.57 | 28 | 0.57 | 0 | 28 |

:::anota
$$100-(\n{1}{42+28+28})=\n{2}{2}$$
1 abajo | las partes enteras
2 arriba | puntos por repartir
:::

Suma 100, y aparece otro problema: B y C tenían lo mismo y ahora no. Con empates, es mejor la nota.

## Problemas
### Suma de una tabla
Los porcentajes exactos son 14.4, 27.4, 35.4 y 22.8. Se redondean al entero. ¿Cuánto suman los redondeados?
:::respuesta 99 0.1
Correcto.
:::
:::si 100
Esa es la suma de los exactos.
:::
:::pista
Redondea uno por uno: 14, 27...
:::
:::solución
$14+27+35+23=99$. Tres bajaron 0.4 y uno subió 0.2.
:::
### Cambio entre dos años
La aprobación pasó de 38.6 % a 43.4 %. En la tabla dice 39 y 43. ¿Cuántos puntos subió, redondeado al entero?
:::respuesta 5 puntos 0.1
Correcto. La tabla parece decir 4.
:::
:::si 4
Restaste los redondeados. El cambio exacto es 4.8.
:::
:::pista
Resta primero y redondea después.
:::
:::solución
$43.4-38.6=4.8$, que se escribe 5. Se agrega una nota, porque alguien va a restar 43 menos 39.
:::
### Decimales en una encuesta
Una encuesta de 400 personas informa que el 43.27 % aprueba. ¿Cuántos decimales van?
:::opciones
- Ninguno: el margen es de unos 5 puntos :: Correcto. Los decimales prometen una precisión que no existe.
- Dos, para ser exactos :: Son exactos sobre la muestra. Sobre la población no se sabe ni la cifra de las unidades.
- Uno, siempre :: Con miles de casos puede tener sentido. Con 400, no.
:::
:::pista
¿Cuál es el margen con 400 personas?
:::
:::solución
En el anexo, para quien vaya a calcular, sí puede ir un decimal.
:::

## Cuándo no vale
- **En respuesta múltiple** los porcentajes no tienen por qué sumar 100. Ahí la nota dice otra cosa: "Podían dar más de una respuesta".
- **El resto mayor cambia un dato.** Un 28.57 escrito como 28 está mal redondeado a propósito. No se usa en tablas que otros van a citar.
- **Con montos,** los centavos sí importan. Un presupuesto tiene que cuadrar exacto.
- **Cuántos decimales mostrar** en cada tipo de cifra está en [[cifras-redondeo]].

## En R
```r
x <- c(3, 2, 2); p <- 100 * x / sum(x); c(sum(round(p)), sum(p))         # 101 y 100
resto <- function(p) { e <- floor(p); k <- order(p - e, decreasing = TRUE)[seq_len(round(100 - sum(e)))]; e[k] <- e[k] + 1; e }
resto(p)                                                                 # 43 29 28
set.seed(1); mean(replicate(20000, { q <- rexp(4); sum(round(100 * q / sum(q))) == 100 }))    # cerca de 0.67
```

## Para el informe
"Los porcentajes pueden no sumar 100 por el redondeo. Las diferencias se calcularon antes de redondear."

## Dónde leerlo
<a href="https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-tables" target="_blank" rel="noreferrer">La guía de tablas del gobierno británico</a>, en inglés, explica cuánto redondear según el lector. Con qué frecuencia la suma falla se estudia en <a href="https://www.math.uni-augsburg.de/emeriti/pukelsheim/1996c.pdf" target="_blank" rel="noreferrer">un artículo de Happacher y Pukelsheim</a>, más técnico.
