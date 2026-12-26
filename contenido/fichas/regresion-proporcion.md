---
en: fractional logit, fractional response regression, beta regression
simbolos: []
alias: [regresión fraccional, fractional logit, fractional response, regresión beta, beta regression, resultado entre 0 y 1, parte del ingreso, quasibinomial]
preguntas: ["Mi resultado es un porcentaje por hogar. ¿Qué regresión uso?", "¿Qué hago con los que tienen 0 % y 100 %?"]
respuesta: "Si cada caso trae un porcentaje, se usa la misma curva de la logística con errores robustos. Los ceros y los cienes entran sin ningún arreglo."
formula: |
  $$\n{1}{20\,\%}\;\to\;\n{2}{50\,\%}$$
  1 arriba | tierra con riego, sin crédito
  2 abajo | tierra con riego, con crédito
  lee | de veinte a cincuenta por ciento de la tierra.
figura: regresion-proporcion
confunde:
  - [si-no, "En la logística cada caso es un sí o un no. Aquí cada caso es una parte: 0, 35 u 80 %."]
  - [pesos-regresion, "**\"El promedio de los porcentajes es el porcentaje total.\"** Es falso si los casos son de distinto tamaño. Hay que decidir si cada hogar cuenta uno o cuenta su tierra."]
---
## La idea
Qué parte del ingreso va a comida. Qué parte de la tierra tiene riego. Qué parte del horario se dictó en la lengua del alumno. **Cada hogar, parcela o aula trae un número entre 0 y 100 %.**

- **Una recta** puede predecir 110 %, como en [[recta-si-no]].
- **Pasar cada porcentaje a logit** no se puede: el logit de 0 y el de 100 % no existen, y suele haber muchos.
- **La salida:** modelar el **promedio** con la curva de la logística. No se transforma ningún dato.

:::anota
$$\operatorname{logit}\bigl(\n{1}{\text{promedio de }y}\bigr)=\alpha+\beta x$$
1 arriba | se transforma el promedio, no cada caso
:::

Aquí $y$ es la parte de cada hogar, $x$ es la variable que explica, y $\alpha$ y $\beta$ son números que se estiman. Se calcula con el mismo programa de la logística. Como los datos no son unos y ceros, el error estándar común no vale. **Se piden errores robustos.**

**Otra opción, la regresión beta,** describe toda la forma de los porcentajes y no solo su promedio. No acepta ceros ni cienes.

**Si se conocen los conteos,** por ejemplo 12 de 40 alumnos por aula, se usa la logística con esos conteos. Un 30 % de 40 alumnos informa más que un 30 % de 10.

## Un ejemplo resuelto
Parte de la tierra con riego en ocho hogares. Son datos inventados.

| | Parte con riego, en % | Promedio |
|:--|:--|--:|
| Sin crédito | 0, 0, 20, 60 | 20 |
| Con crédito | 0, 40, 60, 100 | 50 |

:::anota
$$\operatorname{logit}(0.5)-\operatorname{logit}(0.2)=\n{1}{0}-\n{2}{(-1.39)}=1.39$$
1 abajo | momios de 1: mitad y mitad
2 arriba | momios de 0.25
:::

El coeficiente es 1.39, y $e^{1.39}=4$. **Se informa en puntos:** el crédito va con 30 puntos más de tierra con riego.

Tres de los ocho hogares tienen 0 y uno tiene 100 %. Todos entraron en la cuenta.

## Problemas
### De los momios al porcentaje
Sin capacitación, el promedio es 50 % de las parcelas con abono. El coeficiente multiplica los momios por 3. ¿Qué promedio se espera con capacitación?
:::respuesta 75 0.3 %
Correcto.
:::
:::si 150
Se multiplican los momios, no el porcentaje. Un porcentaje no pasa de 100.
:::
:::si 53
El 3 no son puntos. Son veces, sobre los momios.
:::
:::pista
Los momios de 50 % son 1. Con capacitación son 3. ¿Qué porcentaje es $3/(1+3)$?
:::
:::solución
$3/4=75\,\%$.
:::
### Hogares o hectáreas
Un hogar riega 9 de sus 10 hectáreas. Otro riega 95 de sus 190. ¿Qué porcentaje de toda la tierra tiene riego?
:::respuesta 52 0.3 %
Correcto.
:::
:::si 70
Ese es el promedio de 90 y 50 %, donde cada hogar cuenta uno.
:::
:::si 50
Ese es solo el hogar grande.
:::
:::pista
Suma las hectáreas con riego y divide entre todas.
:::
:::solución
$104/200=52\,\%$. La regresión sin pesos responde por el hogar promedio, que es 70 %. Con la tierra como peso, responde por la hectárea promedio.
:::
### Muchos en cero
En un estudio de gasto en salud como parte del ingreso, el 60 % de los hogares tiene 0 %. ¿Qué conviene?
:::opciones
- Informar aparte cuántos gastan y cuánto gastan los que gastan :: Correcto. El promedio solo mezcla dos preguntas.
- Cambiar los ceros por 0.001 y usar regresión beta :: El resultado depende del número que se eligió.
- Quitar los ceros :: Responde por los que gastan y deja fuera al resto.
:::
:::pista
¿Quien gasta 0 % se parece a quien gasta 2 %?
:::
:::solución
El modelo del promedio sigue siendo válido para el promedio. Para entender qué pasa se separan las dos partes, como en [[muchos-ceros]].
:::

## Cuándo no vale
- **Con conteos conocidos** se usa la logística con sus totales.
- **Si las partes suman 100 % entre varias,** como la distribución del gasto en cinco rubros, se necesita un modelo para todas a la vez. Una por una pueden no sumar.
- **Un cambio porcentual no es una parte.** Puede pasar de 100 % y ser negativo.
- **El coeficiente se lee en momios.** En el informe van los promedios que predice.
- **Hay tres partes o más.** Se modelan juntas para que sumen 100: [[reparto-resultado]].

## En R
```r
credito <- rep(0:1, each = 4); riego <- c(0, 0, .2, .6, 0, .4, .6, 1)
m <- glm(riego ~ credito, family = quasibinomial)
round(coef(m)[2], 2); round(exp(coef(m)[2]), 1)          # 1.39 y 4
round(predict(m, data.frame(credito = 0:1), type = "response"), 2)   # 0.2 y 0.5
# sandwich y lmtest: coeftest(m, vcov = vcovHC(m))
```

## Para el informe
"Los hogares con crédito riegan en promedio el 50 % de su tierra, y los demás el 20 %. Se usó un modelo para proporciones con errores robustos. Cada hogar cuenta igual, sin importar el tamaño de su tierra."

## Dónde leerlo
<a href="https://m-clark.github.io/posts/2019-08-20-fractional-regression" target="_blank" rel="noreferrer">Michael Clark</a> compara varias maneras de hacerlo en R y muestra que los coeficientes coinciden. En inglés.
