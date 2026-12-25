---
en: sample size for comparing two groups
simbolos: [n, p_1, p_2, deff]
alias: [muestra para comparar dos grupos, muestra para comparar dos encuestas, línea de base y línea final, comparar hombres y mujeres, tamaño por dominio, two-sample power]
preguntas: ["¿Cuánta gente necesito para comparar dos grupos?", "¿Qué muestra hace falta para ver si algo cambió?", "¿Me alcanza para comparar zonas?"]
respuesta: "Es la muestra que necesita cada grupo para notar una diferencia. Es mayor que la de un margen, porque los dos grupos aportan error."
formula: |
  $$n=\n{1}{\text{deff}}\cdot\n{2}{7.84}\cdot\frac{\n{3}{p_1(1-p_1)+p_2(1-p_2)}}{\n{4}{(p_1-p_2)^2}}$$
  1 abajo | lo que agrega sortear por manzanas
  2 abajo | 2.8 al cuadrado: confianza y poder
  3 arriba | el azar de los dos grupos
  4 abajo | la diferencia que quieres notar
  lee | el efecto de diseño, por 7.84, por las dos varianzas sumadas, dividido entre la diferencia al cuadrado. Sale la gente de cada grupo.
figura: tamano-comparar
confunde:
  - [tamano-campo, "**\"Con 1200 entrevistas tengo ±3 puntos, así que veo cambios de 3 puntos.\"** Es falso. Ese margen es para una sola cifra. Para comparar dos encuestas así, el margen de la diferencia es ±4, y un cambio real de 4 se notaría solo la mitad de las veces."]
---
## La idea
Hay dos encargos que se parecen y piden muestras muy distintas:

- **Describir:** "qué porcentaje tiene agua, con ±3 puntos". Se calcula con el [[tamano|margen de error]].
- **Comparar:** "si subió desde la línea de base" o "si las mujeres están peor que los hombres". Es la cuenta de esta ficha.

De dónde sale el 7.84. Una diferencia se declara cuando pasa de 1.96 errores estándar. Si la diferencia real mide justo eso, la muestra la supera la mitad de las veces. Para notarla el 80 % de las veces debe medir $1.96+0.84=2.8$ errores, y $2.8^2=7.84$. Es la misma cuenta del [[emd|efecto mínimo detectable]].

**Cada grupo necesita su propia muestra.** Si quieres comparar hombres y mujeres, la $n$ es de hombres y otra igual de mujeres. Si quieres comparar cinco regiones entre sí, es una por región.

**Si repites a la misma gente,** la cuenta baja. Con una parte $P$ repetida y correlación $\rho$, se multiplica por $1-P\rho$, como en [[rondas|el cambio entre dos rondas]].

## Un ejemplo resuelto
Son datos inventados. En la línea de base, el 35 % de los hogares trata el agua. El programa espera llegar a 40 %. Las encuestas son por manzanas, con efecto de diseño de 1.5.
:::anota
$$1.5\cdot7.84\cdot\frac{\n{1}{0.2275}+\n{2}{0.24}}{\n{3}{0.05^2}}\approx2200$$
1 arriba | línea de base
2 arriba | línea final
3 abajo | cinco puntos
:::
**Hacen falta unos 2200 hogares en cada ronda.** Con los 1200 habituales, un cambio real de 5 puntos se notaría solo un poco más de la mitad de las veces.

| Diferencia que quieres notar | Hogares por ronda |
|--:|--:|
| 3 puntos | 6052 |
| 5 puntos | 2200 |
| 10 puntos | 559 |

Notar la mitad de la diferencia cuesta cuatro veces más.

## Problemas
### Muestra por grupo
Quieres notar una diferencia entre 50 % y 60 %. El sorteo es simple, sin efecto de diseño. ¿Cuántas personas necesitas en cada grupo?
:::respuesta 384 3 personas
Correcto.
:::
:::si 188
Usaste $1.96^2=3.84$. Con esa muestra la diferencia se nota solo la mitad de las veces.
:::
:::si 768
Ese es el total de los dos grupos. La pregunta es por cada uno.
:::
:::pista
$0.5\cdot0.5+0.6\cdot0.4=0.49$. Falta el 7.84 y la diferencia al cuadrado.
:::
:::solución
$$7.84\cdot\frac{0.25+0.24}{0.1^2}=384$$
:::
### Comparación de regiones
Un encargo pide una encuesta nacional de 1200 personas y, en el mismo informe, "comparar las 24 regiones". ¿Qué respondes?
:::opciones
- Que con unas 50 por región solo se verían diferencias enormes :: Correcto. Se elige: menos regiones, grupos de regiones o una muestra bastante mayor.
- Que se puede, porque el margen nacional es de ±3 puntos :: Ese margen es para el país entero. Cada región tiene su propia muestra, y es chica.
- Que basta con ponderar bien :: Los pesos corrigen quién está de más o de menos. No agregan entrevistas.
:::
:::pista
¿Cuántas personas tocan por región?
:::
:::solución
La primera. Con 50 por grupo y sorteo simple, la diferencia que se nota el 80 % de las veces es de unos 28 puntos.
:::

## Cuándo no vale
- **Con grupos de tamaño distinto,** manda el más chico. Agregar gente al grande ayuda cada vez menos.
- **El efecto de diseño cambia según el grupo.** Al mirar solo a las mujeres hay menos entrevistas por manzana, y suele ser menor que el de toda la muestra.
- **Con muchas comparaciones** aparecen diferencias por azar. Se eligen antes las que importan.
- **Es la gente que contesta.** Para saber cuántas viviendas visitar, ve [[tamano-campo|viviendas a visitar]].
- **Si solo te interesa que suba,** hay quien usa 1.645 en lugar de 1.96. Baja la muestra cerca de un 20 %, y entonces una caída no se puede declarar.

## En R
```r
n <- function(p1, p2, deff = 1) deff * 7.84 * (p1*(1-p1) + p2*(1-p2)) / (p1-p2)^2
ceiling(n(.35, .40, 1.5))                        # 2200
sapply(c(.38, .45), function(p) ceiling(n(.35, p, 1.5)))   # 6052 y 559
n(.50, .60)                                      # 384
```

## Para el informe
:::anota
"Se entrevistará a {1:2200 hogares en cada ronda}. Con esa muestra, {2:un cambio de 5 puntos se detecta el 80 % de las veces}, con 95 % de confianza y un efecto de diseño de 1.5."
1 arriba | por ronda, no en total
2 abajo | qué se podrá ver y qué no
:::

## Dónde leerlo
- <a href="https://blog.dhsprogram.com/calculate-sample-size-using-survey-sampling-online-tools-two-samples/" target="_blank" rel="noreferrer">Programa DHS</a>, en inglés. Explica una calculadora para dos encuestas. Usa la raíz del efecto de diseño y una prueba hacia un solo lado, por eso sus números difieren de los de aquí.
- <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10513311/" target="_blank" rel="noreferrer">Un marco para medir cambios con paneles</a>, abierto y en inglés. Agrega la parte repetida y la gente que deja de contestar.
- @lohr(2.7) trata el tamaño de muestra para una sola cifra, y @lohr(7.4) el efecto de diseño.
