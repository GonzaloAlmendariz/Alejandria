---
en: opt-in online panels, bogus respondents
simbolos: [f, p, q]
alias: [encuesta por internet, encuesta web, panel en línea, panel voluntario, opt-in, respuestas falsas, bots, respondientes falsos, encuesta por whatsapp, bogus respondents]
preguntas: ["¿Puedo confiar en un panel de internet?", "¿Cómo detecto respuestas falsas?", "¿Sirve mandar la encuesta por WhatsApp?"]
respuesta: "Depende de cómo entró la gente. Un panel sorteado se parece a una encuesta común. En uno voluntario hay sesgo y también respuestas falsas."
formula: |
  $$p_{\text{visto}}=(1-\n{1}{f})\,\n{2}{p}+f\,\n{3}{q}$$
  1 abajo | qué parte de las respuestas es falsa
  2 arriba | lo que contesta la gente de verdad
  3 abajo | lo que marcan las falsas
  lee | la parte de respuestas verdaderas por lo que ellas dicen, más la parte falsa por lo que esas marcan.
figura: encuesta-internet
confunde:
  - [mal-elegidos, "**\"Son 10 000 respuestas: unas cuantas falsas no cambian nada.\"** Es falso cuando se pregunta por algo poco común. La otra ficha trata de personas reales que no representan a las demás. Aquí parte de las respuestas no son de nadie que haya leído la pregunta."]
---
## La idea
"Por internet" dice cómo se contesta y no cómo se eligió a la gente. Eso último es lo que decide:

| Cómo entran | Qué es | Qué se puede decir |
|:--|:--|:--|
| Sorteo de direcciones o números, y contestan en línea | Encuesta probabilística | Lo mismo que con cualquier sorteo |
| Lista completa de clientes o alumnos | Censo o muestra de esa lista | Vale para esa lista, con su no respuesta |
| Panel voluntario con premios | Muestra no probabilística | Sirve con modelos y cuidado |
| Enlace en redes o grupos | Quien lo vio y quiso | Ideas, y no porcentajes |

**Respuestas falsas.** En los paneles con premio hay quien contesta sin leer para cobrar. Suelen marcar **"sí" a todo**, porque así pasan los filtros. Un estudio encontró entre 4 y 7 % en paneles voluntarios y cerca de 1 % en paneles reclutados por sorteo de direcciones.

**Lo raro se infla más.** En Estados Unidos, un panel voluntario halló que el 20 % de los jóvenes estaba de acuerdo con que el Holocausto es un mito. En un panel sorteado, un mes después, fue el 3 %.

## Un ejemplo resuelto
Son datos inventados. El 5 % de las respuestas es falso y marca "sí" el 90 % de las veces.
:::anota
$$\n{1}{0.95\cdot3}+\n{2}{0.05\cdot90}=2.85+4.5=\n{3}{7.35\,\%}$$
1 abajo | lo real es 3 %
2 arriba | lo que agregan las falsas
3 abajo | más del doble
:::
Con algo que hace la mitad de la gente, el mismo 5 % casi no se nota: $0.95\cdot50+4.5=52$ %.

**Qué se revisa antes de analizar:**

- Una pregunta con respuesta imposible o rarísima. Quien dice "sí" se mira con cuidado.
- Una pregunta abierta. Las respuestas pegadas o sin sentido se ven rápido.
- El mismo aparato, dirección o texto repetido.
- Duraciones imposibles. Por sí sola no alcanza: en ese estudio, el 87 % de los falsos pasó el control de velocidad.

## Problemas
### Uso de un servicio raro
El 10 % de la gente usa un servicio. En un panel, el 10 % de las respuestas es falso y de esas, el 80 % dice que lo usa. ¿Qué porcentaje se ve en la base?
:::respuesta 17 %
Correcto. Siete puntos de más.
:::
:::si 18
Sumaste las falsas sin quitar su parte a las verdaderas. Las verdaderas son el 90 %.
:::
:::si 10
Eso sería sin respuestas falsas.
:::
:::pista
¿Qué parte de la base es de gente de verdad?
:::
:::solución
$$0.90\cdot10+0.10\cdot80=9+8=17$$
:::
### Encuesta a clientes
Una empresa quiere conocer la satisfacción de sus 8000 clientes. Tiene el correo de todos. ¿Qué conviene?
:::opciones
- Sortear 1000 y dedicar el esfuerzo a que contesten, con recordatorios y llamadas :: Correcto. Con menos gente se puede insistir, y se sabe quién no contestó.
- Mandar el correo a los 8000 y analizar los 600 que contesten :: Son más de los necesarios, y nadie sabe en qué se diferencian de los otros 7400.
- Poner el enlace en la página de la empresa :: Contestará quien la visite y tenga algo que decir. No se sabe ni si son clientes.
:::
:::pista
¿En cuál puedes insistir a quien no contesta?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La fórmula supone que conoces $f$ y $q$.** En la práctica se estiman con preguntas de control, y quedan falsos que pasan todas.
- **Limpiar demasiado también daña.** Un filtro puede sacar a personas reales que leen lento o tienen menos escuela. Se informa cuántos casos se quitaron y con qué regla.
- **Ponderar por edad y sexo no quita las falsas.** Quien inventa respuestas también inventa su edad.
- **Un panel voluntario sí ayuda** para probar un cuestionario, comparar versiones de un mensaje sorteadas entre los participantes o [[combinar|completar una muestra sorteada]].

## En R
```r
visto <- function(f, p, q) (1 - f) * p + f * q
visto(.05, c(3, 50), 90)          # 7.35 52.00
visto(.10, 10, 80)                # 17
```

## Para el informe
:::anota
"Encuesta por internet a {1:un panel voluntario, sin sorteo}. Se retiraron {2:84 casos de 1200 por contestar mal una pregunta de control o repetir texto}. No se informa margen de error."
1 arriba | cómo entró la gente
2 abajo | cuántos y con qué regla
:::

## Dónde leerlo
- <a href="https://www.pewresearch.org/short-reads/2024/03/05/online-opt-in-polls-can-produce-misleading-results-especially-for-young-people-and-hispanic-adults/" target="_blank" rel="noreferrer">Pew Research Center (2024)</a>, abierto y en inglés. El caso de los jóvenes y el panel voluntario.
- <a href="https://www.pewresearch.org/methods/2020/02/18/assessing-the-risks-to-online-polls-from-bogus-respondents/" target="_blank" rel="noreferrer">Pew Research Center (2020)</a>, abierto. Cuántas respuestas falsas hay en cada tipo de panel y qué controles no las ven.
