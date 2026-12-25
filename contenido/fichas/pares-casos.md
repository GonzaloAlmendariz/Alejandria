---
en: matched case-control study
simbolos: []
alias: [casos y controles emparejados, casos y controles pareados, matched case-control, controles emparejados, pares de caso y control, regresión logística condicional]
preguntas: ["Busqué un control de la misma edad para cada caso. ¿Cómo lo analizo?", "¿Por qué solo cuentan los pares distintos?"]
respuesta: "Cada caso va con un control parecido. La razón de momios divide los pares donde solo el caso estuvo expuesto entre los pares donde solo lo estuvo el control."
formula: |
  $$\text{OR}=\frac{\n{1}{f}}{\n{2}{g}}$$
  1 arriba | pares con expuesto solo el caso
  2 abajo | pares con expuesto solo el control
  lee | la razón de momios es f entre g. Los pares en que los dos hicieron lo mismo no cuentan.
confunde:
  - [mcnemar, "Es la prueba que corresponde a estos pares. Allí el par es una persona antes y después."]
  - [emparejar, "Allí se empareja a participantes con no participantes. Aquí, a casos con controles."]
---
## La idea
Si la edad influye en la enfermedad y en la exposición, se puede buscar para cada caso un control de la misma edad y del mismo barrio. Así la edad deja de diferenciar a los grupos.

Lo que se hizo al elegir se respeta al analizar. La unidad ya no es la persona, es **el par.**

- Los dos expuestos, o ninguno: el par no distingue nada.
- Solo el caso expuesto: apunta a que la exposición daña.
- Solo el control expuesto: apunta a lo contrario.

Si la exposición no hiciera nada, los dos últimos tipos saldrían más o menos en igual cantidad.

**Si se rompen los pares,** y se analizan los casos por un lado y los controles por otro, la razón de momios suele quedar más cerca de 1 de lo que corresponde. Al emparejar, los controles se volvieron parecidos a los casos también en la exposición.

## Un ejemplo resuelto
Datos inventados: 100 casos, cada uno con un control de la misma edad y barrio.

| | Control expuesto | Control no expuesto |
|:--|--:|--:|
| Caso expuesto | 20 | **30** |
| Caso no expuesto | **10** | 40 |

:::anota
$$\text{OR}=\frac{\n{1}{30}}{\n{2}{10}}=3$$
1 arriba | solo el caso
2 abajo | solo el control
:::

El error estándar del logaritmo usa solo esos pares: $\sqrt{1/30+1/10}=0.365$. El intervalo va de 1.5 a 6.1.

**Sin respetar los pares:** 50 casos y 30 controles expuestos, de 100 en cada grupo. La razón de momios es $50\cdot70/(50\cdot30)=2.33$. La cuenta se quedó corta.

## Problemas
### Razón de momios con pares
En 120 pares, los dos estuvieron expuestos en 30, solo el caso en 28, solo el control en 8 y ninguno en 54. ¿Cuál es la razón de momios?
:::respuesta 3.5 0.01
Correcto.
:::
:::si 2.02
Eso rompe los pares: compara 58 casos expuestos de 120 con 38 controles de 120.
:::
:::pista
Solo cuentan los pares en que uno estuvo expuesto y el otro no.
:::
:::solución
$28/8=3.5$. Los 84 pares iguales no entran.
:::
### Prueba con los pares distintos
En 25 pares solo el caso estuvo expuesto y en 15 solo el control. ¿Cuánto vale el estadístico $(f-g)^2/(f+g)$? Se compara con 3.84.
:::respuesta 2.5 0.01
Correcto. No alcanza para descartar el azar.
:::
:::si 10
Esa es la diferencia. Falta elevarla al cuadrado y dividir entre 40.
:::
:::si 0.25
Falta elevar la diferencia al cuadrado.
:::
:::pista
La diferencia es 10 y los pares distintos son 40.
:::
:::solución
$10^2/40=2.5$, menor que 3.84. Es la prueba de [[mcnemar]].
:::
### Lo que ya no se puede medir
Cada caso se emparejó con un control de la misma edad y el mismo distrito. ¿Qué ya no se puede averiguar con estos datos?
:::opciones
- Si la edad aumenta el riesgo :: Correcto. En cada par la edad es igual, así que no puede distinguir al caso del control.
- Si la exposición aumenta el riesgo :: Es justo lo que los pares permiten comparar.
- Si la exposición pesa más en los jóvenes que en los mayores :: Se puede: se comparan los pares jóvenes con los pares mayores.
:::
:::pista
¿Qué es idéntico dentro de cada par?
:::
:::solución
Lo que se usa para emparejar deja de poder estudiarse por sí mismo. Por eso se empareja solo por lo que estorba.
:::

## Cuándo no vale
- **Emparejar por algo que la exposición causa** borra parte del efecto que se busca.
- **Emparejar por muchas cosas** deja casos sin control y muchos pares iguales, que no informan.
- **Con varios controles por caso** se usa regresión logística condicional, que respeta cada grupo.
- **Con pocos pares distintos,** el intervalo sale enorme aunque haya cientos de pares.

## En R
```r
f <- 30; g <- 10
f / g                                                      # 3
exp(log(f / g) + c(-1.96, 1.96) * sqrt(1 / f + 1 / g))     # 1.47 a 6.14
binom.test(f, f + g)$p.value                               # 0.002
```

## Para el informe
"Cada caso se comparó con un control de la misma edad y distrito. En los pares donde solo uno estuvo expuesto, lo estuvo el caso 30 veces y el control 10 (OR 3.0, IC 95 %: 1.5 a 6.1)."

## Dónde leerlo
El <a href="https://www.cdc.gov/eis/field-epi-manual/chapters/analyze-interpret-data.html" target="_blank" rel="noreferrer">manual de epidemiología de campo de los CDC</a> explica por qué se usan solo los pares distintos y qué pasa si se rompen. En inglés.
