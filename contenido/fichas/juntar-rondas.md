---
en: pooling survey rounds
simbolos: [k]
alias: [juntar rondas, acumular encuestas, unir bases, suma de encuestas, dos años juntos, pooling, cumular, promedio móvil, estimación de periodo]
preguntas: ["¿Puedo juntar tres encuestas para hablar de un grupo pequeño?", "¿Qué hago con los pesos al unir dos bases?"]
respuesta: "Es unir varias encuestas iguales para tener más casos de un grupo pequeño. El resultado describe el periodo completo y no el último mes."
formula: |
  $$w_{\text{juntas}}=\frac{\n{1}{w}}{\n{2}{k}}$$
  1 arriba | el peso que tenía en su ronda
  2 abajo | cuántas rondas se juntan
  lee | cada peso se divide entre las rondas, para que la suma vuelva a ser una sola población.
figura: juntar-rondas
confunde:
  - [rondas, "**\"Si junto dos rondas veo mejor el cambio.\"** Es falso: al juntarlas el cambio desaparece dentro del promedio. Juntar sirve para describir a un grupo pequeño. Para ver un cambio se restan."]
---
## La idea
En cada encuesta de 1200 hay unas 80 personas del grupo que te interesa, y su margen es de ±11 puntos. Con tres rondas son 240 y el margen baja a ±6.3.

**Se puede juntar si** las preguntas son las mismas, la población es la misma y la manera de entrevistar no cambió. Antes de unir se revisa que las categorías lleven los mismos códigos.

**Los pasos:**
1. Dividir cada peso entre el número de rondas. Los porcentajes no cambian con eso, y los totales sí: sin dividir, la población saldría triple.
1. Marcar de qué ronda es cada persona.
1. Tratar cada ronda como un estrato aparte, salvo que se repitan las manzanas.

**Lo que se obtiene es un dato del periodo:** "entre enero y diciembre, el 40 %". Si en ese tiempo hubo un cambio, el promedio lo esconde. **Primero se mira cada ronda por separado** y después se decide.

## Un ejemplo resuelto
Tres rondas tienen 70, 80 y 90 personas de una comunidad. Acceden al servicio 35, 44 y 45 de ellas, y todas pesan parecido.
:::anota
$$\frac{35+44+45}{\n{1}{70+80+90}}=\n{2}{51.7\,\%}\pm\n{3}{6.3}$$
1 abajo | 240 personas en el año
2 arriba | del periodo
3 abajo | con una ronda sería cerca de ±11
:::

Por ronda da 50, 55 y 50 %: sin tendencia a la vista, así que juntar tiene sentido.

## Problemas
### Peso al unir dos bases
Una persona pesa 50 en una encuesta cuyos pesos suman 10 000 habitantes. La unes con otra ronda de la misma población. ¿Cuánto pesa en la base unida, si quieres que sume 10 000?
:::respuesta 25
Correcto.
:::
:::si 50
Con los pesos originales la base unida sumaría 20 000 habitantes.
:::
:::si 100
Multiplicaste. Ahora hay el doble de gente para representar a los mismos.
:::
:::pista
Hay dos rondas y una sola población.
:::
:::solución
$$\frac{50}{2}=25$$
:::
### Grupo que cambió
En enero el 30 % tenía el seguro y en diciembre, el 50 %. Al juntar las dos rondas sale 40 %. ¿Qué dices?
:::opciones
- Que subió de 30 a 50 %, con el margen de esa diferencia :: Correcto. El cambio es lo que importa, y el 40 % no describe a ningún mes.
- Que el 40 % tiene el seguro :: Hoy lo tiene la mitad. El 40 % es un promedio de dos momentos distintos.
- Que se junten más rondas para estar seguros :: Con más rondas el promedio sigue mezclando meses distintos.
:::
:::pista
¿En qué mes fue verdad el 40 %?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si se repite gente entre rondas,** no hay tantos casos como parece. Con un panel, tres rondas de 80 son 80 personas.
- **Comparar 2022-2023 con 2023-2024** usa dos veces el año 2023. La diferencia sale achicada y el margen común ya no sirve.
- **Si cambió la pregunta,** se analiza cada versión por separado.
- **Los márgenes se calculan con el diseño de todas las rondas,** no con la fórmula simple del ejemplo.
- **Si en realidad quieres agregar datos a las mismas personas,** la operación es otra: [[unir-bases]].

## En R
```r
si <- c(35, 44, 45); n <- c(70, 80, 90)
p <- sum(si) / sum(n)
round(100 * c(p = p, margen = 1.96 * sqrt(p * (1 - p) / sum(n))), 1)   # 51.7 6.3
# svydesign(ids = ~upm, strata = ~interaction(ronda, estrato), weights = ~I(w / 3), data = junta, nest = TRUE)
```

## Para el informe
:::anota
"Por el tamaño del grupo se unieron {1:tres rondas de 2025, con 240 casos}. El dato describe {2:el año completo}; no se vio una tendencia entre rondas."
1 arriba | cuántas y con cuántos casos
2 abajo | no es el dato de diciembre
:::

## Dónde leerlo
- @lohr(4.3) trata las estimaciones para grupos dentro de una encuesta.
- <a href="https://www.census.gov/content/dam/Census/programs-surveys/nsch/tech-documentation/methodology/2017-NSCH-Guide-to-Multi-Year-Estimates.pdf" target="_blank" rel="noreferrer">Guía de la oficina del censo de Estados Unidos</a>, abierta y en inglés, para unir años de una encuesta de salud.
