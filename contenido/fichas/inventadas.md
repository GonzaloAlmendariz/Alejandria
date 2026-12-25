---
en: interviewer falsification, curbstoning
simbolos: []
alias: [entrevistas inventadas, falsificación, encuestas falsas, encuestador que inventa, fraude, curbstoning, duplicados, casi duplicados, percentmatch, falsa alarma]
preguntas: ["¿Cómo sé si una entrevista es inventada?", "¿Qué hago si sospecho de un encuestador?", "¿Sirve buscar cuestionarios casi iguales?"]
respuesta: "Son entrevistas que no ocurrieron o se completaron sin preguntar. Las señales de la base dicen dónde mirar, y la prueba se busca volviendo a la casa."
formula: |
  $$P(\text{inventó}\mid\text{señal})=\frac{\n{1}{\pi\,s}}{\pi\,s+\n{2}{(1-\pi)\,f}}$$
  1 arriba | inventan y la señal los marca
  2 abajo | trabajan bien y la señal los marca igual
  lee | de todos los marcados, qué parte inventó de verdad.
figura: inventadas
confunde:
  - [condicional, "**\"La señal acierta el 90 % de las veces, así que quien sale marcado inventó.\"** Es falso. Si casi todos trabajan bien, unas pocas falsas alarmas superan a los casos reales. Es el mismo error que leer al revés una probabilidad condicional."]
---
## La idea
Ocurre poco y hace mucho daño. En estudios del censo de Estados Unidos se encontró entre 0.4 y 6.5 % de entrevistas falsas, según la encuesta. Casi siempre se concentran en pocas personas, y cada una puede haber hecho cientos.

**Por qué ocurre.** Una presión, como una cuota imposible o un pago por entrevista. Una oportunidad, porque nadie revisa. Y una excusa: "igual iban a contestar eso". Las dos primeras dependen de quien organiza el campo.

| Señal en la base | Explicación inocente |
|:--|:--|
| Entrevistas muy cortas o seguidas, sin tiempo de caminar | Un hogar de una persona, un edificio |
| Muchos "No" en preguntas que abren otras | Un barrio donde de verdad no se usa |
| Pocas respuestas extremas, todo parejo | Gente de opiniones moderadas |
| Dos cuestionarios casi iguales | Pocas preguntas con pocas opciones |
| Coordenadas en un mismo punto | El aparato no actualizó la posición |

**Cada señal tiene una explicación inocente.** Por eso se combinan varias y se comparan encuestadores de la misma zona. En una encuesta alemana con tres casos confirmados entre 98 encuestadores, sumar 32 indicadores marcó a los tres y a otros dos que no habían inventado.

**Las parejas casi iguales engañan.** Un método propuso sospechar si dos cuestionarios coinciden en más de 85 %. El Pew Research Center mostró que con 20 preguntas de respuestas parecidas eso ocurre casi siempre sin que nadie invente, y que depende del número de preguntas, de opciones y de personas.

## Un ejemplo resuelto
Trabajan 100 encuestadores y 3 inventan. Tu regla marca al 90 % de los que inventan y, por error, al 5 % de los demás.
:::anota
$$\frac{0.03\cdot0.90}{0.03\cdot0.90+\n{1}{0.97\cdot0.05}}=\frac{\n{2}{0.027}}{0.0755}=\n{3}{36\,\%}$$
1 arriba | casi cinco personas que trabajan bien
2 abajo | casi tres que inventan
3 arriba | dos de cada tres marcados son inocentes
:::

La regla es útil: bajó la búsqueda de 100 personas a unas 8. **No alcanza para acusar a nadie.** El paso siguiente es volver a las casas de esas 8, con otra persona, y escuchar audios si hay permiso.

## Problemas
### Marcados que inventaron
De 200 encuestadores inventa el 5 %. La regla marca al 80 % de ellos y al 10 % de los demás. ¿Qué porcentaje de los marcados inventó de verdad?
:::respuesta 29.6 %
Correcto.
:::
:::si 80
Esa es la parte de los que inventan que sale marcada. La pregunta va al revés.
:::
:::si 88.9
Comparaste 80 con 10 como si hubiera tantos que inventan como que no.
:::
:::pista
Cuenta personas: 10 inventan y 190 no.
:::
:::solución
:::anota
$$\frac{\n{1}{8}}{8+\n{2}{19}}=0.296$$
1 arriba | 80 % de 10
2 abajo | 10 % de 190
:::
:::
### Primer paso
La base muestra que un encuestador hizo 9 entrevistas en una mañana, de 11 minutos cada una. Lo previsto eran 35. ¿Qué haces primero?
:::opciones
- Mandar a otra persona a varias de esas casas y suspender sus salidas mientras se aclara :: Correcto. Se protege la base sin dar por probado lo que todavía no lo está.
- Borrar las nueve de la base :: Si ocurrieron, se pierden datos válidos. Se separan y se decide con la revisita.
- Preguntarle a él si las inventó :: Sirve después, con datos en la mano. Ahora solo le avisa.
:::
:::pista
¿Qué dato confirmaría o descartaría la sospecha?
:::
:::solución
La primera. Si se confirma, se revisan **todas** sus entrevistas del estudio y no solo las de ese día.
:::

## Cuándo no vale
- **La cuenta necesita saber cuántos inventan,** y eso no se sabe. Se prueba con varios valores, por ejemplo 1, 3 y 10 %.
- **Inventar a medias** es más difícil de ver: se hace la primera parte y se completa el resto. La duración por módulo lo muestra mejor que la total.
- **Avisar que se revisa** previene más de lo que cualquier regla detecta.
- **Las grabaciones** necesitan el permiso de quien contesta.
- **Dos filas iguales pueden ser solo una carga repetida.** Se descarta primero: [[duplicados]].

## Para el informe
:::anota
"Se revisaron {1:duración, coordenadas y coincidencias por encuestador}, y se volvió a los hogares con señales. Se retiraron {2:38 entrevistas de una persona y se repitieron en las mismas viviendas}."
1 arriba | qué se miró en todos
2 abajo | se dice cuántas y qué se hizo
:::

## Dónde leerlo
- @lohr(16.3) incluye el error que viene del encuestador.
- <a href="https://aapor.org/wp-content/uploads/2022/11/AAPOR_Data_Falsification_Task_Force_Report-updated.pdf" target="_blank" rel="noreferrer">AAPOR y ASA, Falsification in Surveys (2020)</a>, abierto y en inglés: causas, prevención y detección.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8944307/" target="_blank" rel="noreferrer">Schwanhäuser, Sakshaug y Kosyakova (2022)</a>, la encuesta alemana, y <a href="https://www.pewresearch.org/methods/2016/02/23/evaluating-a-new-proposal-for-detecting-data-falsification-in-surveys-2" target="_blank" rel="noreferrer">Pew Research Center (2016)</a>, sobre las parejas casi iguales.
