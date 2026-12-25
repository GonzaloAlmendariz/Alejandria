---
en: life history calendar, event history calendar
simbolos: []
alias: [calendario de vida, historia de vida, calendario de eventos, línea de tiempo personal, event history calendar, life history calendar, trayectoria laboral, fechas del pasado]
preguntas: ["¿Cómo pregunto por cosas que pasaron hace años?", "¿Cómo ayudo a recordar fechas?"]
respuesta: "Es una hoja con los años arriba y los temas al lado. La persona ubica primero lo que recuerda bien y desde ahí ordena lo demás."
formula: |
  $$\text{aciertos}=\n{1}{s}\cdot\n{2}{p_s}+(1-s)\cdot\n{3}{p_d}$$
  1 arriba | parte de fechas dichas con seguridad
  2 abajo | aciertos entre las seguras
  3 arriba | aciertos entre las dudosas
  lee | los aciertos son los de las fechas seguras y los de las dudosas, cada una con su parte.
figura: calendario-vida
confunde:
  - [recuerdo, "**\"Si alguien no recuerda la fecha, no hay nada que hacer.\"** Es falso: se recuerda por relación con otra cosa. En la otra ficha se acorta el tiempo por el que se pregunta. Aquí hace falta mirar años y se ayuda a la memoria."]
---
## La idea
"¿En qué mes de 2021 dejó de trabajar?" casi nadie lo sabe. "¿Fue antes o después de que naciera su hija?" sí.

**El calendario es una tabla:**

| | 2021 | 2022 | 2023 |
|:--|:--|:--|:--|
| Hijos | | nace Luz, marzo | |
| Dónde vivía | Piura | Piura | Lima, desde julio |
| Trabajo | tienda | tienda hasta febrero, después nada | taller, desde setiembre |

1. Se empieza por lo que tiene fecha segura: nacimientos, mudanzas, una elección, un temblor.
2. Se llena tema por tema, y la persona ve toda la hoja.
3. Se revisa lo que no cuadra: "Aquí dice que trabajaba en Lima y que vivía en Piura".

**¿Funciona?** En un experimento, unas 600 personas fueron sorteadas entre calendario y preguntas en lista. Se comparó con lo que habían dicho un año antes. Con el calendario salieron mejor las mudanzas, los ingresos y las semanas sin trabajo. También se contaron empleos de más. Una revisión de estudios llama a los resultados "mixtos pero prometedores".

**Se le pide a la persona que marque lo que duda.** En un estudio suizo donde se pudieron comprobar fechas, acertaron en el **86.9 %** de las que dijeron con seguridad y en el **39.7 %** de las dudosas.

## Un ejemplo resuelto
Son datos inventados. De 200 fechas, 150 se dijeron con seguridad. Se comprobaron con documentos: 90 % bien entre las seguras y 40 % entre las dudosas.
:::anota
$$\n{1}{0.75}\cdot0.90+\n{2}{0.25}\cdot0.40=77.5\,\%$$
1 arriba | 150 de 200
2 abajo | las otras 50
:::
**Pedir más seguridad no arregla una fecha dudosa.** Lo que sirve es anotarla: el análisis se repite sin ellas y se mira si cambia.

## Problemas
### Fechas correctas
De 120 fechas, 80 se dijeron con seguridad y 40 con duda. Están bien el 85 % de las primeras y el 45 % de las segundas. ¿Qué porcentaje del total está bien?
:::respuesta 71.7 % 0.1
Correcto.
:::
:::si 65
Promediaste 85 y 45 como si hubiera las mismas fechas de cada tipo.
:::
:::si 56.7
Contaste solo las correctas entre las seguras.
:::
:::pista
Son $68+18$ fechas correctas.
:::
:::solución
$$\frac{80\cdot0.85+40\cdot0.45}{120}=\frac{86}{120}$$
:::
### Meses de trabajo
En su calendario, Raúl trabajó de marzo a agosto y de octubre a diciembre, con esos meses incluidos. ¿Cuántos meses trabajó en el año?
:::respuesta 9
Correcto.
:::
:::si 7
Restaste los números de los meses. De marzo a agosto hay 6 meses, contando los dos.
:::
:::si 10
Incluiste setiembre, y ese mes no trabajó.
:::
:::pista
Cuenta con los dedos: marzo, abril, mayo...
:::
:::solución
$6+3=9$.
:::
### Dos datos que chocan
La hoja dice que Rosa estudiaba en Cusco en 2019 y que ese año trabajaba en una tienda de Tacna. ¿Qué hace el encuestador?
:::opciones
- Se lo muestra y pregunta cómo fue :: Correcto. Puede haber una fecha corrida o algo que no se contó, como que estudiaba a distancia. La persona lo resuelve, y el encuestador no adivina.
- Corrige el trabajo, que se recuerda menos :: Inventa un dato.
- Lo deja, para no incomodar :: Pierde la ventaja del calendario, que es ver los choques a tiempo.
:::
:::pista
¿Quién sabe qué pasó?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Hay poco tiempo.** Varios estudios encontraron entrevistas más largas, y hay que digitar la hoja.
- **Se manda por correo para llenarlo solos.** En dos estudios contestó mucha menos gente.
- **Todo queda demasiado ordenado.** La persona puede acomodar su vida para que cuadre. No se la empuja a una fecha.
- **Se pregunta por el mes pasado.** Para eso basta con una pregunta común.

## En R
```r
.75 * .90 + .25 * .40                                # 0.775
c(100 * (80 * .85 + 40 * .45) / 120, (8 - 3 + 1) + (12 - 10 + 1))     # 71.66667 9.00000
```

## Para el informe
:::anota
"Las fechas se tomaron {1:con un calendario que partía de nacimientos y mudanzas}. {2:Uno de cada cuatro datos quedó marcado como dudoso}. {3:Sin ellos, los resultados son los mismos}."
1 arriba | cómo se ayudó a recordar
2 abajo | cuánto se duda
3 abajo | la prueba que da tranquilidad
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2798968" target="_blank" rel="noreferrer">Glasner y van der Vaart (2007)</a>, abierto y en inglés. La revisión: cómo es la hoja, qué mejora y cuánto cuesta.
- <a href="https://api.isr.umich.edu/?p=186851" target="_blank" rel="noreferrer">El experimento de 1998, Universidad de Michigan</a>, resumen abierto y en inglés.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9612623/" target="_blank" rel="noreferrer">Chevallereau y Berchtold (2022)</a>, abierto y en inglés. Las fechas seguras y las dudosas.
