---
en: probability of leading, lead and standard error
simbolos: []
alias: [probabilidad de ganar, quién va primero, empate técnico, ventaja en una encuesta, probability of leading, statistical tie]
preguntas: ["¿Qué probabilidad hay de que vaya ganando de verdad?", "¿Un empate técnico significa que da lo mismo?"]
respuesta: "Es la probabilidad de que quien va adelante en la encuesta también vaya adelante en la gente. Sale de dividir la ventaja entre su error estándar."
formula: |
  $$z=\frac{\n{1}{D}}{\n{2}{\sqrt{(s-D^2)/n}}}$$
  1 arriba | la ventaja
  2 abajo | su error, con $s$ la suma de los dos
  lee | la ventaja, entre la raíz de la suma de los dos porcentajes menos la ventaja al cuadrado, entre los entrevistados.
figura: ventaja-probabilidad
confunde:
  - [diferencia-opciones, "**\"Es empate técnico, están iguales.\"** Es falso: la encuesta no alcanza para asegurarlo, y aun así uno puede tener 90 % de probabilidad de ir primero. En la otra ficha se calcula el margen de la ventaja. Aquí se pasa a una probabilidad."]
---
## La idea
A tiene 52 y B tiene 48. "Empate técnico", dice la nota. **Con esa frase se borra información:** 52 a 48 no es lo mismo que 50.1 a 49.9.

Lo que se quiere saber es qué tan probable es que A vaya primero en la gente. Se divide la ventaja entre su error estándar, y la [[normal|curva normal]] da la probabilidad:

| Ventaja entre error | Probabilidad de ir primero |
|--:|--:|
| 0 | 50 % |
| 0.5 | 69 % |
| 1 | 84 % |
| 1.64 | 95 % |
| 2 | 98 % |

**Eso cuenta solo el azar del sorteo.** Un estudio comparó miles de encuestas con los resultados y halló que el error real fue cerca del doble del que anunciaban. Está en [[promedio-encuestas|promedio de encuestas]]. Lo prudente es repetir la cuenta con el error al doble.

**Y es la probabilidad de ir primero hoy.** Ganar el domingo es otra cosa: la gente cambia, decide tarde o no va.

## Un ejemplo resuelto
Son datos inventados: 1000 votos válidos, A 52 % y B 48 %. La ventaja es 0.04 y la suma es 1.

:::anota
$$\sqrt{\frac{1-0.04^2}{1000}}=0.0316\qquad\frac{\n{1}{0.04}}{\n{2}{0.0316}}=1.27$$
1 arriba | cuatro puntos
2 abajo | tres puntos de error
:::
**A 1.27 le corresponde 90 %.**

**Con el error al doble,** la división da 0.63 y la probabilidad baja a 74 %. Tres de cada cuatro: va adelante, y no es seguro.

**¿Qué ventaja hace falta para 95 %?** $1.64\cdot3.16=5.2$ puntos solo por azar, y 10.4 con el error al doble.

## Problemas
### Ventaja entre error
Una encuesta de 900 personas da 45 % a A y 39 % a B. ¿Cuánto da la ventaja dividida entre su error estándar?
:::respuesta 1.97 0.02
Correcto. A eso le corresponde 98 %.
:::
:::si 3.6
Usaste el error de un solo porcentaje. El de la ventaja es casi el doble.
:::
:::si 1.8
Pusiste 1 en lugar de la suma, que aquí es 0.84.
:::
:::pista
$\sqrt{(0.84-0.06^2)/900}=0.0305$.
:::
:::solución
$$\frac{0.06}{0.0305}=1.97$$
:::
### Error al doble
La ventaja de A es 6 puntos y su error estándar es 3. Si el error real es el doble, ¿cuánto da la división?
:::respuesta 1
Correcto. La probabilidad baja de 98 a 84 %.
:::
:::si 2
Esa es con el error publicado.
:::
:::si 4
Multiplicaste la división por dos. Con más error, baja.
:::
:::pista
$6/6$.
:::
:::solución
$$\frac{6}{3\cdot2}=1$$
:::
### Titular
A tiene 74 % de probabilidad de ir primero. ¿Qué titular es correcto?
:::opciones
- "A va adelante, pero B podría estar primero" :: Correcto. Una de cada cuatro veces pasaría lo contrario.
- "A ganará la elección" :: Falta el 26 %, y falta que pase el tiempo.
- "A y B, empatados" :: La encuesta sí dice algo a favor de A.
:::
:::pista
¿Qué pasa el 26 % de las veces?
:::
:::solución
La primera. Y si después gana B, el 74 % no estaba mal: lo que pasa una de cada cuatro veces, pasa.
:::

## Cuándo no vale
- **74 % de probabilidad no es 74 % de los votos.** Es la confusión más común. Se escribe "3 de cada 4 veces".
- **Tres o más candidatos.** La cuenta es para dos. Con más, se simula muchas veces y se cuenta quién sale primero.
- **Diseño por manzanas.** El error de la ventaja se multiplica por la raíz del [[deff|efecto de diseño]].
- **Un valor inicial.** Esta probabilidad supone que antes de la encuesta no se sabía nada. Si otras diez decían lo contrario, se juntan.

## En R
```r
pr <- function(a, b, n, k = 1) { D <- a - b; pnorm(D / (k * sqrt((a + b - D^2) / n))) }
round(100 * c(pr(.52, .48, 1000), pr(.52, .48, 1000, 2)))      # 90 y 74
round(.06 / sqrt((.84 - .06^2) / 900), 2)                      # 1.97
```

## Para el informe
:::anota
"{1:A supera a B por 4 puntos}. {2:Según el azar del sorteo, A va primero con 90 % de probabilidad}. {3:Con el error que suelen tener estas encuestas, con 74 %}."
1 arriba | la ventaja
2 abajo | lo que dice la fórmula
3 abajo | lo que enseña la experiencia
:::

## Dónde leerlo
- <a href="https://sites.stat.columbia.edu/gelman/research/unpublished/polling-errors.pdf" target="_blank" rel="noreferrer">Shirani-Mehr y otros, sesgo y varianza de las encuestas electorales, 2018</a>, abierto, en inglés. De dónde sale el "error al doble".
