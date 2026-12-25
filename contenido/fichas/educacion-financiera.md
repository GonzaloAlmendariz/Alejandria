---
en: financial literacy score
simbolos: [C, B, A]
alias: [educación financiera, alfabetización financiera, puntaje de educación financiera, conocimientos financieros, inclusión financiera, financial literacy]
preguntas: ["¿Cómo se mide la educación financiera?", "¿Cómo se arma el puntaje de la OCDE?", "¿Mido lo que sabe o lo que hace?"]
respuesta: "Es un puntaje que junta lo que una persona sabe de dinero, lo que hace y lo que piensa. El de la OCDE se lleva a 100."
formula: |
  $$\text{puntaje}=(\n{1}{C}+\n{2}{B}+\n{3}{A})\cdot5$$
  1 abajo | conocimiento, de 0 a 7
  2 arriba | conducta, de 0 a 9
  3 abajo | actitud, de 0 a 4
  lee | se suman los tres, que dan 20 como máximo, y se multiplica por 5.
figura: educacion-financiera
confunde:
  - [puntajes, "**\"Sacó 60, así que responde bien el 60 % de las preguntas.\"** Es falso. Más de la mitad del puntaje es conducta y actitud. En la otra ficha un puntaje se compara con el de los demás. Aquí cada punto tiene un significado."]
---
## La idea
Saber qué es la inflación no hace que alguien ahorre. Por eso el cuestionario de la OCDE mide tres cosas aparte:

- **Conocimiento, 7 puntos.** Uno por respuesta correcta: dividir una suma, inflación, interés simple y compuesto, riesgo.
- **Conducta, 9 puntos.** Uno por cada práctica cuidadosa: llevar un presupuesto, ahorrar, pagar a tiempo, comparar antes de contratar, no prestarse para llegar a fin de mes.
- **Actitud, 4 puntos.** Frases como "prefiero gastar que ahorrar", con respuestas de 1 a 5. Se promedian y se resta 1.

**Pesan distinto:** la conducta es casi la mitad. Es una decisión, no un cálculo. Con otros pesos, el orden entre grupos podría cambiar.

**Se informan los tres por separado.** Un curso puede subir el conocimiento y no mover la conducta. El total lo escondería.

## Un ejemplo resuelto
Son datos inventados. Dos grupos de comerciantes:

| | Conocimiento | Conducta | Actitud | Puntaje |
|:--|--:|--:|--:|--:|
| Mercado A | 6 | 4 | 2 | 60 |
| Mercado B | 3 | 7 | 2 | 60 |

:::anota
$$(\n{1}{6+4}+2)\cdot5=60\qquad(\n{2}{3+7}+2)\cdot5=60$$
1 abajo | saben y no lo aplican
2 abajo | lo hacen bien sin saber los términos
:::
**El mismo puntaje pide dos programas distintos.** En A sirve ayudar a aplicar: recordatorios, una cuenta de ahorro. En B, una charla corta de conceptos.

## Problemas
### Puntaje de una persona
Una persona acierta 4 preguntas de conocimiento y tiene 5 conductas cuidadosas. En las frases de actitud promedia 3.2, de 1 a 5. ¿Cuál es su puntaje sobre 100?
:::respuesta 56
Correcto.
:::
:::si 61
A la actitud hay que restarle 1, para que vaya de 0 a 4.
:::
:::si 11.2
Ese es sobre 20.
:::
:::pista
La actitud vale $3.2-1=2.2$.
:::
:::solución
$$(4+5+2.2)\cdot5=56$$
:::
### Comparación con una encuesta antigua
Una encuesta de 2019 puso la actitud de 1 a 5, y la de este año, de 0 a 4. El puntaje bajó. ¿Qué se hace?
:::opciones
- Se recalcula la de 2019 con la escala de 0 a 4 y se vuelve a comparar :: Correcto. La regla cambió en 2022. Parte de la baja puede ser solo eso.
- Se informa la baja :: Puede no haber ocurrido nada.
- Se comparan solo los que contestaron todo :: No arregla que las dos escalas sean distintas.
:::
:::pista
¿Cuánto puntaje pierde cualquiera al pasar de una escala a la otra?
:::
:::solución
La primera. Con la base antigua, basta restar 1 a la actitud de cada persona antes de sumar.
:::

## Cuándo no vale
- **La gente casi no usa bancos.** Varias conductas suponen productos formales. Se agregan las juntas, el fiado y el ahorro en animales, y se dice que ya no es el puntaje original.
- **Se declara lo que se debería hacer.** Muchos dicen que llevan un presupuesto. Se pide un detalle: cuándo lo anotó por última vez.
- **La falta de dinero parece mala conducta.** Quien se presta para comer pierde el punto. A veces se mide pobreza.
- **Se evalúa un curso con el total.** Se elige antes cuál de los tres debe moverse.
- **Las respuestas en blanco.** Que alguien no conteste no es que falle. La guía dice qué hacer en cada pregunta, y se sigue.

## En R
```r
p <- function(con, cond, act_1a5) (con + cond + act_1a5 - 1) * 5
c(A = p(6, 4, 3), B = p(3, 7, 3), persona = p(4, 5, 3.2))      # 60 60 56
```

## Para el informe
:::anota
"El puntaje promedio es {1:60 sobre 100}. Los comerciantes conocen los conceptos (6 de 7) y {2:aplican menos de la mitad de las prácticas (4 de 9)}. Se siguió {3:la guía de la OCDE de 2022}."
1 arriba | el total, primero
2 abajo | lo que explica el total
3 abajo | la versión, porque la regla cambió
:::

## Dónde leerlo
- <a href="https://t4.oecd.org/financial/education/2022-INFE-Toolkit-Measuring-Finlit-Financial-Inclusion.pdf" target="_blank" rel="noreferrer">OCDE, guía de 2022</a>, abierta y en inglés. El cuestionario y la manera de sumar los puntos, en el anexo A.
