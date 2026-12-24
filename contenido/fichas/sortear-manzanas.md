---
en: cluster randomized trial
simbolos: [ICC, EMD]
alias: [aleatorización por conglomerados, ensayo por conglomerados, sorteo por grupos, sorteo por comunidades, cluster randomized trial, CRT, group randomization, sorteo por escuelas, asignación por conglomerados]
preguntas: ["¿Cuántas comunidades necesito para evaluar un programa?", "¿Qué pasa si sorteo colegios y no alumnos?"]
respuesta: "Si el programa se da a manzanas enteras, el error depende de cuántas manzanas hay de cada lado, no de cuántos hogares."
formula: |
  $$\begin{aligned}&\n{1}{\text{EMD}}\approx\\[2pt]&\quad\n{2}{2.8}\sqrt{\frac{S^2\,[\n{3}{1+(b-1)\rho}]}{\n{4}{P(1-P)\,n}}}\end{aligned}$$
  1 arriba | el efecto más chico que casi siempre verías
  2 abajo | 1.96 por la confianza más 0.84 por la potencia
  3 arriba | el efecto de sortear manzanas enteras
  4 abajo | hogares, y qué parte recibe el programa
  lee | el efecto mínimo de un sorteo por hogares, por la raíz del efecto de diseño.
figura: sortear-manzanas
confunde:
  - [sorteo, "**\"Con 2000 hogares por lado, el experimento es grande.\"** Es falso si vienen de pocas manzanas. Lo que se sortea son manzanas, y su número decide el error. Por eso, permutar hogares daría un valor p equivocado."]
  - [conglomerados, "Allí las manzanas se sortean para encuestar. Aquí, para recibir el programa."]
---
## La idea
A veces no se puede sortear por persona. Un curso de radio llega a todo el pueblo y una mejora de la pista, a toda la cuadra. A veces no conviene, porque los vecinos se contagian: ve [[derrames|derrames]].

Entonces se sortean grupos completos. Los hogares de una manzana entran o salen juntos, y si se parecen, cada manzana aporta casi un solo dato. Es el mismo argumento del [[deff|efecto de diseño]], ahora en la diferencia entre dos grupos:
:::anota
$$\text{EMD}_{\text{manzanas}}=\text{EMD}_{\text{hogares}}\cdot\n{1}{\sqrt{\n{2}{1+(b-1)\rho}}}$$
1 arriba | una raíz: pasas de varianza a soles
2 abajo | cada hogar más sus vecinos, que entran o salen con él
lee | con manzanas enteras hace falta un efecto más grande para verlo, tantas veces como la raíz del efecto de diseño.
:::

**Maneras de reducir el error:**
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

La segunda fila sale de la primera:
:::anota
$$\n{1}{1.7}\cdot\sqrt{1+\n{2}{24}\cdot\n{3}{0.77}}\approx7.5$$
1 arriba | sorteando hogar por hogar
2 abajo | los otros hogares de su manzana
3 arriba | se parecen muchísimo
:::

Con 18 y 18 manzanas, un programa de 3 soles no se detecta. Con el mismo presupuesto y el sorteo hecho por distritos, sí.

:::repite
- Efecto mínimo con hogares, en soles | 1.7 | 2 | 3 | 4
- Hogares por manzana | 25 | 20 | 15 | 10
- Correlación intraclase | 0.77 | 0.05 | 0.10 | 0.20
- Los demás de su manzana :: los hogares menos uno | 24 | 19 | 14 | [9]
- Efecto de diseño :: 1 más los demás por la correlación | 19.48 | 1.95 | [2.4] | [2.8]
- Efecto mínimo con manzanas :: el de hogares por la raíz del efecto de diseño | 7.5 | [2.8] | [4.6] | [6.7]
si Efecto de diseño | 20.25 | 2.00 | 2.50 | 3.0 | Contaste al hogar entre los demás de su manzana. Va uno menos.
si Efecto mínimo con manzanas | 33.12 | 3.90 | 7.20 | 11.20 | Multiplicaste por el efecto de diseño. Va su raíz.
:::

## Problemas
### Efecto mínimo con cuarenta comunidades
Se sortean 40 comunidades, 20 y 20, con 25 hogares encuestados en cada una. La desviación estándar es 10 y la ICC, 0.10. ¿Cuál es el efecto mínimo detectable?
:::respuesta 3.27 0.04
Correcto.
:::
:::si 1.77 vecinos
Trataste a los 1000 hogares como si se hubieran sorteado uno por uno.
:::
:::si 6.02 sin-raiz
Multiplicaste por el efecto de diseño. Va su raíz.
:::
:::pista
$n=1000$, $P=\tfrac12$ y el efecto de diseño es $1+24\cdot0.10=3.4$.
:::
:::solución
:::anota
$$2.8\sqrt{\frac{\n{1}{100}\cdot\n{2}{3.4}}{\n{3}{0.25}\cdot\n{4}{1000}}}=2.8\sqrt{1.36}\approx3.27$$
1 arriba | la desviación, 10, al cuadrado
2 arriba | $1+24\cdot0.10$
3 abajo | mitad y mitad: un medio por un medio
4 abajo | 40 comunidades de 25 hogares
:::
:::
### Colegios o alumnos adicionales
Tienes 10 colegios por lado, con 30 alumnos en cada uno, y una ICC de 0.30. Hay dinero para 600 entrevistas más. ¿Qué conviene?
:::opciones
- 20 colegios más con 30 alumnos cada uno :: Correcto. Duplicas los datos casi independientes, y la varianza baja a la mitad.
- 30 alumnos más en cada uno de los 20 colegios :: El efecto de diseño pasa de 9.7 a 18.7. La varianza casi no se mueve.
- Da igual :: Son las mismas entrevistas, pero no la misma información.
:::
:::pista
Compara $[1+(b-1)\rho]/n$ en los dos casos.
:::
:::solución
:::anota
$$\frac{9.7}{600}=\n{1}{0.0162}\qquad\frac{9.7}{1200}=\n{2}{0.0081}\qquad\frac{18.7}{1200}=\n{3}{0.0156}$$
1 arriba | hoy
2 abajo | con más colegios: la mitad
3 arriba | con más alumnos: casi igual que hoy
:::
:::

## Cuándo no vale
- **Con menos de unas 20 manzanas por lado,** el 2.8 se queda corto y los errores usuales salen demasiado chicos. Ayuda una prueba de permutación con manzanas: [[valor-p|valor p]].
- **Con una sola comunidad por lado** no hay manera de separar el programa de lo que tenía esa comunidad.
- **El análisis tiene que saber qué se sorteó.** Tratar a los hogares como independientes produce falsas alarmas: [[agrupados|errores agrupados]].

:::anota
$$\n{1}{1}\text{ comunidad con programa},\quad\n{2}{1}\text{ sin programa}$$
1 arriba | quizá ese año además llovió bien
2 abajo | y aquí no: no hay cómo separar las dos cosas
:::

## En R
```r
emd <- function(S, b, icc, n, P = 0.5)
  (qnorm(0.975) + qnorm(0.8)) * S * sqrt((1 + (b - 1) * icc) / (P * (1 - P) * n))
emd(10, 25, 0.10, 1000)    # 3.27
```

## Para el informe
:::anota
"El programa se asignó por sorteo a {1:20 de 40 comunidades}, estratificadas por distrito. El análisis {2:agrupa los errores por comunidad}, que es la unidad sorteada."
1 arriba | son 40 datos, aunque haya muchos hogares
2 abajo | le avisas al programa que los vecinos no son independientes
:::

## Dónde leerlo
La evaluación de impacto en la práctica, capítulo 15, sobre poder con conglomerados.
