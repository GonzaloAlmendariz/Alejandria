---
en: survey breakoff, breakoff rate by question
simbolos: []
alias: [abandono de la encuesta, encuesta incompleta, dejan la encuesta a la mitad, tasa de abandono por pregunta, breakoff, drop-off, partial interview]
preguntas: ["¿Por qué dejan la encuesta a la mitad?", "¿Qué hago con las encuestas incompletas?"]
respuesta: "Es cerrar el cuestionario antes de terminarlo. Se mide en cada página, entre quienes llegaron a ella, para encontrar qué los hace irse."
formula: |
  $$a=\frac{\n{1}{\text{se van ahí}}}{\n{2}{\text{llegaron ahí}}}$$
  1 arriba | cerraron en esa página
  2 abajo | no todos los que empezaron
  lee | el abandono de una página es los que se van en ella, entre los que llegaron a ella.
figura: abandono-cuestionario
confunde:
  - [duracion-cuestionario, "**\"Se van porque es larga.\"** Es falso muchas veces: se van en un cuadro difícil o en la pregunta por el ingreso. En la otra ficha se calcula cuánto dura. Aquí se busca en qué página se fueron."]
---
## La idea
Por internet nadie mira. Cerrar la ventana no cuesta nada, y la persona no lo avisa. **El sistema sí sabe cuál fue la última página que vio.**

**Se mira página por página.** Si 900 llegan a una página y 180 se van, ahí se perdió el 20 %. Dividir entre todos los que empezaron daría una cifra más baja y escondería el problema.

**Qué hace que menos gente se vaya.** Un repaso de 14 estudios con encuestas contestadas en celular encontró que ayudan:

- una pantalla hecha para el celular;
- un cuestionario más corto y de diseño simple;
- invitar por correo en vez de por mensaje de texto;
- haber hablado antes con la persona;
- más recordatorios;
- dejar que elija entre computadora y celular.

**Y cuatro cosas que no cambiaron nada claro:** pagar, decir cuánto dura, dejar saltar preguntas, y poner todo en una página larga o en varias cortas.

**Los que se van no son cualquiera.** Si la página difícil es la del negocio propio, se van los que tienen negocio. Por eso no alcanza con quedarse solo con las completas.

## Un ejemplo resuelto
Son datos inventados. Empezaron 1000 personas:

| Página | Llegaron | Se fueron | Abandono |
|:--|--:|--:|--:|
| 1. Bienvenida | 1000 | 80 | 8.0 % |
| 2. Datos | 920 | 20 | 2.2 % |
| 3. Cuadro de 12 filas | 900 | 180 | 20.0 % |
| 4. Opinión | 720 | 20 | 2.8 % |

:::anota
$$\frac{\n{1}{180}}{\n{2}{900}}=20\,\%\qquad\n{3}{\frac{700}{1000}}=70\,\%$$
1 arriba | se fueron en el cuadro
2 abajo | habían llegado a él
3 abajo | terminaron todo
:::
**El cuadro explica 180 de las 300 pérdidas.** Si se parte en preguntas sueltas y ahí se va solo el 3 %, llegan 873 a la página 4 y terminan cerca de 849.

**La bienvenida pierde 80, y es normal.** Muchos solo miran de qué se trata.

**Qué hacer con las incompletas.** Se fija antes una regla: por ejemplo, se usa la respuesta si llegó a las preguntas principales. Se cuenta aparte cuántas son completas, cuántas parciales y cuántas no se usan.

## Problemas
### Abandono de una página
Empezaron 2000 personas. A la página del ingreso llegaron 1500 y ahí se fueron 225. ¿Qué porcentaje abandona en esa página?
:::respuesta 15
Correcto.
:::
:::si 11.25
Dividiste entre los 2000 que empezaron. A 500 de ellos no les tocó decidir ahí.
:::
:::si 85
Eso es lo que sigue.
:::
:::pista
$225/1500$.
:::
:::solución
$$\frac{225}{1500}=15\,\%$$
:::
### Cuántos terminan
Una encuesta tiene tres páginas y en cada una se va el 10 % de los que llegan. De 1000 que empiezan, ¿cuántos terminan?
:::respuesta 729
Correcto.
:::
:::si 700
Restaste 30 % de una vez. La segunda página pierde el 10 % de los que quedan.
:::
:::si 271
Esos son los que se van.
:::
:::pista
$1000\cdot0.9^3$.
:::
:::solución
$$1000\cdot0.9\cdot0.9\cdot0.9=729$$
:::
### Página para corregir
La página 1 pierde 60 de 1000. La página 6 pierde 90 de 500. ¿Por dónde se empieza?
:::opciones
- Por la 6 :: Correcto. Ahí se va el 18 % de gente que ya había dedicado tiempo.
- Por la 1, porque la ven todos :: Pierde el 6 %, y muchos solo entraban a mirar.
- Por ninguna, se ofrece un premio mayor :: En los estudios revisados, el premio no cambió el abandono de forma clara.
:::
:::pista
Divide cada pérdida entre los que llegaron.
:::
:::solución
La primera. Después se mira a tres o cuatro personas llenar esa página para saber qué las detiene.
:::

## Cuándo no vale
- **Páginas que solo ven algunos.** Se divide entre los que debían verla, no entre todos.
- **Se fue y volvió.** Con enlace personal se unen las dos visitas. Sin él, la misma persona cuenta como abandono y como completa.
- **La última página.** A veces la persona contesta todo y cierra antes del botón final. Las respuestas están y se usan.
- **Encuestas con encuestador.** La persona también corta, pero mucho menos, y se registra como entrevista parcial.

## En R
```r
llegan <- c(1000, 920, 900, 720, 700)
round(100 * -diff(llegan) / head(llegan, -1), 1)               # 8.0 2.2 20.0 2.8
round(900 * 0.97 * 700 / 720)                                  # 849 con el cuadro corregido
```

## Para el informe
:::anota
"{1:De 1000 personas que empezaron, terminaron 700}. {2:El 60 % de las pérdidas ocurrió en un cuadro de 12 filas}. {3:Se incluyen 45 respuestas parciales que llegaron a las preguntas principales}."
1 arriba | cuántas terminaron
2 abajo | dónde se fueron
3 abajo | la regla para las incompletas
:::

## Dónde leerlo
- <a href="https://dx.doi.org/10.5334/bar.f" target="_blank" rel="noreferrer">Mavletova y Couper, abandono en encuestas contestadas en celular, 2015</a>, resumen abierto, en inglés. Qué lo baja y qué no.
- <a href="https://www.pewresearch.org/methods/2015/06/11/tips-for-creating-web-surveys-for-completion-on-a-mobile-device/" target="_blank" rel="noreferrer">Pew Research Center, consejos para encuestas en celular, 2015</a>, abierto, en inglés.
