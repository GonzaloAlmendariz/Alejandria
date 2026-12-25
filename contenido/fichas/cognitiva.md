---
en: cognitive interviewing
simbolos: ["pᵢ", d]
alias: [entrevista cognitiva, pretest cognitivo, pensar en voz alta, think aloud, probing, sondeo, prueba de comprensión, cognitive interview, cognitive pretesting, validar cuestionario]
preguntas: ["¿Cómo sé si entienden mi pregunta?", "¿Cuántas entrevistas cognitivas hago?"]
respuesta: "Es una entrevista corta en la que la persona contesta y explica cómo llegó a su respuesta. Muestra qué entendió antes de gastar en la encuesta."
formula: |
  $$P(\n{1}{\text{ver la falla}})=1-(1-\n{2}{d}\,\n{3}{p})^{\n{4}{n}}$$
  1 abajo | al menos una vez
  2 arriba | qué tan seguido la notas cuando ocurre
  3 abajo | a cuánta gente le ocurre
  4 arriba | cuántas entrevistas haces
  lee | uno menos la probabilidad de que no aparezca en ninguna entrevista.
figura: cognitiva
confunde:
  - [prueba-piloto, "**\"Nadie preguntó nada en el piloto, así que se entiende.\"** Es falso. La gente contesta aunque haya entendido otra cosa, y no lo avisa. La prueba piloto ensaya el trabajo completo. La entrevista cognitiva averigua qué entendió cada persona."]
---
## La idea
Lees tu pregunta a alguien parecido a quienes vas a encuestar y averiguas cómo llegó a su respuesta. Hay dos maneras, que se pueden combinar:

- **Pensar en voz alta** (*think-aloud*). La persona dice lo que se le va ocurriendo mientras contesta.
- **Repreguntar** (*probing*). "¿Qué entendió por hogar?", "¿Cómo llegó a ese número?", "¿Qué pensó al elegir *a veces*?".

**No se buscan porcentajes.** Se buscan fallas. Por eso no hace falta una muestra sorteada: conviene elegir personas distintas entre sí, sobre todo aquellas con las que la pregunta podría fallar, como mayores, quienes tienen poca escolaridad o quienes hablan otra lengua.

**Cuántas hacer.** Las guías de GESIS hablan de entre 5 y 30 por ronda, con unas 20 como lo más común. La fórmula de arriba muestra el límite: una falla que le ocurre a poca gente puede no aparecer. En un estudio con 90 entrevistas aparecieron 210 fallas. Con grupos de 15 se veían, en promedio, unas 94.

**Dos rondas valen más que una larga.** Se corrige después de la primera y se prueba la corrección, que también puede fallar.

## Un ejemplo resuelto
Una falla le ocurre al 20 % de las personas y la notas en la mitad de los casos en que ocurre. Haces 15 entrevistas.

:::anota
$$1-(1-\n{1}{0.5\cdot0.2})^{15}=1-\n{2}{0.9^{15}}=\n{3}{0.79}$$
1 arriba | la probabilidad de verla en una entrevista
2 abajo | que no aparezca en ninguna
3 arriba | de cada cinco fallas así, una se escapa
:::

Con la mitad de entrevistas, 7 u 8, se verían poco más de la mitad. Si mejoras las repreguntas y la notas en 9 de cada 10 casos, con 15 entrevistas llegas a 95 %. **Mejorar las repreguntas rinde tanto como hacer más entrevistas.**

## Problemas
### Falla poco frecuente
Una falla le ocurre al 10 % de la gente y siempre la notas cuando ocurre. ¿Qué probabilidad hay de verla al menos una vez en 10 entrevistas?
:::respuesta 65.1 0.6 %
Correcto. Una de cada tres veces se te escapa.
:::
:::si 100
Multiplicaste 10 por 10 %. Eso cuenta cuántas veces se espera verla, y no la probabilidad de verla alguna vez.
:::
:::si 34.9
Esa es la probabilidad de que no aparezca nunca.
:::
:::pista
Calcula primero la probabilidad de que no aparezca en ninguna de las diez.
:::
:::solución
$$1-0.9^{10}=1-0.349=0.651$$
:::
### Conclusión válida
En 20 entrevistas cognitivas, 6 personas entendieron mal la palabra "ingreso". ¿Qué puedes escribir?
:::opciones
- La palabra se entiende mal con frecuencia y conviene cambiarla :: Correcto. Con seis casos ya hay motivo para corregir.
- El 30 % de la población entiende mal la palabra :: Las personas se eligieron a propósito. No hay cómo estimar un porcentaje.
- Hace falta entrevistar a más gente antes de cambiarla :: Si ya viste la falla seis veces, sigue corregir y volver a probar.
:::
:::pista
¿Cómo se eligió a esas 20 personas?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La fórmula supone entrevistas independientes** y la misma probabilidad en todas. Si eliges a propósito a quienes más pueden confundirse, encuentras las fallas antes.
- **No todas las fallas pesan igual.** Una que le ocurre al 2 % puede ser grave si ese 2 % es tu población de interés.
- **Contestar y explicar a la vez no es lo mismo que contestar.** Algunas personas piensan más de lo normal y otras no saben decir cómo llegaron a su respuesta.
- **No mide la duración ni la logística.** Para eso está la [[prueba-piloto|prueba piloto]].

## En R
```r
ver <- function(n, p, d = 1) 1 - (1 - d * p)^n
ver(15, .20, .5)                       # 0.794
ver(15, .20, .9)                       # 0.951
ceiling(log(1 - .80) / log(1 - .10))   # 16 entrevistas para ver, con 80 %, una falla del 10 %
```

## Para el informe
:::anota
"El cuestionario se probó en {1:dos rondas de 12 entrevistas cognitivas}, con personas de distinta edad y escolaridad. Se modificaron {2:7 de 40 preguntas}."
1 arriba | la segunda prueba las correcciones
2 abajo | para qué sirvió
:::

## Dónde leerlo
- <a href="https://core.ac.uk/download/286229969.pdf" target="_blank" rel="noreferrer">Lenzner, Neuert y Otto (2016)</a>, en las guías de GESIS, explican las técnicas y cómo organizarlas.
- <a href="https://faculty.isr.umich.edu/fredconrad/wp-content/uploads/2015/12/public_opin_q-2011-blair-636-58.pdf" target="_blank" rel="noreferrer">Blair y Conrad (2011)</a> hicieron el estudio de las 90 entrevistas y usan esta fórmula. Los dos textos están en inglés.
- @lohr(1.5) recomienda probar el cuestionario antes de usarlo.
