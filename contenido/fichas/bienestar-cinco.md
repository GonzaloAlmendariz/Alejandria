---
en: WHO-5 Well-Being Index
simbolos: [WHO-5]
alias: [who-5, índice de bienestar de la OMS, bienestar emocional, salud mental en el trabajo, bienestar del personal, cinco preguntas de bienestar, WHO-5 well-being index]
preguntas: ["¿Cómo mido el bienestar emocional con pocas preguntas?", "¿Qué significa un WHO-5 de 48?"]
respuesta: "El WHO-5 son cinco preguntas en positivo sobre las últimas dos semanas. Sus puntos se suman y se multiplican por cuatro: 0 es el peor bienestar y 100, el mejor."
formula: |
  $$\text{WHO-5}=\n{1}{4}\cdot\n{2}{(p_1+p_2+p_3+p_4+p_5)}$$
  1 abajo | lleva de 0 a 25 hasta 0 a 100
  2 arriba | cada respuesta, de 0 a 5
  lee | cuatro por la suma de las cinco respuestas.
figura: bienestar-cinco
confunde:
  - [prevalencia-tamizaje, "**\"El 25 % sacó 50 o menos: el 25 % tiene depresión.\"** Es falso: es una señal para mirar mejor. La otra ficha usa un cuestionario de síntomas y muestra cuántos sanos salen positivos. Este pregunta por lo bueno y sirve también para comparar promedios."]
  - [bienestar, "La satisfacción con la vida pide un balance general. El WHO-5 pregunta por el ánimo de dos semanas, y cambia más rápido."]
---
## La idea
Una empresa quiere saber cómo está su gente. Un cuestionario de síntomas pregunta por tristeza, sueño y cosas peores, y no todos quieren contestarlo en el trabajo. **El WHO-5 pregunta al revés: cuánto tiempo se ha sentido bien, tranquila, con energía, descansada y con interés.**

Cada pregunta se contesta de 0, nunca, a 5, todo el tiempo. Toma un minuto.

**Se informa de dos maneras:**
- **El promedio.** Con esto se comparan áreas y años. Una guía canadiense dice que la población general ronda los 70.
- **El porcentaje con 50 o menos.** Es el punto desde el que se recomienda mirar si hay depresión.

**Un salto de cuatro.** Un punto más en una sola pregunta son cuatro en el resultado. Entre 48 y 52 no hay nada.

**Está muy probado.** Una revisión juntó 213 artículos y encontró versiones en más de 30 idiomas. Se usa la traducción oficial, sin cambiar palabras.

**Si alguien sale muy bajo, ¿quién lo llama?** Se decide antes de preguntar: [[aviso-riesgo|respuestas que piden ayuda]].

## Un ejemplo resuelto
Son datos inventados. Una persona contesta 3, 2, 3, 2 y 3:
:::anota
$$4\cdot(\n{1}{3+2+3+2+3})=4\cdot13=\n{2}{52}$$
1 abajo | más de la mitad del tiempo, o menos
2 arriba | apenas sobre 50
:::
**Con un solo punto menos habría sacado 48 y contaría entre los bajos.** Por eso el promedio dice más que el corte cuando el grupo es chico.

## Problemas
### Puntaje de una persona
Una persona contesta 4, 3, 2, 4 y 2. ¿Cuál es su WHO-5?
:::respuesta 60
Correcto.
:::
:::si 15
Falta multiplicar por 4.
:::
:::si 3
Ese es el promedio de sus respuestas.
:::
:::pista
La suma es 15.
:::
:::solución
$$4\cdot15=60$$
:::
### Porcentaje con 50 o menos
En 200 trabajadores, la suma de las cinco respuestas fue: de 0 a 6, 10 personas; de 7 a 12, 40; de 13 a 18, 90; de 19 a 25, 60. ¿Qué porcentaje tiene un WHO-5 de 50 o menos?
:::respuesta 25
Correcto. Una suma de 12 da 48, y una de 13 ya da 52.
:::
:::si 5
Contaste solo al primer grupo. Una suma de 12 da 48.
:::
:::si 70
Contaste hasta 18, que da 72.
:::
:::pista
¿Qué suma da 50 o menos al multiplicar por 4?
:::
:::solución
$$\frac{10+40}{200}=25\,\%$$
:::
### Área con promedio bajo
Un área de 8 personas saca 54 en promedio, y la empresa, 66. El gerente quiere el resultado de cada persona "para ayudarlas". ¿Qué se hace?
:::opciones
- No se entrega: se ofrece ayuda a toda el área y se busca la causa en el trabajo :: Correcto. Se prometió reserva, y con ocho personas hasta el promedio puede delatar.
- Se entregan los de 50 o menos, porque necesitan ayuda :: Quien contestó no aceptó eso. La próxima vez nadie dirá la verdad.
- Nada: 54 pasa de 50 :: El corte es para personas. Para un grupo se mira el promedio, y está 12 puntos por debajo del resto.
:::
:::pista
¿Qué se les prometió al contestar?
:::
:::solución
La primera. Muchas empresas fijan un mínimo de personas para mostrar un área.
:::

## Cuándo no vale
- **Como diagnóstico.** Un puntaje bajo pide una conversación con un profesional.
- **Encuesta en una semana rara.** El cierre del año, un duelo o unas vacaciones mueven las dos semanas.
- **Comparar países a la ligera.** Hay lugares donde se contesta más a los extremos.
- **Quitar una pregunta.** Con cuatro ya no se compara con nadie.

## En R
```r
who5 <- function(p) 4 * sum(p)
c(who5(c(3, 2, 3, 2, 3)), who5(c(4, 3, 2, 4, 2)))      # 52 60
100 * (10 + 40) / 200                                  # 25
```

## Para el informe
:::anota
"El bienestar promedio fue {1:62 de 100 (WHO-5)}. {2:El 25 % tuvo 50 puntos o menos}, {3:nivel en el que se recomienda una evaluación. No es un diagnóstico}."
1 arriba | con su escala y su nombre
2 abajo | el corte, a la vista
3 abajo | qué quiere decir
:::

## Dónde leerlo
- <a href="https://www.inspq.qc.ca/en/post-disaster-mental-health-impacts-surveillance-toolkit/standardized-measurement-instruments/information-sheets-standardized-measurement-instruments-recommended/well-being" target="_blank" rel="noreferrer">Instituto de Salud Pública de Quebec, ficha del WHO-5</a>, abierta. Cómo se calcula, el corte y los promedios.
- <a href="https://pubmed.ncbi.nlm.nih.gov/25831962/" target="_blank" rel="noreferrer">Topp y otros, revisión del WHO-5</a>, resumen abierto. Dónde se ha usado.
