---
en: a fine is a price, crowding out
simbolos: ["d", "a", "D", "A"]
alias: [una multa es un precio, multa por tardanza, efecto de una sanción, desplazar la motivación, incentivo que sale al revés, penalidad]
preguntas: ["¿Una multa puede empeorar una conducta?", "¿Por qué pusieron multa y llegaron más tarde?"]
respuesta: "Una multa pequeña puede leerse como un precio: se paga y ya no hay culpa. En unas guarderías de Israel, al poner una, los padres que llegaban tarde se duplicaron."
formula: |
  $$\text{efecto}=(\n{1}{d}-\n{2}{a})-(\n{3}{D-A})$$
  1 arriba | tardanzas después, con multa
  2 abajo | tardanzas antes, con multa
  3 arriba | cambio donde no hubo multa
  lee | el efecto es el cambio en los lugares con multa, menos el cambio en los lugares sin ella.
figura: multa-precio
confunde:
  - [trampas-meta, "**\"Si la multa no funciona, hay que quitarla y todo vuelve a ser como antes.\"** Es falso en el caso más citado. Se quitó la multa y las tardanzas no bajaron."]
---
## La idea
En diez guarderías de Haifa los padres llegaban tarde a recoger a sus hijos y las maestras tenían que quedarse. En seis se puso **una multa pequeña** por retraso de diez minutos o más.

| Padres que llegan tarde por semana | Antes | Con multa | Al quitarla |
|---|--:|--:|--:|
| Guarderías con multa | 8.0 | 16.4 | 18.7 |
| Sin multa | 10.0 | | 8.3 |

**Se duplicaron.** Hay dos explicaciones y el estudio no puede separarlas:

- **Antes era una falta y ahora es un servicio.** Pagué, así que tengo derecho.
- **Antes no se sabía qué pasaría.** Quizá me retiran al niño. La multa mostró que lo peor eran unas monedas.

**Para un encargo:** antes de proponer una sanción se pregunta qué frena hoy a la gente. Si es la vergüenza o el respeto, ponerle precio puede quitar ese freno. *Son diez guarderías. Es una advertencia, no una ley: muchas multas sí funcionan,* como la de [[politica-radar|velocidad]].

## Un ejemplo resuelto
Se compara el final, cuando la multa ya se había quitado, con el inicio:
:::anota
$$(\n{1}{18.7}-\n{2}{8.0})-(\n{3}{8.3-10.0})=12.4$$
1 arriba | con multa, al final
2 abajo | con multa, al inicio
3 abajo | bajó solo en las otras
:::
**12.4 padres más por semana,** y ya no había multa que explicara nada. Lo que se perdió fue la costumbre de llegar a la hora.

## Problemas
### Multa por libros
Una biblioteca pone una multa por devolver tarde. Los atrasos pasan de 30 a 42 al mes. En otra sin multa pasan de 28 a 31. ¿De cuánto es el efecto?
:::respuesta 9
Correcto.
:::
:::si 12
Falta quitar lo que subió también sin multa.
:::
:::si 11
Comparaste solo el final.
:::
:::pista
¿Cuánto cambió cada una?
:::
:::solución
$(42-30)-(31-28)=9$.
:::
### Costo de quedarse
Con la multa hay 16 tardanzas por semana de 10 soles cada una. Quedarse le cuesta a la guardería 240 soles semanales. ¿Cuántos soles tendría que ser la multa para cubrirlo, si las tardanzas no cambian?
:::respuesta 15
Correcto.
:::
:::si 80
Es lo que falta cubrir en total.
:::
:::pista
¿Entre cuántas tardanzas se reparte?
:::
:::solución
$240/16=15$ soles.
:::
### Multa a las faltas de los docentes
Faltan poco y casi siempre avisan. Se propone descontar por cada falta. ¿Qué se advierte?
:::opciones
- Que faltar podría volverse una opción que se paga :: Correcto. Hoy los frena la responsabilidad con su clase.
- Que siempre baja las faltas :: No siempre. Depende de qué los frena hoy.
- Que nunca sirve sancionar :: Con faltas altas y sin aviso sí puede servir.
:::
:::pista
¿Qué hace que hoy falten poco?
:::
:::solución
La primera. Se prueba en pocas escuelas y se decide antes cuándo parar.
:::

## Cuándo no vale
- **Multas grandes.** El caso es de una multa pequeña. Una alta sí disuade.
- **Si nadie sabía que molestaba.** A veces basta con decirlo.
- **Fuera de una relación de confianza.** Entre una empresa y un organismo que la fiscaliza no hay culpa que perder.

## Para el informe
:::anota
"Con la multa, los atrasos subieron de 8 a 16 por semana, {1:mientras en los locales sin multa no subieron}. {2:Se recomienda avisar por mensaje antes de volver a sancionar}."
1 arriba | la comparación
2 abajo | qué hacer, una sola cosa
:::

## Dónde leerlo
- Gneezy y Rustichini, <a href="https://Rady.ucsd.edu/_files/faculty-research/uri-gneezy/fine.pdf" target="_blank" rel="noreferrer">A fine is a price</a>, 2000, en inglés. Los promedios de la tabla se calcularon aquí con sus datos semanales. Falta el de las guarderías sin multa en las semanas del medio.
