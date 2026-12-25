---
en: gender of interviewer effect
simbolos: []
alias: [sexo del encuestador, género del encuestador, encuestadoras mujeres, quién pregunta, gender of interviewer, características del encuestador]
preguntas: ["¿Importa si pregunta un hombre o una mujer?", "¿Por qué cambió el resultado si cambió el equipo?"]
respuesta: "Algunas respuestas cambian según quién pregunta. Si entre una encuesta y otra cambia la mezcla del equipo, el resultado se mueve aunque la gente siga igual."
formula: |
  $$\text{cambio}=\n{1}{(h_2-h_1)}\cdot\n{2}{d}$$
  1 arriba | cuánto cambió la parte que hacen mujeres
  2 abajo | diferencia entre lo que recogen ellas y ellos
  lee | el cambio que produce el equipo es lo que varió su mezcla, por lo que difieren las respuestas.
figura: sexo-encuestador
confunde:
  - [complacencia, "**\"Siempre conviene que las mujeres entrevisten a mujeres.\"** Es falso como regla: ayuda en algunos temas y en otros no cambia nada. En la otra ficha la gente contesta lo que cree que se espera. Aquí se ve cómo influye quién está delante."]
---
## La idea
A una mujer se le pregunta por sus embarazos. ¿Contesta igual a un hombre que a otra mujer? Se comparó en cuatro países de África, dentro de las mismas zonas, con 22 835 hogares.

**Con encuestadoras se declararon más embarazos.** Los momios de informar un hijo nacido vivo fueron 1.5 veces los que recogían los hombres. También se declaró más uso de anticonceptivos. En otras preguntas no hubo diferencia, y entre países cambió mucho.

**¿Quién acierta?** Con hechos que la gente tiende a callar, suele creerse más a quien recoge más. Es un supuesto y conviene decirlo.

**Dos maneras de manejarlo:**

- **Escoger.** En violencia, sexualidad o parto se usan encuestadoras, por respeto y por norma de muchas encuestas. Una guía internacional recomienda emparejar solo cuando el tema toca ese rasgo o la costumbre lo pide.
- **Repartir igual.** Si no se escoge, la mezcla se mantiene de una zona a otra y de un año a otro. Así la diferencia no se confunde con un cambio real.

La misma cuenta sirve para otros rasgos del equipo, como la edad o la lengua.

## Un ejemplo resuelto
Son datos inventados. Con encuestadoras, 30 % declara haber sufrido acoso. Con encuestadores, 18 %. En 2024 ellas hicieron el 40 % de las entrevistas, y en 2026, el 70 %.
:::anota
$$(\n{1}{0.70-0.40})\cdot\n{2}{12}=3.6$$
1 arriba | cambió el equipo
2 abajo | puntos entre unas y otros
:::
**El acoso "subió" 3.6 puntos sin que cambie nada en la calle.** De 22.8 % a 26.4 %. Si se informa la subida sin mirar el equipo, se cuenta algo que no ocurrió.

## Problemas
### Cambio por el equipo
Las encuestadoras recogen 25 % de respuestas afirmativas y los encuestadores, 15 %. Su parte del trabajo pasa de 50 % a 80 %. ¿Cuántos puntos sube el resultado por esa razón?
:::respuesta 3
Correcto.
:::
:::si 10
Es la diferencia entre unas y otros. Falta multiplicar por lo que cambió la mezcla.
:::
:::si 8
Usaste 0.80. Lo que cuenta es el cambio, 0.30.
:::
:::pista
$0.30\cdot10$.
:::
:::solución
$$(0.80-0.50)\cdot(25-15)=3$$
:::
### Resultado con la misma mezcla
En 2026 las encuestadoras recogieron 32 % y los encuestadores, 20 %. Para comparar con el año anterior se usa la mezcla de entonces: mitad y mitad. ¿Qué porcentaje se compara?
:::respuesta 26
Correcto. Los dos años quedan con el mismo equipo, en la cuenta.
:::
:::si 32
Es solo lo que recogieron ellas.
:::
:::si 12
Es la diferencia.
:::
:::pista
El promedio con partes iguales.
:::
:::solución
$$0.50\cdot32+0.50\cdot20=26$$
:::
### Reparto por zona
Por seguridad, a los barrios peligrosos van solo hombres. Ahí se declara menos acoso que en los demás. ¿Qué se concluye?
:::opciones
- No se puede separar el barrio de quién preguntó :: Correcto. Lo seguro para el equipo se respeta, y se busca otra salida: ir en pareja, o que la persona conteste sola en la tableta.
- Hay menos acoso en los barrios peligrosos :: Puede ser que se calle más frente a un hombre.
- Hay que mandar mujeres solas para comparar :: La comparación no vale el riesgo.
:::
:::pista
¿Qué dos cosas cambian a la vez?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Las encuestadoras fueron a otras zonas.** Entonces $d$ mezcla el lugar con quién pregunta. Se compara dentro de la misma zona, y mejor con [[reparto-encuestadores|sorteo]].
- **La pregunta es de hechos sin carga.** El número de cuartos no cambia según quién pregunte.
- **Se corrige a la fuerza.** Llevar todo a la mezcla de otro año arregla la comparación. No dice cuál es la cifra verdadera.
- **Son pocas personas.** Con dos encuestadoras, la diferencia puede ser de ellas dos y no de todas.

## En R
```r
mezcla <- function(h, ellas, ellos) h * ellas + (1 - h) * ellos
c(mezcla(.4, 30, 18), mezcla(.7, 30, 18), (.7 - .4) * 12)     # 22.8 26.4 3.6
c((.8 - .5) * (25 - 15), mezcla(.5, 32, 20))                  # 3 26
```

## Para el informe
:::anota
"{1:Las preguntas sobre acoso las hicieron solo mujeres}, en los dos años. {2:Los demás temas tuvieron la misma mezcla de encuestadores en cada zona}."
1 arriba | dónde se escogió
2 abajo | dónde se repartió
:::

## Dónde leerlo
- <a href="https://arxiv.org/pdf/1810.01981" target="_blank" rel="noreferrer">Estudio en cuatro países de África (2018)</a>, abierto y en inglés. Qué preguntas cambian y cuáles no, país por país.
- <a href="https://ccsg.isr.umich.edu/chapters/interviewer-recruitment-selection-and-training/" target="_blank" rel="noreferrer">Guía de encuestas entre países, Universidad de Michigan</a>, abierta y en inglés. Cuándo emparejar a quien pregunta con quien contesta.
