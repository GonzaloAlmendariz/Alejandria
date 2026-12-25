---
en: rate of change, slope
simbolos: ["Δy/Δx"]
alias: [pendiente, tasa de cambio, ritmo de cambio, slope, rate of change, puntos por mes, velocidad de cambio, altura de una curva]
preguntas: ["¿Qué es la pendiente?", "¿Cuál es la diferencia entre el nivel y el ritmo de cambio?"]
respuesta: "La altura dice cuánto hay. La pendiente dice cuánto cambia por cada unidad que avanzas, y siempre lleva dos unidades: puntos por mes, soles por año."
formula: |
  $$\n{1}{m}=\frac{\n{2}{f(b)-f(a)}}{\n{3}{b-a}}$$
  1 arriba | la pendiente: cuánto cambia por cada paso
  2 arriba | cuánto subió o bajó, del comienzo al final
  3 abajo | cuánto avanzaste: meses, años, entrevistas
  lee | cuánto cambió la altura, dividido entre cuánto avanzaste.
figura: altura
calculadora: altura
apuesta:
  p: "Un alcalde tiene 60 % de aprobación y pierde 3 puntos al mes. Otro tiene 30 % y gana 2. Si siguen así, ¿cuándo se cruzan?"
  o: ["En 6 meses", "En 15 meses", "Nunca, la ventaja es muy grande"]
  x: "La distancia es de 30 puntos y se cierra a 5 por mes."
confunde:
  - [derivada, "**\"Quien está más arriba es quien va mejor.\"** Es falso. Se puede tener 60 % de aprobación y perder 3 puntos al mes. La altura y la pendiente se leen por separado. Aquí la pendiente es de un tramo, y en la otra ficha, de un solo punto."]
---
## Notación
- $x$ | **Lo que avanza:** meses, entrevistas, años de estudio. |
- $f(x)$ | **La altura:** cuánto hay en $x$. | 60 % en el mes 0
- $\Delta x$ | **Un avance.** Se lee "delta equis". | 1 mes
- $\Delta y$ | **Lo que cambió la altura** en ese avance. | $-3$ puntos
- $m$ | **La pendiente:** $\Delta y/\Delta x$. | $-3$ puntos por mes
- $a,\;b$ | **Dónde empieza y dónde termina el tramo.** | meses 0 y 3
- $c$ | **La altura de una recta en $x=0$.** |
- $x_0,\;x_K$ | **El comienzo y el final** de un recorrido de $K$ tramos. |
- $m_k,\;\Delta x_k$ | **La pendiente y el ancho del tramo $k$.** |

La $f$ con paréntesis se lee como una pregunta:
:::anota
$$\n{1}{f}(\n{2}{3})=\n{3}{51}$$
1 arriba | la aprobación del alcalde
2 abajo | en el mes 3
3 arriba | es de 51 %
:::

## Definición y supuestos
La **pendiente** entre $a$ y $b$ es la altura del final menos la del comienzo, repartida entre lo que avanzaste:
:::anota
$$m=\frac{\n{1}{f(b)}-\n{2}{f(a)}}{\n{3}{b-a}}=\frac{51-60}{3-0}=\n{4}{-3}$$
1 arriba | dónde terminó: 51 % en el mes 3
2 arriba | dónde empezó: 60 %
3 abajo | tres meses
4 arriba | pierde 3 puntos cada mes
lee | lo que cambió la altura, repartido entre los pasos que diste.
:::

Es positiva si sube y negativa si baja. Sus unidades son las de $f$ entre las de $x$: sin ellas no se puede leer.

La altura y la pendiente son dos preguntas distintas. Se puede estar alto y bajando.

## Teorema
### a. Pendiente de una recta
:::anota
$$f(x)=\n{1}{c}+\n{2}{m}\,\n{3}{x}$$
1 arriba | donde empieza
2 abajo | lo que suma cada paso, siempre lo mismo
3 arriba | cuántos pasos van
:::
La pendiente vale $m$ en cualquier tramo.
### b. Altura a partir de las pendientes
:::anota
$$f(x_K)=\n{1}{f(x_0)}+\n{2}{\sum_k}\;\n{3}{m_k}\,\n{4}{\Delta x_k}$$
1 arriba | la altura del comienzo
2 abajo | suma, tramo por tramo
3 arriba | el ritmo de ese tramo
4 abajo | cuánto duró
:::
### c. Pendiente total como promedio
La de todo el recorrido es el promedio de las de cada tramo, pesadas por su ancho.

## Demostración
**El plan.** La pendiente es un cambio dividido entre un ancho. En una recta, la altura inicial se cancela y queda $m$. Para (b) se hace al revés: se multiplica cada pendiente por su ancho, y al sumar los tramos se cancelan las alturas del medio. (c) es esa suma dividida entre el ancho total.

### 1. Pendiente entre dos puntos
:::anota
$$\frac{(\n{1}{c}+mb)-(\n{1}{c}+ma)}{b-a}=\frac{m\,\n{2}{(b-a)}}{\n{2}{b-a}}=\n{3}{m}$$
1 arriba | el punto de partida entra y sale: se cancela
2 abajo | lo mismo arriba y abajo: se va
3 arriba | no quedó ni $a$ ni $b$
:::
**Queda probado (a).**
:::cuenta Del mes 1 al mes 4
Con $60-3x$, la altura pasa de 57 a 48. $\dfrac{48-57}{4-1}=-3$, igual que en cualquier otro tramo.
:::
### 2. Suma de los cambios
En cada tramo, $m_k\Delta x_k=f(x_k)-f(x_{k-1})$. Al sumarlos:
:::anota
$$\bigl(\n{1}{f(x_1)}-f(x_0)\bigr)+\bigl(f(x_2)-\n{1}{f(x_1)}\bigr)+\dots=\n{2}{f(x_K)}-\n{3}{f(x_0)}$$
1 arriba | la misma altura, una vez suma y otra resta
2 arriba | la última altura
3 abajo | la primera
:::
**Queda probado (b).**
:::usa sumatorias
Una suma en la que lo del medio se cancela.
:::
:::cuenta Tres tramos
Empieza en 40. Dos meses a $+5$, uno a $-4$ y tres a $+1$:
:::anota
$$40+\n{1}{10}-\n{2}{4}+\n{3}{3}=49$$
1 arriba | 2 meses por 5
2 abajo | un mes de bajada
3 arriba | 3 meses por 1
:::
:::
### 3. División entre el ancho total
:::anota
$$\frac{f(x_K)-f(x_0)}{\sum\Delta x_k}=\frac{\n{1}{\sum m_k\Delta x_k}}{\n{2}{\sum\Delta x_k}}$$
1 arriba | cada ritmo, contado tantas veces como duró
2 abajo | todo el tiempo que pasó
:::
**Queda probado (c).**
:::cuenta El mismo recorrido
Sube de 40 a 49 en seis meses: 1.5 por mes. Por tramos: $\dfrac{2\cdot5+1\cdot(-4)+3\cdot1}6=\dfrac96$.
:::
:::nota Relación con la integral
Sumar pendiente por ancho es la idea de la [[pedacitos|integral como suma]].
:::

## Un ejemplo resuelto
**Dos alcaldes.** A tiene 60 % y pierde 3 puntos por mes. B tiene 30 % y gana 2.
- Alturas después de $t$ meses: $60-3t$ y $30+2t$.
- Se igualan cuando la ventaja se acaba:
:::anota
$$\n{1}{30}=\n{2}{5}\,t\qquad t=\n{3}{6}$$
1 arriba | la ventaja de A al empezar
2 abajo | cada mes A pierde 3 y B gana 2
3 arriba | meses; los dos quedan en 42 %
:::
- En el mes 3, A todavía está más alto (51 contra 36) pero sigue bajando.

**El margen de error.** Con 400 entrevistas es de 4.9 puntos y con 900, de 3.3.
:::anota
$$\frac{\n{1}{3.3-4.9}}{\n{2}{900-400}}=\n{3}{-0.0032}$$
1 arriba | el margen bajó 1.6 puntos
2 abajo | con 500 entrevistas más
3 arriba | puntos por cada entrevista; baja, por eso el menos
:::
Son 0.32 puntos menos por cada 100 entrevistas, **en promedio**. Las primeras cien de ese tramo ayudaron más que las últimas.

## Problemas
### Pendiente de la anemia infantil
En una región, la anemia infantil fue de 26 % el primer año, 27.5 % el segundo y 29 % el tercero. ¿Cuál fue la pendiente entre el primero y el tercero, en puntos por año?
:::respuesta 1.5
Correcto.
:::
:::si 3
Ese es el cambio total. Falta dividir entre los años.
:::
:::pista
Cuenta los años que pasan entre la primera medición y la última, no las mediciones.
:::
:::pista
$(29-26)/2$.
:::
:::solución
Sube de 26 a 29 % en 2 años: $(29-26)/2=1.5$ puntos por año.
:::
### Altura final
Una aprobación empieza en 50. Baja 4 puntos por mes durante 3 meses y luego sube 2 por mes durante 5. ¿En cuánto termina?
:::respuesta 48
Correcto.
:::
:::si 72
La primera pendiente es negativa.
:::
:::pista
Calcula por separado cuánto cambia en cada tramo. Uno baja y el otro sube.
:::
:::pista
$50-12+10$.
:::
:::solución
Baja $4\cdot3=12$ y sube $2\cdot5=10$. Termina en $50-12+10=48$.
:::
### Pendiente de ocho meses
En ese mismo caso, ¿cuál fue la pendiente de los 8 meses?
:::respuesta -0.25
Correcto.
:::
:::si -1 sin-pesos
Promediaste $-4$ y $2$ sin mirar cuánto duró cada una.
:::
:::pista
De 50 a 48 en 8 meses.
:::
:::solución
:::anota
$$\frac{\n{1}{48-50}}{\n{2}{8}}=-0.25$$
1 arriba | del comienzo al final perdió 2 puntos
2 abajo | 3 meses de bajada y 5 de subida
:::
Bajó 0.25 puntos por mes.
:::
### Inflación y precios
Un titular dice: "La inflación bajó de 8 % a 6 %". ¿Qué pasó con los precios?
:::opciones
- Siguieron subiendo, más despacio :: Correcto. La inflación ya es una pendiente. Bajó la pendiente, no la altura.
- Bajaron 2 % :: Para eso la inflación tendría que ser negativa.
- Se quedaron iguales :: Con 6 % de inflación, suben.
:::
:::pista
¿La inflación es una altura o un ritmo?
:::
:::solución
Siguieron subiendo.
:::
### Unidades de una pendiente
Un informe dice: "La pendiente es 0.04". ¿Qué le preguntarías?
:::pista
¿De qué, y por cada cuánto?
:::
:::solución
Las dos unidades. 0.04 puntos por entrevista, 0.04 soles por año y 0.04 de proporción por año de estudio son cosas muy distintas. Al pasar de meses a años, además, se multiplica por 12.
:::

## Cuándo no vale
- **La pendiente de un tramo no dice qué pasó adentro.** Pudo subir y bajar.
- **Seguir la recta más allá de los datos** supone que nada cambia. La aprobación del ejemplo llegaría a cero en 20 meses.
- **En una encuesta,** las dos alturas tienen error. La pendiente entre ellas también, y suele ser grande.
- **Qué es una función y cómo se lee su gráfico** está explicado desde el comienzo en [[funcion]].

## En R
```r
y <- c(60, 57, 54, 51)
diff(y)                       # cambio por mes: -3, -3, -3
cumsum(c(60, diff(y)))        # recupera la altura

(3.3 - 4.9) / (900 - 400)     # -0.0032
```

## Dónde leerlo
<a href="https://math.libretexts.org/Bookshelves/Calculus/Active_Calculus_(Boelkins_et_al.)" target="_blank" rel="noreferrer">Active Calculus</a>, en inglés. Empieza por la velocidad promedio.

## Explícalo sin mirar
1. En qué se diferencian la altura y la pendiente.
1. Qué unidades tiene una pendiente.
1. Cómo se vuelve de las pendientes a la altura.
