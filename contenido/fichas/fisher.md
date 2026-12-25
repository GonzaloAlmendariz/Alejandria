---
en: Fisher's exact test
alias: [prueba exacta de Fisher, prueba exacta, tabla de 2 por 2 con pocos casos, frecuencias esperadas]
preguntas: ["Mi tabla tiene muy pocos casos. ¿Sirve la chi cuadrado?", "¿Qué hago si el programa avisa que la aproximación puede ser incorrecta?"]
respuesta: "La prueba exacta de Fisher compara dos porcentajes con pocos casos. Cuenta todas las tablas posibles con los mismos totales y ve qué parte es tan extrema como la observada."
formula: |
  $$P(X=x)=\frac{\n{1}{\binom{n_1}{x}\binom{n_2}{m-x}}}{\n{2}{\binom{n_1+n_2}{m}}}$$
  1 arriba | formas de repartir los $m$ síes entre los dos grupos
  2 abajo | todas las formas de repartirlos
  lee | la probabilidad de una tabla es el número de formas de armarla, entre el total de formas.
figura: fisher
confunde:
  - [ji, "**\"Fisher es para muestras chicas y chi cuadrado para grandes.\"** Es cierto a medias. Fisher vale con cualquier tamaño. La chi cuadrado es una aproximación, y falla cuando se esperan menos de 5 casos en una casilla."]
  - [hipergeometrica, "Es la misma cuenta: los síes son los expedientes con error y el grupo 1, la muestra."]
---
## La idea
Con pocos casos, la [[ji|chi cuadrado]] deja de ser confiable: supone una curva suave y aquí solo hay unas pocas tablas posibles. Fisher las cuenta.

Supón que el programa no cambia nada. Entonces los $m$ síes habrían ocurrido igual, y solo el azar decidió en qué grupo cayeron. Se dejan fijos los totales de la tabla y se pregunta: de todos los repartos posibles, ¿en cuántos el grupo 1 tiene tantos síes como los observados, o más?

La regla usual para decidir se fija en los casos **esperados**, no en los observados:
:::anota
$$\text{esperado}=\frac{\n{1}{\text{total de la fila}}\cdot\n{2}{\text{total de la columna}}}{\text{total general}}$$
1 arriba | cuántos hay en el grupo
2 abajo | cuántos síes hay en los dos
:::

Si alguno es menor que 5, se usa la prueba exacta.

**Dos lados.** Para una pregunta sin dirección se suman todas las tablas que son tan improbables como la observada o más. Es lo que hace R.

## Un ejemplo resuelto
En una prueba piloto, 8 de 10 hogares con visita instalaron un filtro. Sin visita, 3 de 10. Hay 11 síes en total.
:::anota
$$P(X\ge8)=\frac{\n{1}{5400+450+10}}{\n{2}{167\,960}}=0.035$$
1 arriba | repartos con 8, 9 y 10 síes en el primer grupo
2 abajo | todos los repartos de 11 síes entre 20 hogares
:::

Hacia los dos lados es 0.070. La chi cuadrado sin corregir da 0.025: parece más seguro de lo que es.

Una prueba piloto de 20 hogares no alcanza para concluir, y tampoco dice que la visita no sirva: la diferencia observada es de 50 puntos.

## Problemas
### Casos esperados
Se compara a 12 personas con programa y 12 sin él. En total, 13 dijeron que sí. ¿Cuántos síes se esperan en el grupo con programa si no hay relación?
:::respuesta 6.5
Correcto.
:::
:::si 13
Ese es el total de síes en los dos grupos.
:::
:::si 6
La mitad de 12 no usa los síes. Son 13 de 24.
:::
:::pista
Fila por columna, entre el total.
:::
:::solución
$12\cdot13/24=6.5$. Los noes esperados son 5.5. Todas las casillas pasan de 5, y la chi cuadrado sirve.
:::
### Cuatro aciertos de cuatro
Un supervisor dice que reconoce cuestionarios inventados. Se le dan 8, de los que 4 son inventados, y señala bien los 4. ¿Cuál es la probabilidad de lograrlo al azar?
:::respuesta 0.014
Correcto.
:::
:::si 0.0625
Esa es $0.5^4$, como si cada señal fuera independiente. Sabe que son 4, y cada acierto deja menos opciones.
:::
:::si 0.5
Es la probabilidad de acertar uno solo.
:::
:::pista
¿Cuántos grupos de 4 se pueden señalar entre 8?
:::
:::solución
Hay $\binom84=70$ grupos, y uno solo es el correcto: $1/70=0.014$. Fisher contó una prueba así, con tazas de té.
:::
### Tabla con 600 casos
En una tabla de 600 personas, la casilla más chica tiene 3 casos observados y 9 esperados. ¿Qué prueba corresponde?
:::opciones
- La chi cuadrado sirve: importan los esperados :: Correcto. Que haya 3 donde se esperaban 9 es justamente lo que la prueba mide.
- Fisher, porque hay una casilla con 3 :: La regla mira los esperados. De todos modos, Fisher también daría un resultado válido.
- Ninguna, faltan casos :: 600 personas con 9 esperados en la casilla más chica alcanzan.
:::
:::pista
¿La regla habla de casos observados o esperados?
:::
:::solución
Los esperados pasan de 5. Con datos de una encuesta por conglomerados habría que usar la versión que corrige por el diseño, [[rao-scott|Rao-Scott]].
:::

## Cuándo no vale
- **Es exigente.** Como solo hay unas pocas tablas posibles, a menudo rechaza bastante menos del 5 % de las veces cuando no hay efecto. Cuesta poder.
- **No da el tamaño de la diferencia.** El intervalo va aparte: [[dos-proporciones|dos proporciones]].
- **Con pesos o conglomerados** no se aplica. Cuenta personas sorteadas de a una.

## En R
```r
t <- matrix(c(8, 2, 3, 7), 2, byrow = TRUE)
fisher.test(t)$p.value                               # 0.0698
fisher.test(t, alternative = "greater")$p.value      # 0.0349
chisq.test(t, correct = FALSE)$p.value               # 0.0246, con aviso
1 / choose(8, 4)                                     # 0.0143
```

## Para el informe
"Instalaron el filtro 8 de 10 hogares visitados y 3 de 10 sin visita (prueba exacta de Fisher, $p=0.07$). Con 20 hogares, la prueba piloto no permite concluir."

## Dónde leerlo
<a href="https://stats.libretexts.org/Bookshelves/Probability_Theory/Introductory_Probability_(Grinstead_and_Snell)/05%3A_Distributions_and_Densities/5.01%3A_Important_Distributions" target="_blank" rel="noreferrer">Introduction to Probability</a>, de Grinstead y Snell, sección 5.1, en inglés: la prueba exacta como aplicación de la hipergeométrica.
