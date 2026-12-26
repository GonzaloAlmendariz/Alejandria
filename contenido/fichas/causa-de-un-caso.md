---
en: probability of causation
simbolos: []
alias: [probabilidad de causa, probability of causation, probabilidad de necesidad, causas de un efecto, más probable que no, atribución a un caso]
preguntas: ["¿Esta persona se enfermó por el producto?", "¿Qué significa que el riesgo se duplicó?"]
respuesta: "Un estudio dice cuánto sube el riesgo en un grupo. Para una persona solo da un mínimo: uno menos uno entre la razón de riesgos."
confunde:
  - [fraccion-atribuible, "La cuenta es la misma y la pregunta es otra. Allí es una proporción de casos. Aquí es la probabilidad en uno, y solo se conoce su mínimo."]
  - [probabilidad-al-reves, "\"Quienes tomaron el producto se enferman más\" no dice qué tan probable es que lo haya causado en alguien."]
---
## La idea
Hay dos preguntas distintas:

- **Hacia adelante:** ¿qué pasa si la gente usa esto? La contesta un experimento.
- **Hacia atrás:** esta persona lo usó y enfermó. ¿Fue por eso? **Nadie puede ver qué le habría pasado sin usarlo.**

Entre quienes usaron el producto y enfermaron, algunos habrían enfermado igual. Si el producto no protegió a nadie, la parte que enfermó por él es lo que sobra. Si protegió a algunos, dañó a más gente de lo que muestra la diferencia. Por eso es un mínimo:
:::anota
$$\text{probabilidad de que fuera la causa}\ge1-\frac{1}{\n{1}{\text{RR}}}$$
1 abajo | riesgo con el producto entre riesgo sin él
:::
**Con una razón de 2, el mínimo es 50 %.** De ahí viene la regla de "se duplicó el riesgo" que se usa en algunos juicios.

## Un ejemplo resuelto
Datos inventados. De cada 1000 trabajadores expuestos a un solvente, 12 desarrollan una lesión. De cada 1000 no expuestos, 4.
:::anota
$$1-\frac{1}{\n{1}{12/4}}=67\,\%$$
1 abajo | razón de 3
:::
Para un trabajador expuesto que tiene la lesión, la probabilidad de que el solvente la causara es **al menos 67 %.** Puede ser más.

Eso vale si los expuestos y los no expuestos son comparables, y si no se sabe nada más de esta persona. Si se sabe que fumaba, hay que usar los riesgos de quienes fuman.

## Problemas
### Mínimo para un caso
La razón de riesgos es 2.5. ¿Cuál es la probabilidad mínima de que la exposición causara un caso?
:::respuesta 60 0.01 %
Correcto.
:::
:::si 40
Es $1/2.5$: la parte que habría ocurrido igual, como máximo.
:::
:::pista
$1-1/2.5$.
:::
:::solución
$1-0.4=0.6$.
:::
### Razón para llegar a tres cuartos
¿Qué razón de riesgos hace falta para que el mínimo sea 75 %?
:::respuesta 4 0.001
Correcto.
:::
:::si 1.75
El mínimo no es el aumento del riesgo.
:::
:::pista
$1/\text{RR}=0.25$.
:::
:::solución
$1/0.25=4$.
:::
### Razón menor que dos
La razón de riesgos es 1.6. La empresa dice: "es más probable que nuestro producto no fuera la causa". ¿Es correcto?
:::opciones
- No, 38 % es un mínimo y la verdad puede pasar de 50 % :: Correcto. Con estos datos no se sabe.
- Sí, 38 % es menos que la mitad :: Es el piso, no el valor.
- Sí, porque la razón es menor que 2 :: Esa regla solo sirve para afirmar, no para negar.
:::
:::pista
¿El 38 % es la probabilidad o su límite de abajo?
:::
:::solución
$1-1/1.6=0.375$. Entre 38 % y 100 % no se puede decidir.
:::

## Cuándo no vale
- **El estudio no es comparable.** Si los expuestos ya eran distintos, la razón mezcla otras causas.
- **Un diseño de [[casos-controles]].** Da razones de momios. Se parecen a las de riesgo solo si la enfermedad es rara.
- **Hay información de la persona.** Un examen que muestra el solvente en sangre pesa más que cualquier promedio.
- **La razón tiene margen.** Si va de 1.5 a 6, el mínimo va de 33 % a 83 %.

## En R
```r
minimo <- function(rr) pmax(0, 1 - 1 / rr)
round(100 * minimo(c(12 / 4, 2.5, 2, 1.6)), 1)   # 66.7, 60, 50 y 37.5
round(100 * minimo(c(1.5, 6)), 0)                # 33 y 83
```

## Para el informe
"El riesgo de lesión es tres veces mayor entre los expuestos. Para un trabajador expuesto con la lesión, la probabilidad de que la exposición la causara es de al menos 67 %, si es comparable con los del estudio."

## Dónde leerlo
El <a href="https://arxiv.org/pdf/1311.7513" target="_blank" rel="noreferrer">artículo de Dawid, Musio y Fienberg</a> distingue los efectos de una causa de las causas de un efecto y deduce el mínimo. En inglés.
