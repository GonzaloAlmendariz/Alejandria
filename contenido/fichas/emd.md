---
en: minimum detectable effect
simbolos: [EMD, MDE]
alias: [efecto mínimo detectable, MDE, minimum detectable effect, tamaño de efecto, effect size, interacción cuesta 16]
preguntas: ["¿Cuál es el efecto más chico que puedo detectar?", "¿Vale la pena hacer esta evaluación con el presupuesto que tengo?"]
respuesta: "Es el efecto real más chico que tu estudio detectaría casi siempre. Mide unas 2.8 veces el error estándar."
formula: |
  $$\text{EMD}=\n{1}{2.8}\,\sqrt{\frac{{\n{2}{S^2}}}{\n{3}{P(1-P)}\,n}}$$
  1 abajo | 1.96 para el corte y 0.84 para el poder
  2 arriba | cuánto varía la gente
  3 abajo | qué parte recibe el programa
  lee | divide la varianza entre $n$ y entre las dos partes del reparto, saca la raíz y multiplica por 2.8.
figura: emd
calculadora: emd
confunde:
  - [tamano, "**\"El estudio no puede detectar efectos menores que el mínimo detectable.\"** Es falso. Puede, pero menos seguido: uno de 1.96 errores estándar lo detecta la mitad de las veces. El tamaño de muestra es la misma cuenta al revés. Aquí la gente ya está fija y buscas el efecto."]
---
## La idea
Antes de gastar en una evaluación, pregunta qué efecto podría ver. Si el mínimo detectable es de 8 puntos y nadie espera más de 3, es casi seguro que el estudio no encontrará una diferencia significativa.

Del capítulo sobre [[poder|poder]]: con 5 % y 80 %, el efecto debe medir $1.96+0.84=2.8$ errores estándar. Con $n$ personas en total, una parte $P$ con programa y el resto sin él,
:::anota
$$\operatorname{SE}^2=\n{1}{\frac{S^2}{Pn}}+\n{2}{\frac{S^2}{(1-P)n}}=\frac{S^2}{P(1-P)\,n}$$
1 arriba | los que reciben el programa
2 abajo | los que no
:::
Multiplica la raíz por 2.8 y sale la fórmula.

**Factores que lo aumentan.** Sortear por grupos multiplica la varianza por el [[deff|efecto de diseño]]. Que participe solo una parte divide el efecto que verás: ve [[ofrecido|el efecto de ofrecer y de recibir]]. Y buscar una diferencia de efectos entre dos grupos, como hombres y mujeres, duplica el error.

## Un ejemplo resuelto
En la Ciudad hay 900 hogares y un programa que da 3 soles. Recibe la mitad.
:::anota
$$2.8\cdot\n{1}{9.02}\,\sqrt{\frac1{\n{2}{0.25}\cdot\n{3}{900}}}\approx1.7$$
1 arriba | soles: cuánto varía el gasto
2 abajo | la mitad por la mitad
3 abajo | hogares
:::
- **Se sortean hogares.** El mínimo es de 1.7 soles. Alcanza.
- **Se sortean manzanas enteras.** Los vecinos se parecen, y el mínimo sube a 7.5. Con el mismo presupuesto, el estudio ya no sirve.

La razón de esa diferencia es el [[deff|efecto de diseño]].

:::repite
- Desviación estándar, en soles | 9.02 | 12 | 20 | 15
- Hogares | 900 | 600 | 400 | 1000
- Parte con programa | 0.5 | 0.5 | 0.5 | 0.3
- Hogares por las dos partes :: los hogares, por la parte con programa y por la parte sin él | 225 | 150 | 100 | [210]
- Error estándar :: la desviación entre la raíz de lo anterior | 0.60 | 0.98 | [2.00] | [1.04]
- Efecto mínimo detectable :: 2.8 por el error estándar | 1.7 | [2.7] | [5.6] | [2.9]
si Hogares por las dos partes | 450 | 300 | 200 | 300 | Falta multiplicar por la parte sin programa.
si Efecto mínimo detectable | 1.18 | 1.92 | 3.92 | 2.03 | Usaste 1.96, y así el efecto se detecta la mitad de las veces. Para 80 % de poder va 2.8.
:::

## Problemas
### Efecto mínimo con 400 personas
Tu presupuesto da para 400 personas, la mitad con programa. La desviación estándar es 20 puntos. ¿Cuál es el efecto mínimo detectable?
:::respuesta 5.6 0.03
Correcto.
:::
:::si 2.8 resta
Dividiste 20 entre la raíz de 400. Esa es la fórmula de un solo promedio, y aquí restas dos.
:::
:::si 3.92
Usaste 1.96. Con eso detectas la mitad de las veces.
:::
:::pista
$P(1-P)n=100$.
:::
:::solución
:::anota
$$2.8\cdot\frac{\n{1}{20}}{\sqrt{\n{2}{0.25\cdot400}}}=5.6$$
1 arriba | cuánto varía la gente
2 abajo | 400 personas, mitad y mitad
:::
:::
### Efecto mínimo con participación parcial
Tu diseño puede detectar un efecto de 4 soles entre quienes tuvieron la oferta y quienes no. Solo participa la mitad, y sin oferta no participa nadie. ¿Cuál es el efecto más chico de recibir que puedes ver?
:::respuesta 8 soles
Correcto: 4/0.5.
:::
:::si 2
Al revés: como participa la mitad, el efecto de recibir tiene que ser el doble para dejar 4 en promedio.
:::
:::pista
Lo que ves es el efecto de recibir por la parte que participa.
:::
:::solución
:::anota
$$\frac{\n{1}{4}}{\n{2}{0.5}}=8$$
1 arriba | el efecto repartido entre todos
2 abajo | la parte que participó
:::
:::
### Diferencia de efectos entre dos grupos
Quieres saber si el programa sirve más a las mujeres que a los hombres, mitad y mitad. Esperas que esa diferencia sea la mitad del efecto total. ¿Cuántas veces más muestra necesitas que para ver el efecto total?
:::respuesta 16
Correcto. Por eso tantos hallazgos por subgrupo no se repiten.
:::
:::si 4
Ese es solo el doble de error. Falta que el efecto buscado es la mitad.
:::
:::si 8 raiz-del-tamano
Los dos factores entran al cuadrado.
:::
:::pista
El doble de error y la mitad de efecto: hay que ganar un factor 4 en el error estándar.
:::
:::solución
Cada sexo tiene la mitad de la gente, así que la varianza del efecto en cada uno es el doble. Al restar se suman: cuatro veces la varianza, el doble del error. Y el efecto es la mitad. En total falta un factor 4 en el error, o sea $4^2=16$ en la muestra.
:::
### Resultado menor que el efecto detectable
Un estudio podía detectar efectos de 5 puntos o más con una potencia de 80 %. Estimó un efecto de 3 puntos, no significativo. ¿Qué conclusión corresponde?
:::opciones
- Un efecto de 3 puntos no se distingue de cero :: Correcto. El estudio era pequeño para un efecto de ese tamaño.
- El programa no tuvo efecto :: Un resultado no significativo no demuestra que el efecto sea cero. La estimación fue de 3 puntos.
- El efecto real es menor de 5 puntos :: Con 80 % de potencia, un efecto de 5 puntos deja de detectarse en una de cada cinco muestras.
:::
:::pista
El error estándar es cerca de $5/2.8$. ¿Qué valores abarca el intervalo?
:::
:::solución
El error estándar es $5/2.8=1.79$. El intervalo de 95 % va de $3-3.5=-0.5$ a $3+3.5=6.5$ puntos. Incluye el cero y también el 5.
:::
### Cálculo ajeno de un efecto mínimo
Se seleccionan 600 personas al azar y la mitad recibe el programa. La desviación estándar es 15. Se busca una potencia de 80 % con 95 % de confianza. Una línea del cálculo tiene un error y las siguientes arrastran su resultado. ¿En cuál empieza?
:::calculo 3
- Varianza | $15^2=225$
- Factor | $1.96+0.84=2.80$
- Error estándar de la diferencia | $\sqrt{225/600}=0.61$
- Efecto mínimo detectable | $2.80\times0.61=1.71$
corrige | $\sqrt{225/300+225/300}=1.22$ | Esa cuenta es la de un solo promedio con 600 personas. Aquí se restan dos, de 300 cada uno. El efecto mínimo es 3.43, el doble.
:::
:::pista
¿Cuántas personas hay en cada grupo?
:::
:::solución
El error está en el error estándar de la diferencia. Las varianzas de los dos promedios se suman: $225/300+225/300=1.5$, y su raíz es $1.22$. El efecto mínimo detectable queda en $2.80\times1.2247=3.43$.
:::

## Cuándo no vale
- **No es el efecto que tendrá el programa.** Es una propiedad del estudio.
- **Que se pueda detectar no lo hace probable.** Se compara con lo que lograron programas parecidos: ve [[efecto-esperable|efecto que se puede esperar]].
- **No se calcula con el efecto observado.** Usa la varianza y el diseño.
- **El 2.8 supone muchos grupos sorteados.** Con pocos, el número es mayor.
- **Detectar no es medir bien.** Si importa de cuánto es el efecto, la muestra se calcula por [[muestra-precision|precisión]].

## En R
```r
S <- 9.02; n <- 900; P <- 0.5
(qnorm(0.975) + qnorm(0.8)) * S / sqrt(P * (1 - P) * n)   # 1.68
```

## Para el informe
"Con 900 hogares y asignación por mitades, el estudio puede detectar efectos de 1.7 soles o más, con poder de 80 % y significancia de 5 %."

## Dónde leerlo
La evaluación de impacto en la práctica, capítulo 15.
