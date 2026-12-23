---
en: minimum detectable effect
simbolos: [EMD, MDE]
alias: [efecto mínimo detectable, MDE, minimum detectable effect, tamaño de efecto, effect size, interacción cuesta 16]
preguntas: ["¿Cuál es el efecto más chico que puedo detectar?", "¿Vale la pena hacer esta evaluación con el presupuesto que tengo?"]
respuesta: "Es el efecto real más chico que tu estudio detectaría casi siempre. Mide unas 2.8 veces el error estándar."
formula: '\text{EMD}=2.8\,\sqrt{\frac{S^2}{P(1-P)\,n}}'
figura: emd
calculadora: emd
confunde:
  - [tamano, "Es la misma cuenta al revés: aquí la gente ya está fija y buscas el efecto."]
---
## La idea
Antes de gastar en una evaluación, pregunta qué efecto podría ver. Si el mínimo detectable es de 8 puntos y nadie espera más de 3, el estudio terminará casi seguro en "no encontramos nada".

Del capítulo sobre [[poder|poder]]: con 5 % y 80 %, el efecto debe medir $1.96+0.84=2.8$ errores estándar. Con $n$ personas en total, una parte $P$ con programa y el resto sin él,
$$\operatorname{SE}^2=\frac{S^2}{Pn}+\frac{S^2}{(1-P)n}=\frac{S^2}{P(1-P)\,n}$$
Multiplica la raíz por 2.8 y sale la fórmula.

**Tres cosas lo agrandan.** Sortear por grupos multiplica la varianza por el [[deff|efecto de diseño]]. Que participe solo una parte divide el efecto que verás: ve [[ofrecido|lo ofrecido y lo recibido]]. Y buscar una diferencia de efectos entre dos grupos, como hombres y mujeres, duplica el error.

## Un ejemplo resuelto
En la Ciudad hay 900 hogares y un programa que da 3 soles. Recibe la mitad.
- **Se sortean hogares.** $2.8\cdot9.02\sqrt{1/(0.25\cdot900)}\approx1.7$ soles. Alcanza.
- **Se sortean manzanas enteras.** Los vecinos se parecen, y el mínimo sube a 7.5. Con el mismo presupuesto, el estudio ya no sirve.

Por qué cambia tanto se ve en el capítulo 6.

## Problemas
### Con lo que hay
Tu presupuesto da para 400 personas, la mitad con programa. La desviación estándar es 20 puntos. ¿Cuál es el efecto mínimo detectable?
:::respuesta 5.6 0.03
Correcto.
:::
:::si 2.8
Dividiste 20 entre la raíz de 400. Esa es la fórmula de un solo promedio, y aquí restas dos.
:::
:::si 3.92
Usaste 1.96. Con eso detectas la mitad de las veces.
:::
:::pista
$P(1-P)n=100$.
:::
:::solución
$2.8\cdot20/\sqrt{100}=5.6$.
:::
### Si participa la mitad
Tu diseño puede detectar un efecto de 4 soles entre quienes tuvieron la oferta y quienes no. Solo participa la mitad, y sin oferta no participa nadie. ¿Cuál es el efecto más chico de recibir que puedes ver?
:::respuesta 8
Correcto: 4/0.5.
:::
:::si 2
Al revés: como participa la mitad, el efecto de recibir tiene que ser el doble para dejar 4 en promedio.
:::
:::pista
Lo que ves es el efecto de recibir por la parte que participa.
:::
:::solución
$4/0.5=8$.
:::
### Una diferencia entre diferencias
Quieres saber si el programa sirve más a las mujeres que a los hombres, mitad y mitad. Esperas que esa diferencia sea la mitad del efecto total. ¿Cuántas veces más muestra necesitas que para ver el efecto total?
:::respuesta 16
Correcto. Por eso tantos hallazgos por subgrupo no se repiten.
:::
:::si 4
Ese es solo el doble de error. Falta que el efecto buscado es la mitad.
:::
:::si 8
Los dos factores entran al cuadrado.
:::
:::pista
El doble de error y la mitad de efecto: hay que ganar un factor 4 en el error estándar.
:::
:::solución
Cada sexo tiene la mitad de la gente, así que la varianza del efecto en cada uno es el doble. Al restar se suman: cuatro veces la varianza, el doble del error. Y el efecto es la mitad. En total falta un factor 4 en el error, o sea $4^2=16$ en la muestra.
:::

## Cuándo no vale
- **No es el efecto que tendrá el programa.** Es una propiedad del estudio.
- **No se calcula con el efecto observado.** Usa la varianza y el diseño.
- **El 2.8 supone muchos grupos sorteados.** Con pocos, el número es mayor.

## En R
```r
S <- 9.02; n <- 900; P <- 0.5
(qnorm(0.975) + qnorm(0.8)) * S / sqrt(P * (1 - P) * n)   # 1.68
```

## Para el informe
"Con 900 hogares y asignación por mitades, el estudio puede detectar efectos de 1.7 soles o más, con poder de 80 % y significancia de 5 %."

## Dónde leerlo
La evaluación de impacto en la práctica, capítulo 15.
