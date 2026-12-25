---
en: seam effect, dependent interviewing
simbolos: []
alias: [efecto costura, seam effect, seam bias, entrevista dependiente, dependent interviewing, recordar la respuesta anterior, historia de empleo, cambios entre dos entrevistas]
preguntas: ["¿Por qué todos cambian de trabajo justo el mes de la entrevista?", "¿Le recuerdo a la persona lo que dijo la vez pasada?"]
respuesta: "En un panel, los cambios se amontonan en el mes donde se juntan dos entrevistas. Es un efecto de la memoria, y baja si se recuerda la respuesta anterior."
formula: |
  $$k=\frac{\n{1}{\text{cambios en el mes de unión}}}{\n{2}{\text{cambios en un mes cualquiera}}}$$
  1 arriba | entre el final de una entrevista y el inicio de la otra
  2 abajo | dentro de una misma entrevista
  lee | cuántas veces más cambios hay donde se juntan las entrevistas. Sin este efecto valdría cerca de uno.
figura: efecto-costura
confunde:
  - [recuerdo, "**\"En junio hubo una ola de cambios de empleo.\"** Es falso si junio es el mes donde se unen dos entrevistas. En la otra ficha está cómo elegir el período por el que se pregunta. Aquí, qué pasa al pegar dos períodos."]
---
## La idea
En junio le preguntas a una persona por su trabajo de enero a junio. En diciembre, por el de julio a diciembre. Al pegar las dos historias, muchos cambian de trabajo **entre junio y julio**. En los otros meses, casi nadie.

**No cambiaron ese mes.** Pasan dos cosas:

- **Dentro de una entrevista se redondea.** "¿Y en marzo?" "Lo mismo." La gente cuenta seis meses iguales.
- **Entre dos entrevistas se describe distinto.** En junio dijo "vendedor" y en diciembre "atención al público". Es el mismo trabajo, y la base ve un cambio.

**Lo que se arregla es la pregunta.** En la segunda entrevista se recuerda la respuesta: "La vez pasada me dijo que era vendedor en una farmacia. ¿Sigue ahí?" Se llama **entrevista dependiente**.

**Cuánto ayuda.** En un experimento británico, sin recordar la respuesta, en el mes de unión cambiaba el 32 % de las personas. En los demás meses, cerca del 2 %. Al recordarla, bajó a **8.5 %**, y los otros meses siguieron igual.

## Un ejemplo resuelto
Son datos inventados, con 1000 personas y dos entrevistas:

| Mes | F | M | A | M | J | **J** | A | S | O | N | D |
|:--|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Cambios | 10 | 8 | 12 | 9 | 11 | **150** | 9 | 11 | 10 | 8 | 12 |

:::anota
$$k=\frac{\n{1}{150}}{\n{2}{100/10}}=15$$
1 arriba | julio, donde se unen
2 abajo | promedio de los otros diez
:::
**En julio hay 15 veces más cambios que en un mes normal.** De los 250 del año, 150 cayeron ahí.

**Qué sigue siendo útil.** El total de meses trabajados cambia poco con este efecto. Lo que se daña es la fecha de los cambios, su número y cuánto dura cada empleo.

## Problemas
### Veces de más
En 11 meses hubo 96 cambios. En el mes de unión hubo 56, y el resto se repartió en los otros 10. ¿Cuántas veces más cambios tuvo el mes de unión que uno cualquiera?
:::respuesta 14
Correcto.
:::
:::si 5.8
Dividiste entre el promedio de todos los cambios. El mes de unión no entra en ese promedio.
:::
:::si 1.4
Dividiste entre los 40 cambios juntos. Falta repartirlos en 10 meses.
:::
:::pista
$96-56=40$, en 10 meses.
:::
:::solución
$$\frac{56}{40/10}=14$$
:::
### Pregunta de la segunda entrevista
¿Cuál evita mejor los cambios falsos?
:::opciones
- "La vez pasada me dijo que trabajaba en una farmacia. ¿Sigue ahí?" :: Correcto. Parte de lo mismo que ya se registró.
- "¿En qué trabaja?" :: La persona puede describir igual trabajo con otras palabras, y la base verá un cambio.
- "¿Ha cambiado de trabajo?" :: Ayuda a que no invente un cambio, pero no se sabe con qué trabajo lo compara.
:::
:::pista
¿En cuál se comparan dos veces las mismas palabras?
:::
:::solución
La primera. Antes de leerla se confirma que se habla con la misma persona, porque esa respuesta es privada.
:::
### Programa que empezó en julio
Un programa de empleo empezó en julio, el mes donde se unen las dos entrevistas del panel. Los cambios de trabajo se dispararon. ¿Qué se puede concluir?
:::opciones
- Casi nada, si no hay un grupo de comparación en el mismo panel :: Correcto. El efecto de unión pasa en todos, con programa o sin él. Se mira cuánto más cambió el grupo del programa.
- Que el programa funcionó :: El salto aparecería ese mes aunque no hubiera programa.
- Que los datos no sirven :: Sirven si se comparan dos grupos medidos igual.
:::
:::pista
¿Qué habría pasado en julio sin el programa?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Un cambio de verdad en ese mes.** Si hubo despidos en julio, el salto mezcla las dos cosas. Se compara con otro registro.
- **Recordar la respuesta tiene un costo.** Algunos dicen "sí, igual" para terminar antes, y se pierden cambios reales. En el experimento británico no se vio que pasara.
- **La respuesta anterior estaba mal.** Al leerla se repite el error. Se deja corregirla.
- **Contestó otra persona.** No se lee lo que dijo un familiar si el tema es delicado.

## En R
```r
ca <- c(10, 8, 12, 9, 11, 150, 9, 11, 10, 8, 12)
c(k = ca[6] / mean(ca[-6]), total = sum(ca), problema = 56 / ((96 - 56) / 10))    # 15 250 14
```

## Para el informe
:::anota
"Los cambios de empleo {1:se concentran en el mes donde se unen las dos entrevistas}. Por eso se informa {2:cuántos meses trabajó cada persona}, y {3:no el mes en que cambió}."
1 arriba | se dice antes de que lo encuentre otro
2 abajo | lo que se mide bien
3 abajo | lo que no
:::

## Dónde leerlo
- <a href="https://www.iser.essex.ac.uk/wp-content/uploads/files/working-papers/iser/2004-24.pdf" target="_blank" rel="noreferrer">Jäckle y Lynn (2004)</a>, abierto y en inglés. El experimento británico.
- <a href="https://www.scb.se/contentassets/ca21efb41fee47d293bbee5bf7be7fb3/seam-effects-in-longitudinal-surveys.pdf" target="_blank" rel="noreferrer">Efectos de unión en encuestas de panel</a>, abierto y en inglés. Causas, tamaños en varias encuestas y remedios.
