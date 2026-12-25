---
en: chi-square, t and F distributions
simbolos: ["χ²", "F", "gl"]
alias: [distribución chi cuadrado, distribución ji cuadrado, distribución F, F de Fisher, Snedecor, suma de cuadrados de normales]
preguntas: ["¿Qué quieren decir los dos números de una F?", "¿Cuándo sale una F y cuándo una t?"]
respuesta: "Chi cuadrado, t y F se arman con normales. La primera suma cuadrados, la t compara una estimación con su error y la F compara dos varianzas."
formula: |
  $$t=\frac{\n{1}{Z}}{\sqrt{\n{2}{\chi^2_\nu}/\n{3}{\nu}}}$$
  1 arriba | la estimación, en errores estándar reales
  2 abajo | lo que varía el error estimado
  3 abajo | los grados de libertad
  lee | la t es una normal, entre la raíz de una chi cuadrado repartida entre sus grados de libertad.
figura: ji-t-f
confunde:
  - [ji, "**\"Chi cuadrado es la prueba de una tabla.\"** Es falso que sea solo eso. Es una distribución. Aparece en la prueba de una tabla, en el intervalo de una varianza y en la prueba de razón de verosimilitud."]
  - [t-no-z, "La otra ficha dice cuándo usar la t. Esta dice de dónde sale."]
---
## La idea
Las tablas de resultados traen tres letras: $\chi^2$, $t$ y $F$. Las tres salen de la [[normal]].

**Chi cuadrado.** Toma $\nu$ normales estándar independientes, elévalas al cuadrado y súmalas:
:::anota
$$\chi^2_\nu=\n{1}{Z_1^2+Z_2^2+\cdots+Z_\nu^2}$$
1 abajo | cada cuadrado vale 1, en promedio
:::

Su media es $\nu$ y su varianza, $2\nu$. Un resultado cercano a sus grados de libertad es lo esperable por azar.

**t.** Una estimación dividida entre su error estándar sería normal si el error se conociera. Como se estima con los mismos datos, abajo hay algo que también varía. Con pocos grados de libertad, a veces ese error sale muy chico y el cociente, enorme: por eso la t tiene colas más largas.

**F.** Compara dos varianzas estimadas:
:::anota
$$F=\frac{\n{1}{\chi^2_a/a}}{\n{2}{\chi^2_b/b}}$$
1 arriba | la variación que se quiere explicar
2 abajo | la variación que queda por azar
:::

Si nada influye, las dos valen lo mismo en promedio y $F$ queda cerca de 1.

Las tres se conectan: $t^2$ con $\nu$ grados de libertad es una $F$ con 1 y $\nu$. Con $\nu$ muy grande, la $t$ es la normal, y $a\cdot F$ es una chi cuadrado.

Los **grados de libertad** son cuántos números pueden variar libremente después de estimar lo que hacía falta. Con cinco datos y su media, quedan cuatro: el quinto se deduce de los otros.

| Se pregunta | Se usa |
|:--|:--|
| ¿Un coeficiente o una diferencia es distinto de cero? | $t$ |
| ¿Varios coeficientes a la vez son cero? | $F$ |
| ¿Tres o más promedios son iguales? | $F$ |
| ¿Dos preguntas de categorías tienen relación? | $\chi^2$ |

## Un ejemplo resuelto
En 25 trabajadores, la desviación del tiempo por tarea es $s=12$ minutos. ¿Cuál puede ser la real? Con datos normales, $(n-1)s^2/\sigma^2$ es chi cuadrado con 24 grados de libertad:
:::anota
$$\sqrt{\frac{24\cdot144}{\n{1}{39.4}}}=9.4\qquad\sqrt{\frac{24\cdot144}{\n{2}{12.4}}}=16.7$$
1 abajo | el percentil 97.5, para el extremo bajo
2 abajo | el percentil 2.5, para el alto
:::

La desviación real puede estar entre 9.4 y 16.7 minutos. Con 25 casos, una desviación se conoce mal, y todo cálculo de muestra que la use hereda esa duda.

## Problemas
### Valor esperado por azar
Una tabla cruza 3 regiones con 4 respuestas. Si no hay relación, ¿cuánto vale en promedio la chi cuadrado?
:::respuesta 6
Correcto.
:::
:::si 12
Ese es el número de casillas. Los grados de libertad son $(3-1)(4-1)$.
:::
:::si 7
Sumaste filas y columnas. Se multiplican las dos, menos uno cada una.
:::
:::pista
La media es igual a los grados de libertad.
:::
:::solución
$(3-1)(4-1)=6$. Una chi cuadrado de 7 no dice nada. Una de 20, sí.
:::
### De t a F
Una regresión da $t=2.5$ para un coeficiente. ¿Cuánto vale la $F$ que prueba solo ese coeficiente?
:::respuesta 6.25
Correcto. El valor p es el mismo.
:::
:::si 5
Se eleva al cuadrado, no se duplica.
:::
:::pista
$F$ con 1 grado de libertad arriba es $t^2$.
:::
:::solución
$2.5^2=6.25$.
:::
### Prueba para cuatro regiones
Se compara el puntaje promedio de 4 regiones. ¿Por qué se usa una $F$ y no seis pruebas $t$?
:::opciones
- Con seis pruebas, alguna sale significativa por azar mucho más del 5 % de las veces :: Correcto. La $F$ hace una sola pregunta: si los cuatro promedios pueden ser iguales.
- La $t$ no sirve para promedios :: Sirve para comparar dos.
- La $F$ dice qué región es distinta :: Dice que alguna lo es. Para saber cuál, hacen falta comparaciones corregidas.
:::
:::pista
¿Cuántos pares hay entre cuatro regiones?
:::
:::solución
Hay 6 pares. Cada prueba tiene 5 % de falsos positivos, y se acumulan: [[muchas|comparaciones múltiples]].
:::

## Cuándo no vale
- **El intervalo de una varianza depende mucho de que los datos sean normales.** Con colas largas queda demasiado angosto, y tener más casos no lo arregla.
- **En una encuesta por conglomerados,** la chi cuadrado de una tabla se corrige: [[rao-scott|Rao-Scott]]. Los grados de libertad son los conglomerados menos los estratos, no las personas.
- **Una $F$ grande no dice qué es distinto** ni si importa.

## En R
```r
sqrt(24 * 12^2 / qchisq(c(0.975, 0.025), 24))   # 9.37 y 16.69
2 * pt(-2.5, 30); pf(6.25, 1, 30, lower.tail = FALSE)   # 0.0181 las dos
set.seed(2); mean(rchisq(1e5, 6))               # cerca de 6
```

## Para el informe
"Los promedios de las cuatro regiones no son todos iguales, $F(3, 396)=5.2$, $p=0.002$." Los dos números entre paréntesis son los grados de libertad de arriba y de abajo.

## Dónde leerlo
<a href="https://www.itl.nist.gov/div898/handbook/eda/section3/eda366.htm" target="_blank" rel="noreferrer">Manual de estadística del NIST</a>, secciones 1.3.6.6.4 a 1.3.6.6.6, en inglés: las tres, con sus fórmulas y gráficos.
