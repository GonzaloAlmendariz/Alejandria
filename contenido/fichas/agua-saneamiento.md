---
en: drinking water and sanitation ladders, JMP
simbolos: [h, "m₁", "m₀"]
alias: [acceso a agua, saneamiento, agua potable, desagüe, lavado de manos, escalera de servicios, JMP, ODS 6, agua mejorada, agua básica, sanitation]
preguntas: ["¿Cuándo un hogar tiene acceso a agua?", "¿Qué es saneamiento básico?", "¿El porcentaje es de hogares o de personas?"]
respuesta: "Es una clasificación por niveles: de dónde sale el agua, cuánto se tarda en traerla y si es segura. Decir solo que hay acceso esconde esas diferencias."
formula: |
  $$P=\frac{\n{1}{h}\,\n{2}{m_1}}{h\,m_1+(1-h)\,\n{3}{m_0}}$$
  1 arriba | parte de los hogares con el servicio
  2 arriba | miembros de cada uno
  3 abajo | personas en los que no lo tienen
  lee | las personas que viven en hogares con el servicio, entre todas las personas.
figura: agua-saneamiento
confunde:
  - [persona-hogar, "**\"El 80 % de los hogares tiene agua, o sea el 80 % de la gente.\"** Es falso si los hogares sin agua son más grandes, que es lo habitual. Se multiplica por los miembros. En esa ficha el sorteo es de una persona; aquí se describe a todas."]
---
## La idea
Los países informan su avance con la clasificación de un programa de la OMS y UNICEF, el JMP. Tiene escalones:

| Agua | Qué exige |
|:--|:--|
| Segura | Fuente mejorada, en la vivienda, cuando se necesita y sin contaminación |
| Básica | Fuente mejorada, a 30 minutos o menos entre ir, hacer cola y volver |
| Limitada | Fuente mejorada, a más de 30 minutos |
| No mejorada | Pozo o manantial sin protección |
| Superficial | Río, acequia o laguna |

**Mejorada** quiere decir que, por cómo está hecha, puede dar agua limpia: red pública, pilón, pozo protegido, agua embotellada. No quiere decir que esté limpia. Para saberlo se toma una muestra.

**Saneamiento** funciona parecido. Una letrina con losa que usa una sola familia es **básica**. La misma, compartida con otra familia, es **limitada**.

**El lavado de manos se mira, no se pregunta.** Quien entrevista pide ver dónde se lavan y anota si en ese momento hay agua y jabón. Si se pregunta, casi todos dicen que sí.

**De hogares a personas.** El porcentaje oficial es de población. Se multiplica cada hogar por sus miembros.

## Un ejemplo resuelto
Son datos inventados. En un distrito, el 80 % de los hogares tiene agua básica, con 3.5 miembros en promedio. El otro 20 % tiene 5 miembros.
:::anota
$$\frac{\n{1}{0.80\cdot3.5}}{2.8+\n{2}{0.20\cdot5}}=\frac{2.8}{3.8}=73.7\,\%$$
1 arriba | personas con agua, por cada hogar del distrito
2 abajo | personas sin agua
:::
**El 80 % de los hogares es el 73.7 % de las personas.** Los dos números son correctos. Se dice cuál es.

**Agua y desagüe a la vez.** Si 74 % tiene lo primero y 60 % lo segundo, tener las dos cosas está entre 34 y 60 %. No se multiplica: suelen faltar en las mismas casas. Se cruza hogar por hogar.

## Problemas
### Porcentaje de personas
El 60 % de los hogares tiene saneamiento básico, con 3 miembros en promedio. Los otros tienen 4.5. ¿Qué porcentaje de las personas lo tiene?
:::respuesta 50 %
Correcto.
:::
:::si 60
Ese es el de hogares. Los que no tienen son más grandes.
:::
:::si 40
Usaste 4.5 miembros para todos los hogares en el divisor. Los que sí tienen son de 3.
:::
:::pista
$0.6\cdot3=1.8$ personas con el servicio y $0.4\cdot4.5=1.8$ sin él.
:::
:::solución
$$\frac{1.8}{1.8+1.8}=50\,\%$$
:::
### Nivel de un pilón
Una familia trae agua de un pilón público. Camina 10 minutos, hace 15 de cola y regresa en 12. ¿En qué nivel está?
:::opciones
- Limitada :: Correcto. Son 37 minutos en total. La fuente es mejorada y se pasa de los 30.
- Básica, porque camina solo 10 minutos :: El tiempo es de ida, cola y vuelta.
- No mejorada, porque no está en la vivienda :: Lo de estar en la vivienda se pide para "segura". Un pilón es una fuente mejorada.
:::
:::pista
Suma los tres tramos.
:::
:::solución
$10+15+12=37$ minutos. Por eso el cuestionario pregunta por el viaje completo.
:::

## Cuándo no vale
- **Tener conexión no es tener agua.** En muchos lugares sale unas horas al día. Se pregunta si faltó en el último mes.
- **La definición del país puede ser otra.** La del INEI y la internacional no siempre agrupan igual. Se dice cuál se usó.
- **El agua de camión cisterna o de botella** se cuenta como mejorada desde la metodología de 2017. Antes no. Las series largas se recalculan antes de compararlas.
- **Quién la trae no aparece** en el porcentaje. Si importa, se pregunta: suelen ser mujeres y niñas.
- **La visita cambia lo que se ve.** Si avisas antes, habrá jabón.

## En R
```r
personas <- function(h, m1, m0) h * m1 / (h * m1 + (1 - h) * m0)
round(100 * c(personas(.80, 3.5, 5), personas(.60, 3, 4.5)), 1)   # 73.7 y 50
nivel <- function(mejorada, minutos) ifelse(!mejorada, "no mejorada", ifelse(minutos <= 30, "basica", "limitada"))
nivel(TRUE, 10 + 15 + 12)                                         # "limitada"
```

## Para el informe
:::anota
"El {1:73.7 % de la población tiene al menos agua básica}: una fuente mejorada a 30 minutos o menos, contando la cola. {2:No se analizó la calidad del agua}, así que no se informa el nivel seguro."
1 arriba | población, no hogares
2 abajo | el escalón que no se pudo medir
:::

## Dónde leerlo
- <a href="https://washdata.org/report/jmp-methodology-2017-update" target="_blank" rel="noreferrer">JMP, metodología</a>, en inglés. Define cada escalón.
- <a href="https://unstats.un.org/sdgs/metadata/files/Metadata-06-02-01b.pdf" target="_blank" rel="noreferrer">Naciones Unidas, indicador de lavado de manos</a>, abierto y en inglés. Explica por qué se observa.
- @lohr(5.2) trata los hogares como conglomerados de personas.
