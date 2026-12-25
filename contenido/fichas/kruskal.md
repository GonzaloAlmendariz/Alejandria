---
en: Kruskal-Wallis test
simbolos: ["H"]
alias: [Kruskal-Wallis, prueba de Kruskal-Wallis, Kruskal Wallis test, anova por rangos, anova no paramétrico, comparación de varios grupos por rangos]
preguntas: ["Quiero comparar tres grupos y la respuesta tiene orden, no unidades. ¿Qué uso?", "¿Kruskal-Wallis compara medianas?"]
respuesta: "Ordena a todas las personas juntas, de menor a mayor, y compara el puesto promedio de cada grupo. Sirve cuando el resultado es un orden."
formula: |
  $$\n{1}{2.3},\quad\n{2}{4.7},\quad\n{3}{8}$$
  1 arriba | puesto promedio de la oficina A
  2 abajo | de la B
  3 arriba | de la C
  lee | dos punto tres, cuatro punto siete y ocho.
figura: kruskal
confunde:
  - [mann-whitney, "Es la misma idea con dos grupos. Con dos, las dos dan el mismo valor p si se usa la aproximación."]
  - [anova, "**\"Mis datos no son normales, así que va Kruskal-Wallis.\"** Con grupos de tamaño razonable, el análisis de varianza resiste bien la falta de normalidad. Lo que daña a los dos es que un grupo varíe mucho más que otro."]
---
## La idea
Se ordena a todas las personas en una sola fila, sin mirar de qué grupo son. A cada una se le da su puesto: 1, 2, 3. **Si los grupos fueran iguales, los puestos altos y bajos estarían repartidos entre todos.** Si un grupo junta los puestos altos, algo lo distingue.

$H$ mide cuánto se separan los puestos promedio. Se compara con una $\chi^2$ de grupos menos 1 grados de libertad.

**Qué responde.** Si alguno de los grupos tiende a estar más arriba que los otros. No dice cuál, ni cuánto.

**Qué no responde.** No compara promedios. Tampoco medianas, salvo que las distribuciones tengan la misma forma y solo estén corridas.

**Para qué conviene:** respuestas con orden, como satisfacción de nada a mucho. Para soles o puntos suele ser mejor comparar promedios: [[varianzas-distintas]].

## Un ejemplo resuelto
Días que demora un trámite en tres oficinas. Son datos inventados:

| Oficina | Días | Puestos | Puesto promedio |
|:--|:--|:--|--:|
| A | 2, 3, 5 | 1, 2, 4 | 2.3 |
| B | 4, 7, 8 | 3, 5, 6 | 4.7 |
| C | 9, 10, 30 | 7, 8, 9 | 8 |

Con 9 trámites y sumas de puestos de 7, 14 y 24:
:::anota
$$H=\frac{\n{1}{12}}{9\cdot10}\Bigl(\frac{7^2}3+\frac{14^2}3+\frac{24^2}3\Bigr)-3\cdot10=6.49$$
1 arriba | un número fijo de la fórmula
:::
Pasa de 5.99, el corte con 2 grados de libertad: $p=0.04$.

**El trámite de 30 días no pesa más por ser de 30.** Si hubiera tardado 300, su puesto seguiría siendo el 9 y el resultado no cambiaría. El análisis de varianza, con los mismos datos, da $p=0.14$: ese trámite agranda la variación.

**Con tan pocos casos** la $\chi^2$ es una aproximación gruesa. Se pide la versión exacta o por permutación.

## Problemas
### Puesto promedio
Se ordenan 12 personas de tres grupos. Las cuatro del primero quedaron en los puestos 1, 3, 4 y 8. ¿Cuál es su puesto promedio?
:::respuesta 4 0.01
Correcto. Sin diferencias se esperaría 6.5.
:::
:::si 16
Esa es la suma. Falta dividir entre cuatro.
:::
:::si 6.5
Ese es el puesto promedio de los doce.
:::
:::pista
$(1+3+4+8)/4$.
:::
:::solución
$16/4=4$.
:::
### Puesto esperado
Se comparan cuatro grupos con 50 personas en total. Si no hubiera diferencias, ¿qué puesto promedio se esperaría en cada uno?
:::respuesta 25.5 0.02
Correcto.
:::
:::si 12.5
Son 12.5 personas por grupo. El puesto va del 1 al 50.
:::
:::si 25
La mitad de 1 más 50 es 25.5.
:::
:::pista
El promedio de los números del 1 al 50.
:::
:::solución
$(1+50)/2=25.5$, sea cual sea el tamaño de cada grupo.
:::
### Medianas iguales
Tres distritos tienen la misma mediana de satisfacción, 3 en una escala de 1 a 5. Kruskal-Wallis da $p=0.001$. ¿Qué pasó?
:::opciones
- Las respuestas se reparten distinto alrededor de la misma mediana :: Correcto. La prueba compara puestos, y la mediana es un solo punto.
- La prueba falló :: Encontró una diferencia real que la mediana no muestra.
- La muestra es muy chica :: Con muestras chicas es más difícil que salga significativo.
:::
:::pista
En un distrito, los que no marcan 3 marcan 1. En otro, marcan 5.
:::
:::solución
Se muestran los porcentajes de cada opción, en barras de 100 %.
:::

## Cuándo no vale
- **Si un grupo varía mucho más que otro,** puede salir significativo aunque los centros sean iguales. Con tamaños distintos empeora.
- **Con menos de unos 5 casos por grupo,** la aproximación falla.
- **Con muchísimos empates** se usa la versión corregida, que R aplica sola.
- **Si se midió a las mismas personas en cada condición,** está [[friedman]].
- **Con pesos o manzanas** se usa `svyranktest`.

## En R
```r
dias <- c(2, 3, 5, 4, 7, 8, 9, 10, 30); oficina <- factor(rep(c("A", "B", "C"), each = 3))
kruskal.test(dias, oficina)                 # 6.49, p = 0.039
tapply(rank(dias), oficina, mean)           # 2.3, 4.7 y 8
summary(aov(dias ~ oficina))[[1]][1, 5]     # 0.136
```

## Para el informe
"La demora difiere entre las tres oficinas (Kruskal-Wallis, H = 6.5, p = 0.04). La oficina C concentra los trámites más largos."

## Dónde leerlo
El manual de bioestadística de McDonald explica <a href="https://biostathandbook.com/kruskalwallis.html" target="_blank" rel="noreferrer">por qué no conviene usarla por costumbre</a> cada vez que los datos no son normales. En inglés.
