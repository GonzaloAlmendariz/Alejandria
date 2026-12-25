---
en: panel conditioning, rotation group bias
simbolos: []
alias: [costumbre en un panel, panel conditioning, condicionamiento del panel, sesgo del grupo de rotación, rotation group bias, gente que ya contestó antes, encuestados con experiencia]
preguntas: ["¿Contestar muchas veces cambia las respuestas?", "¿Los del panel siguen siendo gente común?"]
respuesta: "Es el cambio en las respuestas por haber sido entrevistado antes. Se mide al comparar, en el mismo mes, a quienes empiezan con quienes ya llevan varias entrevistas."
formula: |
  $$\n{1}{\bar y_{\text{con experiencia}}-\bar y_{\text{nuevos}}}=\n{2}{E}+\n{3}{L}$$
  1 abajo | mismas preguntas, mismo mes
  2 arriba | costumbre: contestan distinto
  3 abajo | se quedó otra clase de gente
  lee | la diferencia entre los que ya conocen la encuesta y los nuevos es la costumbre más la pérdida de gente.
figura: costumbre-panel
confunde:
  - [perdidas-panel, "**\"Si en el panel queda gente parecida a la del inicio, las respuestas son las de siempre.\"** Es falso. La misma persona puede contestar distinto la quinta vez. En la otra ficha está la gente que se va. Aquí, lo que le pasa a la que se queda."]
---
## La idea
Llevas un año preguntando a las mismas personas por su barrio y por las noticias. ¿Todavía se parecen a los demás? Pueden haber cambiado por contestar:

- **Aprenden el cuestionario.** Descubren que decir "sí" trae diez preguntas más.
- **Se fijan en el tema.** Alguien a quien le preguntan por las elecciones se inscribe para votar.
- **Contestan mejor.** Ya saben qué se pide y tienen los recibos a mano.

Es decir, **puede empeorar las respuestas o mejorarlas.**

**Cómo se mide.** En un panel que se renueva por partes, cada mes hay gente en su primera entrevista y gente en la quinta. Todas contestan lo mismo, el mismo mes. Si el resultado difiere, algo pasa con la experiencia.

**Los estudios no dan una sola respuesta:**

| Encuesta | Qué se vio |
|:--|:--|
| Empleo, Estados Unidos, 1994 a 2014 | En la primera entrevista, un desempleo 9 % mayor que el promedio. En la octava, 5 % menor |
| Opinión general, Estados Unidos | 37 de 310 preguntas con diferencia. Por azar se esperaban unas 16 |
| Gastos del hogar, Estados Unidos | Igual número de compras, con menos cifras redondeadas |

## Un ejemplo resuelto
Son datos inventados. En marzo, el desempleo sale 7.0 % entre los 800 que contestan por primera vez y 5.5 % entre los 800 que contestan por quinta vez.

De quienes ya van por la quinta, algunos se fueron en el camino. Con los datos de la primera entrevista se ve que los que siguieron tenían entonces 6.4 %, y no 7.0 %:
:::anota
$$5.5-7.0=\n{1}{(5.5-6.4)}+\n{2}{(6.4-7.0)}=-0.9-0.6$$
1 arriba | costumbre
2 abajo | se fueron más desempleados
:::
**De los 1.5 puntos, 0.9 se atribuyen a la costumbre.** Esta cuenta supone que el desempleo no cambió en esos meses. Si cambió, se comparan los nuevos de cada fecha.

**¿Cuál es el valor correcto?** No se sabe solo con esto. El de los nuevos no está libre de errores: pueden entender mal la pregunta la primera vez.

## Problemas
### Parte de la costumbre
Entre los nuevos, el 40 % sigue las noticias a diario. Entre quienes van por la sexta entrevista, el 50 %. En su primera entrevista, esos mismos tenían 43 %. No hubo cambios en el país. ¿Cuántos puntos se deben a la costumbre?
:::respuesta 7 puntos
Correcto.
:::
:::si 10
Es la diferencia completa. Una parte viene de que se quedaron los más interesados.
:::
:::si 3
Esa es la parte de la gente que se fue.
:::
:::pista
Compara a las mismas personas en su primera y en su sexta entrevista.
:::
:::solución
$$50-43=7$$
Los otros 3 puntos vienen de quién se quedó.
:::
### Panel que se renueva
Una encuesta mensual tiene cada mes la misma mezcla: una quinta parte en cada número de entrevista. ¿Estorba la costumbre para ver si el desempleo subió?
:::opciones
- Poco, si la mezcla y la costumbre son iguales cada mes :: Correcto. El mismo error está en los dos meses y al restar se cancela. El nivel sí queda corrido.
- Sí, ningún cambio se puede leer :: El cambio se lee mientras el error sea constante.
- No, y el nivel también queda bien :: El nivel trae el error completo.
:::
:::pista
¿Qué le pasa a un error que es igual en los dos meses?
:::
:::solución
La primera. Si un mes entran muchos más nuevos, la cifra salta sin que nada haya cambiado.
:::
### Preguntas que abren otras
Al decir que compró ropa, la persona recibe seis preguntas más por cada prenda. ¿Cómo se reduce el riesgo de que aprenda a decir que no?
:::opciones
- Hacer primero todas las preguntas de sí o no, y después los detalles :: Correcto. Cuando descubre que el "sí" alarga la entrevista, ya contestó.
- Quitar los detalles :: Se pierde lo que la encuesta quería medir.
- Avisarle que conteste la verdad :: No cambia el motivo por el que se cansa.
:::
:::pista
¿En qué momento descubre lo que cuesta decir que sí?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Todos empezaron a la vez.** Sin gente nueva no hay con quién comparar. Se suma una muestra de refresco.
- **Las dos partes no se separaron.** La diferencia entre veteranos y nuevos junta costumbre y pérdidas. Decir que todo es costumbre es un error.
- **Se cambió de modo.** Si la primera entrevista es en persona y las demás por teléfono, la diferencia también trae el [[separar-modo|cambio de modo]].
- **Son muchas preguntas.** Entre 300, unas 15 salen distintas por azar: ve [[muchas|comparaciones múltiples]].

## En R
```r
nuevos <- 7.0; quinta <- 5.5; quinta.al.inicio <- 6.4
c(total = quinta - nuevos, costumbre = quinta - quinta.al.inicio, perdida = quinta.al.inicio - nuevos)   # -1.5 -0.9 -0.6
c(problema = 50 - 43, azar = 0.05 * 310)     # 7.0 15.5
```

## Para el informe
:::anota
"Cada mes se compara a {1:quienes contestan por primera vez con los demás}. En desempleo, la diferencia es {2:−1.5 puntos}. {3:La mezcla se mantiene constante para que no afecte la tendencia}."
1 arriba | el control
2 abajo | se publica, aunque incomode
3 abajo | qué se hace con ese dato
:::

## Dónde leerlo
- <a href="https://www.nber.org/papers/w20396.pdf" target="_blank" rel="noreferrer">Krueger, Mas y Niu (2014)</a>, abierto y en inglés. El desempleo según el número de entrevista.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5181853" target="_blank" rel="noreferrer">Halpern-Manners, Warren y Torche</a>, abierto y en inglés. Las 310 preguntas de una encuesta de opinión.
- <a href="https://www.bls.gov/cex/research_papers/pdf/eckman-bach-panel-conditioning-in-the-CE.pdf" target="_blank" rel="noreferrer">Eckman y Bach</a>, abierto y en inglés. Las compras del hogar en cuatro entrevistas.
