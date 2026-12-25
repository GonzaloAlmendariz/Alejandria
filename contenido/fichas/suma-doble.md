---
en: double summation
simbolos: ["ΣΣ"]
alias: [suma doble, doble sumatoria, sumas con dos subíndices, promedio de promedios, double summation]
preguntas: ["¿Cómo se lee una suma dentro de otra?", "¿El promedio de los promedios es el promedio de todos?"]
respuesta: "Una suma doble recorre una tabla: primero las personas de un grupo, después los grupos. Se puede sumar por filas o por columnas y da lo mismo."
formula: |
  $$\n{1}{\sum_{h=1}^{3}}\,\n{2}{\sum_{i}}\;\n{3}{y_{hi}}=27$$
  1 abajo | después, las tres manzanas
  2 arriba | primero, las casas de una
  3 arriba | la casa $i$ de la manzana $h$
  lee | la suma de las tres manzanas, y en cada una la de sus casas, es veintisiete.
figura: suma-doble
confunde:
  - [sumatorias, "Allí hay un solo índice. Aquí una suma está adentro de otra, y se resuelve desde adentro."]
  - [promedio-grupo, "Esa ficha demuestra que el promedio general es el de los grupos con su peso. Aquí se practica la notación que lo dice."]
---
## La idea
**Se resuelve de adentro hacia afuera.** Con $h$ fija en la manzana 1, la suma de adentro recorre sus casas. Después la de afuera pasa a la manzana 2.

Es sumar una tabla: primero cada fila, después la columna de totales.
:::anota
$$\sum_h\n{1}{\Bigl(\sum_iy_{hi}\Bigr)}=\n{2}{y_{1\cdot}+y_{2\cdot}+y_{3\cdot}}$$
1 abajo | total de la manzana $h$
2 abajo | el punto marca el índice que ya se sumó
:::

**Tres reglas:**
- **El orden no importa** si la tabla es completa: por filas o por columnas da el mismo total.
- **Lo que no lleva el índice de adentro sale de ella.** $\sum_h\sum_iw_hy_{hi}=\sum_hw_h\sum_iy_{hi}$: el peso de la manzana se aplica una vez a su total.
- **Un producto de sumas es una suma doble.** $\sum_ix_i\cdot\sum_jy_j=\sum_i\sum_jx_iy_j$: cada $x$ con cada $y$.

## Un ejemplo resuelto
Gasto en agua de seis casas en tres manzanas:

| Manzana | Casas | Total | Promedio |
|--:|:--|--:|--:|
| 1 | 2, 4 | 6 | 3 |
| 2 | 3, 5, 7 | 15 | 5 |
| 3 | 6 | 6 | 6 |

:::anota
$$\frac{\n{1}{6+15+6}}{\n{2}{2+3+1}}=\n{3}{4.5}$$
1 arriba | la suma doble de los gastos
2 abajo | la suma de las casas
3 abajo | promedio por casa
:::

**El promedio de los tres promedios es 4.67, y no 4.5.** Trata a la manzana de una casa igual que a la de tres. Para el promedio por casa, cada manzana debe pesar según cuántas casas tiene:
$$\frac{2\cdot3+3\cdot5+1\cdot6}{6}=4.5$$

## Problemas
### Promedio por alumno
El salón A tiene 10 alumnos con promedio 12 y el B, 30 alumnos con promedio 16. ¿Cuál es el promedio por alumno?
:::respuesta 15 0
Correcto.
:::
:::si 14
Promediaste los dos salones como si tuvieran la misma cantidad de alumnos.
:::
:::pista
Suma total de notas entre 40 alumnos.
:::
:::solución
$(120+480)/40=15$.
:::
### Cada uno con cada uno
$x$ vale 1, 2 y 3. $y$ vale 4 y 6. ¿Cuánto es $\sum_i\sum_jx_iy_j$?
:::respuesta 60 0
Correcto.
:::
:::si 16
Multiplicaste solo las parejas en orden: $1\cdot4+2\cdot6$.
:::
:::pista
Es el producto de las dos sumas.
:::
:::solución
$(1+2+3)\cdot(4+6)=60$. Son seis productos: cada $x$ con cada $y$.
:::
### Peso de la manzana
En $\sum_h\sum_iw_hy_{hi}$, ¿qué se puede sacar de la suma de adentro?
:::opciones
- $w_h$, porque es el mismo para todas las casas de la manzana :: Correcto. No lleva $i$.
- $y_{hi}$, porque está al final :: Cambia en cada casa. Lleva los dos índices.
- Nada: todo está adentro :: Sale lo que no cambia mientras $i$ avanza.
:::
:::pista
¿Quién no lleva $i$?
:::
:::solución
$\sum_hw_h\sum_iy_{hi}$. Se suma la manzana y se multiplica una vez.
:::

## Cuándo no vale
- **Si los límites de adentro dependen de afuera,** como en $\sum_i\sum_{j>i}$, al cambiar el orden hay que cambiar los límites.
- **El promedio de promedios no siempre está mal.** Si interesa el colegio típico y no el alumno típico, es el que corresponde.
- **Con listas que no terminan** el orden puede cambiar el resultado. Aquí todas terminan.

## En R
```r
d <- data.frame(manzana = c(1, 1, 2, 2, 2, 3), y = c(2, 4, 3, 5, 7, 6))
tapply(d$y, d$manzana, sum)              # 6 15 6
c(mean(d$y), mean(tapply(d$y, d$manzana, mean)))    # 4.500000 4.666667
sum(outer(1:3, c(4, 6)))                 # 60
```

## Para el informe
"El gasto promedio por casa es 4.5 soles." Si se promedian manzanas, se dice "por manzana".

## Dónde leerlo
La escuela de negocios HEC de Montreal tiene <a href="https://hec.ca/en/mshc/help-topics/mathematics-notions/The_summation_symbol.pdf" target="_blank" rel="noreferrer">una guía corta del símbolo de suma</a>, con sumas dobles y los errores comunes. En inglés.
