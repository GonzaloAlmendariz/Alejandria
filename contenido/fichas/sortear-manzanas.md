---
en: cluster randomized trial
simbolos: [ICC, EMD]
alias: [aleatorización por conglomerados, ensayo por conglomerados, sorteo por grupos, sorteo por comunidades, cluster randomized trial, CRT, group randomization, sorteo por escuelas, asignación por conglomerados]
preguntas: ["¿Cuántas comunidades necesito para evaluar un programa?", "¿Qué pasa si sorteo colegios y no alumnos?"]
respuesta: "Si el programa se da a manzanas enteras, el error depende de cuántas manzanas hay de cada lado, no de cuántos hogares."
formula: '\text{EMD}\approx2.8\sqrt{\frac{S^2\,[1+(b-1)\rho]}{P(1-P)\,n}}'
figura: sortear-manzanas
confunde:
  - [conglomerados, "Allí las manzanas se sortean para encuestar. Aquí, para recibir el programa."]
  - [sorteo, "Con grupos, lo que se sortea son manzanas. Barajar hogares daría un valor p equivocado."]
---
## La idea
A veces no se puede sortear por persona. Un curso de radio llega a todo el pueblo y una mejora de la pista, a toda la cuadra. A veces no conviene, porque los vecinos se contagian: ve [[derrames|derrames]].

Entonces se sortean grupos completos. Los hogares de una manzana entran o salen juntos, y si se parecen, cada manzana aporta casi un solo dato. Es el mismo argumento del [[deff|efecto de diseño]], ahora en la diferencia entre dos grupos: la varianza se multiplica por $1+(b-1)\rho$, y con ella el efecto mínimo detectable, por la raíz.

**Lo que ayuda:**
- **Más manzanas.** Más hogares en las mismas manzanas casi no baja el error.
- **Sortear dentro de distritos.** Compara manzanas de un mismo distrito y quita la diferencia entre distritos.
- **Una medición de antes.** Si el gasto del año pasado explica parte de la diferencia, se descuenta.

## Un ejemplo resuelto
En la Ciudad, la mitad de los 900 hogares recibe un programa de 3 soles. Los vecinos son muy parecidos, con una ICC de 0.77.

| Qué se sortea | Efecto mínimo detectable |
|---|---|
| Hogares | 1.7 |
| Manzanas enteras, 18 y 18 | 7.5 |
| Manzanas, por mitades en cada distrito | 2.8 |

Con manzanas sin más, el programa de 3 soles se pierde en el ruido. Con el mismo presupuesto y el sorteo hecho por distritos, se ve.

## Problemas
### Cuarenta comunidades
Se sortean 40 comunidades, 20 y 20, con 25 hogares encuestados en cada una. La desviación estándar es 10 y la ICC, 0.10. ¿Cuál es el efecto mínimo detectable?
:::respuesta 3.27 0.04
Correcto.
:::
:::si 1.77
Trataste a los 1000 hogares como si se hubieran sorteado uno por uno.
:::
:::si 6.02
Multiplicaste por el efecto de diseño. Va su raíz.
:::
:::pista
$n=1000$, $P=\tfrac12$ y el efecto de diseño es $1+24\cdot0.10=3.4$.
:::
:::solución
$2.8\sqrt{\dfrac{100\cdot3.4}{0.25\cdot1000}}=2.8\sqrt{1.36}\approx3.27$.
:::
### ¿Qué agregas?
Tienes 10 colegios por lado, con 30 alumnos en cada uno, y una ICC de 0.30. Hay dinero para 600 encuestas más. ¿Qué conviene?
:::opciones
- 20 colegios más con 30 alumnos cada uno :: Correcto. Duplicas los datos casi independientes, y la varianza baja a la mitad.
- 30 alumnos más en cada uno de los 20 colegios :: El efecto de diseño pasa de 9.7 a 18.7. La varianza casi no se mueve.
- Da igual :: Son las mismas encuestas, pero no la misma información.
:::
:::pista
Compara $[1+(b-1)\rho]/n$ en los dos casos.
:::
:::solución
Hoy: $9.7/600=0.0162$. Más colegios: $9.7/1200=0.0081$. Más alumnos: $18.7/1200=0.0156$.
:::

## Cuándo no vale
- **Con menos de unas 20 manzanas por lado,** el 2.8 se queda corto y los errores usuales salen demasiado chicos. Ayuda barajar manzanas: [[valor-p|valor p]].
- **Con una sola comunidad por lado** no hay manera de separar el programa de lo que tenía esa comunidad.
- **El análisis tiene que saber qué se sorteó.** Tratar a los hogares como independientes inventa efectos: [[agrupados|errores agrupados]].

## En R
```r
emd <- function(S, b, icc, n, P = 0.5)
  (qnorm(0.975) + qnorm(0.8)) * S * sqrt((1 + (b - 1) * icc) / (P * (1 - P) * n))
emd(10, 25, 0.10, 1000)    # 3.27
```

## Para el informe
"El programa se asignó por sorteo a 20 de 40 comunidades, estratificadas por distrito. El análisis agrupa los errores por comunidad, que es la unidad sorteada."

## Dónde leerlo
La evaluación de impacto en la práctica, capítulo 15, sobre poder con conglomerados.
