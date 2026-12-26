---
en: unique survey link, duplicate submissions
simbolos: []
alias: [enlace personal, enlace abierto, respuestas repetidas, misma persona dos veces, token de encuesta, unique link, duplicate responses, ballot stuffing]
preguntas: ["¿Cómo evito que alguien conteste varias veces?", "¿Conviene un enlace abierto o uno por persona?"]
respuesta: "Es un enlace que solo sirve a una persona y una vez. Con uno abierto nadie sabe cuántos lo vieron, y quien quiere contesta varias veces."
formula: |
  $$p=\frac{\n{1}{A+kB}}{\n{2}{N_1+kN_k}}$$
  1 arriba | "sí" de únicos, y de repetidos contados $k$ veces
  2 abajo | respuestas de unos y otros
  lee | lo que se ve son los sí de quienes contestaron una vez más los de quienes repitieron, entre todas las respuestas.
figura: enlace-unico
confunde:
  - [duplicados, "**\"Dos respuestas desde la misma conexión son de la misma persona.\"** Es falso: puede ser una familia o una cabina. En la otra ficha se limpia una base ya hecha. Aquí se evita que la repetición ocurra."]
---
## La idea
Hay dos maneras de repartir una encuesta en línea:

| | Enlace abierto | Enlace personal |
|:--|:--|:--|
| Quién entra | Cualquiera a quien le llegue | Solo quien fue invitado |
| Cuántas veces | Las que quiera | Una |
| Tasa de respuesta | No se puede calcular | Contestaron entre invitados |
| Se puede recordar | A nadie en particular | Solo a quien falta |
| Seguir otro día | Depende del aparato | Sí |

**Con dinero de por medio, el enlace abierto atrae a quien no corresponde.** Un proyecto de Estados Unidos buscaba madres y padres y pagaba por contestar. Llegaron 6536 respuestas. Después de las primeras revisiones quedó el 29.3 %. Las señales más comunes fueron dos: grupos de respuestas que empezaban y terminaban al mismo tiempo, y direcciones de internet repetidas. El estudio terminó antes de lo previsto.

**Un enlace personal tiene un costo para quien contesta:** sabe que se puede saber quién es. Si la encuesta promete ser anónima, el código que controla la entrada se guarda aparte de las respuestas, y se explica así en la invitación.

**Si solo se puede usar uno abierto,** se reparte en grupos cerrados, se deja fuera de buscadores, se pide un dato para entregar el premio y el premio se da después de revisar.

## Un ejemplo resuelto
Son datos inventados. Una empresa pregunta por un cambio de horario con enlace abierto. Llegan 900 respuestas de 700 personas: 600 contestaron una vez y 100, tres veces.

| | Personas | Respuestas | A favor |
|:--|--:|--:|--:|
| Una vez | 600 | 600 | 40 % |
| Tres veces | 100 | 300 | 80 % |

:::anota
$$\frac{\n{1}{240+240}}{900}=53.3\,\%\qquad\frac{\n{2}{240+80}}{700}=45.7\,\%$$
1 arriba | respuestas a favor
2 abajo | personas a favor
:::
**El cambio pasa de perder a ganar porque cien personas insistieron.** Quien repite suele ser quien más interés tiene.

## Problemas
### Personas a favor
De 500 personas, 400 contestaron una vez y 30 % está a favor. Las otras 100 contestaron dos veces y 90 % está a favor. ¿Qué porcentaje de las respuestas está a favor?
:::respuesta 50
Correcto. Entre personas es 42 %.
:::
:::si 42
Ese es el porcentaje de personas, con cada una contada una vez.
:::
:::si 60
Promediaste 30 y 90 sin contar cuántas respuestas hay en cada grupo.
:::
:::pista
$(120+180)/600$.
:::
:::solución
$$\frac{120+180}{600}=50\,\%$$
:::
### Pagos de más
Se ofrecen 15 soles por respuesta. Llegan 800 respuestas de 620 personas y se paga sin revisar. ¿Cuántos soles se pagan de más?
:::respuesta 2700
Correcto.
:::
:::si 12000
Eso es todo lo pagado.
:::
:::si 9300
Eso es lo que correspondía pagar.
:::
:::pista
Sobran $800-620$ respuestas.
:::
:::solución
$$180\cdot15=2700$$
:::
### Tasa de respuesta
Un municipio publicó una encuesta en su página y obtuvo 3000 respuestas. Piden la tasa de respuesta. ¿Qué se informa?
:::opciones
- Que no se puede calcular, y cuántas respuestas hubo :: Correcto. No se sabe cuántas personas vieron el enlace.
- 3000 entre los habitantes del distrito :: No todos lo vieron, y pudo contestar gente de otros distritos.
- 3000 entre las visitas a la página :: Una persona visita varias veces, y el enlace pudo pasar por mensajes.
:::
:::pista
¿Entre qué se dividiría?
:::
:::solución
La primera. Con enlace abierto se informa cuántas respuestas hubo y cómo se difundió.
:::

## Cuándo no vale
- **No hay lista.** Sin correos ni números no hay a quién mandarle un enlace personal. Se puede dar un código impreso en la puerta o en la boleta.
- **El mismo celular para toda la casa.** Bloquear por aparato deja fuera a la segunda persona.
- **Quitar repetidas no arregla quién entró.** Setecientas personas distintas que quisieron opinar siguen siendo voluntarias.

## En R
```r
veces <- c(1, 3); personas <- c(600, 100); favor <- c(0.4, 0.8)
100 * sum(favor * personas * veces) / sum(personas * veces)    # 53.3
100 * sum(favor * personas) / sum(personas)                    # 45.7
r <- c("a1", "b2", "a1", "c3"); r[!duplicated(r)]              # la primera de cada código
```

## Para el informe
:::anota
"{1:Cada trabajador recibió un enlace de un solo uso}. {2:Contestaron 512 de 690 invitados (74 %)}. {3:El código de entrada se guardó aparte de las respuestas}."
1 arriba | cómo se entró
2 abajo | la tasa se puede dar
3 abajo | lo que se hizo para cuidar la identidad
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11529704" target="_blank" rel="noreferrer">Nur y otros, fraude en una encuesta en línea, 2023</a>, abierto, en inglés. Trece señales, cuántas respuestas cayeron en cada una y qué harían distinto.
- <a href="https://uwaterloo.ca/statistical-consulting-survey-research-unit/sites/default/files/uploads/documents/preventing-bots-and-fraudulent-data-in-web-surveys_a-practical-guide-for-researchers.pdf" target="_blank" rel="noreferrer">Universidad de Waterloo, guía contra respuestas fraudulentas</a>, abierta, en inglés.
