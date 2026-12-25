---
en: Mann-Whitney U test, Wilcoxon rank-sum test
simbolos: ["U"]
alias: [prueba de Mann-Whitney, U de Mann-Whitney, prueba de Wilcoxon, suma de rangos, Kruskal-Wallis, prueba no paramétrica, pruebas no paramétricas]
preguntas: ["Mis datos no son normales. ¿Qué prueba uso?", "¿Mann-Whitney compara medianas?"]
respuesta: "La prueba de Mann-Whitney compara a cada persona de un grupo con cada una del otro y mira quién gana más veces. Solo usa el orden, no compara medianas."
formula: |
  $$\n{1}{\frac U{n_1n_2}}=\n{2}{P(Y_1>Y_2)}$$
  1 arriba | la parte de los pares que gana el grupo 1
  2 abajo | sin diferencia, vale un medio
  lee | U entre el número de pares es la parte de las veces que alguien del grupo 1 supera a alguien del grupo 2.
figura: mann-whitney
confunde:
  - [dos-medias, "**\"Si los datos no son normales, uso Mann-Whitney para comparar los promedios.\"** Es falso. No compara promedios ni medianas. Con muestras medianas o grandes, la t de Welch admite datos no normales y responde por los promedios."]
  - [rangos, "Las dos usan el lugar que ocupa cada dato. La correlación por rangos mira dos variables de las mismas personas."]
---
## La idea
Toma a cada persona del grupo 1 y compárala con cada una del grupo 2. Cuenta cuántas veces gana la del grupo 1; los empates valen medio. Ese conteo es $U$.

Si los dos grupos fueran iguales, cada uno ganaría la mitad de los pares. Con $n_1n_2$ pares, se esperaría $n_1n_2/2$. Para saber qué tan raro es el resultado se cuentan los órdenes posibles, o se usa una normal cuando hay más de unos 20 casos por grupo.

Lo que responde es útil y fácil de decir: con qué frecuencia una persona de un grupo supera a una del otro.

**Lo que no responde.** Se suele decir que compara medianas. Eso es cierto solo si las dos distribuciones tienen la misma forma y una está corrida respecto de la otra. Dos grupos pueden tener la misma mediana y dar un resultado significativo, porque uno tiene más valores muy altos.

Para tres o más grupos existe la versión de Kruskal y Wallis, con las mismas ventajas y límites.

## Un ejemplo resuelto
Se mide cuántos días demora un trámite en dos oficinas:

| | Días |
|:--|:--|
| Oficina 1 | 3, 5, 9 |
| Oficina 2 | 1, 2, 4 |

Hay 9 pares. El 3 supera a 1 y a 2; el 5 y el 9 superan a los tres:
:::anota
$$U=\n{1}{2}+\n{2}{3}+\n{3}{3}=8,\qquad\frac89=0.89$$
1 arriba | los que supera el 3
2 abajo | los que supera el 5
3 arriba | los que supera el 9
:::

En 89 de cada 100 pares, la oficina 1 demora más. Con seis trámites hay 20 órdenes posibles, y dos dan 8 o más. La probabilidad es 0.10 hacia un lado y 0.20 hacia los dos. Ningún resultado con tres y tres puede bajar de 0.10 hacia los dos lados.

## Problemas
### Pares ganados
El grupo 1 tiene 4, 6 y 7. El grupo 2 tiene 3, 5 y 8. ¿Qué parte de los pares gana el grupo 1?
:::respuesta 0.556
Correcto.
:::
:::si 5
Ese es $U$. Falta dividir entre los 9 pares.
:::
:::si 0.444
Esa es la parte que gana el grupo 2.
:::
:::pista
El 4 gana un par. El 6 y el 7 ganan dos cada uno.
:::
:::solución
$U=1+2+2=5$ y $5/9=0.556$.
:::
### U de una salida
Un programa informa $U=1200$, con 40 y 50 personas. ¿Con qué frecuencia gana el grupo 1?
:::respuesta 0.6
Correcto.
:::
:::si 13.33
Dividiste entre 90 personas. Van los $40\cdot50$ pares.
:::
:::pista
¿Cuántos pares hay?
:::
:::solución
$1200/(40\cdot50)=0.6$. Este número va en el informe, porque el valor de $U$ solo no se entiende.
:::
### Gasto total en dos distritos
Se quiere saber en cuál de dos distritos hay que presupuestar más subsidio, según el gasto en salud de sus hogares. El gasto es muy asimétrico. ¿Qué se compara?
:::opciones
- Los promedios, con Welch o con remuestreo :: Correcto. Un presupuesto se calcula con el promedio por el número de hogares.
- Los rangos, con Mann-Whitney :: Dice en cuál es más frecuente gastar más. No sirve para un total.
- Las medianas, porque hay asimetría :: La mediana describe al hogar del medio, y el presupuesto depende de todos.
:::
:::pista
¿Qué número se multiplica por los hogares?
:::
:::solución
La pregunta decide la prueba, no la forma de los datos. Con cientos de hogares, el promedio se puede comparar aunque el gasto sea asimétrico.
:::

## Cuándo no vale
- **Si importa cuánto más y no solo quién gana,** los rangos pierden esa información.
- **Con muchos empates,** como en una escala de 1 a 5, sirve, y hay que usar la versión que corrige por empates.
- **Si las variaciones son muy distintas,** el valor p puede fallar aunque la probabilidad sea un medio.
- **En una encuesta compleja,** se usa `svyranktest`, que toma en cuenta el diseño.
- **Con tres o más grupos** está [[kruskal]].
- **Hace falta decir de cuánto es la diferencia.** La medida que acompaña a esta prueba es la [[diferencia-tipica]].

## En R
```r
a <- c(3, 5, 9); b <- c(1, 2, 4)
wilcox.test(a, b)                    # W = 8, p = 0.2
mean(outer(a, b, ">"))               # 0.889
mean(outer(c(4, 6, 7), c(3, 5, 8), ">"))   # 0.556
```

## Para el informe
"En 60 de cada 100 comparaciones al azar, el trámite demoró más en la oficina 1 (Mann-Whitney, $U=1200$)." Agrega la mediana o el promedio de cada oficina, en días.

## Dónde leerlo
<a href="https://vyasenov.github.io/blog/wmw-test-fails-medians.html" target="_blank" rel="noreferrer">Nota de Vasco Yasenov</a>, en inglés: resume por qué la prueba no compara medianas, a partir del artículo de Divine y otros (2018) en The American Statistician. El artículo es de pago y no se leyó completo.
