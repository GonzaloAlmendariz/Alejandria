---
en: when the bootstrap fails
simbolos: [B]
alias: [bootstrap, remuestreo, resampling, bootstrap percentil, intervalo de percentiles, block bootstrap, cluster bootstrap]
preguntas: ["¿El bootstrap corrige una muestra chica?", "¿Cómo hago bootstrap con una encuesta por manzanas?", "¿Cuántas repeticiones de bootstrap?"]
respuesta: "El bootstrap no agrega información. Con pocos datos da un intervalo angosto, y si remuestreas distinto de como sorteaste, mide otro error."
formula: |
  $$\operatorname{SE}_{\text{boot}}=\n{1}{\sqrt{\frac{n-1}n}}\cdot\n{2}{\frac s{\sqrt n}}$$
  1 arriba | siempre menor que 1: encoge el error
  2 abajo | el error estándar usual
  lee | el error estándar usual, multiplicado por un número un poco menor que 1.
figura: boot-no
confunde:
  - [replicas, "**\"Con 1000 remuestreos, 8 datos equivalen a muchos más.\"** Es falso. Todos los remuestreos salen de los mismos 8 datos, y repetir más solo hace más estable la cuenta. En la otra ficha el bootstrap está adaptado al diseño de la encuesta, con pesos."]
---
## La idea
El bootstrap trata a tu muestra como si fuera la población: saca de ella muestras nuevas, con reemplazo, y mira cuánto cambia el resultado. Funciona muy bien cuando la muestra es grande y se parece a la población. Falla en cuatro casos.

**Con pocos datos subestima el error.** Al sortear de tus $n$ datos, se usa la varianza de esa población chica, que divide entre $n$ y no entre $n-1$. Por eso el error queda multiplicado por $\sqrt{(n-1)/n}$. Con 8 casos:
:::anota
$$\sqrt{\frac{\n{1}{7}}{\n{2}{8}}}\approx\n{3}{0.94}$$
1 arriba | uno menos
2 abajo | tus casos
3 arriba | falta un 6 %
:::

**Se centra en tu resultado.** Repetirlo 100 000 veces reduce la variación del propio bootstrap, pero no te acerca al valor real.

**Si no sigue tu diseño, mide otro error.** Si sorteaste manzanas, hay que remuestrear manzanas enteras.

**No sirve para el máximo** ni para otras cifras que dependen de un solo dato. Ningún remuestreo puede tener un valor mayor que el más grande de tu muestra.

## Un ejemplo resuelto
Una encuesta de 30 manzanas con 10 hogares cada una, y correlación de 0.10 entre vecinos. En unidades de $S$:
- **Remuestrear hogares** da cerca de $1/\sqrt{300}=0.058$.
- **El error real** es 0.080.
- **Remuestrear manzanas** da cerca de 0.078.

El error real lleva un recargo por los vecinos:
:::anota
$$\sqrt{\frac{1+\n{1}{9\cdot0.10}}{\n{2}{300}}}=0.080$$
1 arriba | nueve vecinos, cada uno un poco parecido
2 abajo | hogares en total
:::

El primero se queda corto en 27 %. La fórmula del error real se demuestra en [[deff|efecto de diseño]].

## Problemas
### Error con 5 casos
Con 5 casos, ¿qué parte del error estándar usual obtiene el bootstrap? Responde en porcentaje.
:::respuesta 89.4 0.5 %
Correcto: falta más del 10 %.
:::
:::si 80 sin-raiz
Esa es la razón entre varianzas. Falta la raíz.
:::
:::pista
$\sqrt{(n-1)/n}$.
:::
:::solución
:::anota
$$\sqrt{\frac{\n{1}{4}}{\n{2}{5}}}\approx0.894$$
1 arriba | uno menos
2 abajo | tus casos
:::
:::
### Remuestreo de aulas
Encuestaste a todos los alumnos de 40 aulas elegidas al azar. ¿Cómo haces el bootstrap?
:::opciones
- Sorteas aulas y te quedas con sus alumnos :: Correcto. Son 40 aulas con reemplazo, con todos sus alumnos. Así repites lo que hiciste en campo.
- Sorteas alumnos de toda la lista :: Separas las aulas y se pierde el parecido entre compañeros.
- Sorteas alumnos dentro de cada aula :: Dejas fijas las aulas. Falta lo que cambiaría si te hubieran tocado otras, que suele ser lo más importante.
:::
:::pista
¿Qué fue lo que se eligió al azar?
:::
:::solución
La primera. La regla es repetir el sorteo que hiciste.
:::

## Cuándo no vale
- **No reemplaza a la t en muestras chicas.** Con 8 datos muy desiguales, el intervalo de percentiles cubre 84 de cada 100 veces, y el de la t, 90.
- **No corrige el sesgo de selección.** Remuestrear una muestra mal elegida reproduce el mismo defecto.
- **Con pocas manzanas sorteadas tampoco alcanza,** aunque haya miles de hogares.

## En R
```r
# d tiene una fila por hogar y una columna manzana
m <- split(d$gasto, d$manzana)
b <- replicate(2000, mean(unlist(sample(m, replace = TRUE))))
sd(b); quantile(b, c(0.025, 0.975))
```

## Para el informe
"Error estándar por bootstrap de manzanas (2000 repeticiones)."

## Dónde leerlo
- Hesterberg (2015), <i lang="en">What Teachers Should Know About the Bootstrap</i>: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4784504" target="_blank" rel="noreferrer">el artículo es libre</a>.
- @lohr(9.3) trata las versiones para encuestas.
