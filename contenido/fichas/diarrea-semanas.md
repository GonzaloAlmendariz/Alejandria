---
en: period prevalence of diarrhoea, recall window
simbolos: []
alias: [diarrea en niños, enfermedad diarreica aguda, EDA, últimas dos semanas, prevalencia de periodo, diarrhoea prevalence, recall window]
preguntas: ["¿Pregunto por la última semana o por las dos últimas?", "¿Por qué la diarrea sube y baja entre encuestas?"]
respuesta: "Es la parte de los niños con diarrea en las últimas dos semanas. Una ventana más larga debería encontrar más casos, y si encuentra menos, es olvido."
formula: |
  $$P=\n{1}{c}\,(\n{2}{s}+\n{3}{d})$$
  1 abajo | casos nuevos por semana
  2 arriba | semanas por las que se pregunta
  3 abajo | semanas que dura
  lee | la parte con diarrea son los casos nuevos por semana, por las semanas de la pregunta más lo que dura.
figura: diarrea-semanas
confunde:
  - [periodo-frecuencia, "**\"Con dos semanas sale 16 % y con una 21 %: hay más diarrea en el segundo país.\"** Es falso como conclusión: la ventana cambia la cifra. En la otra ficha cambia cuántas veces se cuenta. Aquí, si se recuerda o no."]
---
## La idea
"¿Ha tenido diarrea en las últimas dos semanas?" parece una pregunta exacta. Dos cosas la mueven.

**Cuánto abarca la ventana.** Entran los casos que empezaron en esas dos semanas, y también los que venían de antes y seguían. Por eso, además de la ventana, cuenta lo que dura cada caso.

**Cuánto se olvida.** Una diarrea de un día, hace once días, ya no está en la memoria.

**En cinco países de África se comparó** una encuesta con ventana de una semana y otra con dos:

| Ventana | Niños con diarrea |
|---|--:|
| Una semana | 21.4 % |
| Dos semanas | 16.0 % |

**La ventana más larga encontró menos.** Sin olvido tendría que ser al revés. Eran encuestas de años y meses distintos, así que una parte puede ser eso. Los autores recomiendan preguntar por una semana.

**La época del año pesa mucho.** En el Perú fue 14.6 % en 2024, y 12.7 % en el primer semestre de 2025. Un año completo y medio año no se comparan sin más: hay meses de calor y de lluvia, y meses que no.

## Un ejemplo resuelto
Son datos inventados. Cada semana empiezan 10 casos por cada 100 niños, y cada uno dura media semana:

:::anota
$$10\cdot(\n{1}{1}+0.5)=15\,\%\qquad10\cdot(\n{2}{2}+0.5)=25\,\%$$
1 arriba | última semana
2 arriba | últimas dos
:::
Si la encuesta de dos semanas da 16 %:
$$1-\frac{16}{25}=36\,\%$$
**Se olvidó más de un tercio de los casos.** Son los más leves. Los que quedan son más graves, y entonces también sale más alto "lo llevó a la posta".

**Lo que importa para comparar es repetir.** La misma ventana, los mismos meses, la misma definición: tres o más deposiciones líquidas en un día.

## Problemas
### Ventana de dos semanas
Cada semana empiezan 6 casos por cada 100 niños, y cada uno dura una semana. ¿Qué porcentaje tuvo diarrea en las últimas dos semanas, si nadie olvida?
:::respuesta 18
Correcto.
:::
:::si 12
Faltan los que venían de la semana anterior.
:::
:::si 6
Esos son los casos nuevos de una semana.
:::
:::pista
$6\cdot(2+1)$.
:::
:::solución
$$6\cdot(2+1)=18\,\%$$
:::
### Casos olvidados
Sin olvido se esperaba 20 % y la encuesta dio 15 %. ¿Qué porcentaje de los casos se olvidó?
:::respuesta 25
Correcto.
:::
:::si 5
Esos son los puntos. Se pide la parte de los casos.
:::
:::si 33.3
Dividiste entre 15.
:::
:::pista
$1-15/20$.
:::
:::solución
$$1-\frac{15}{20}=25\,\%$$
:::
### Línea de base y final
Un proyecto de agua midió la diarrea en febrero, con 22 %, y dos años después en agosto, con 12 %. ¿Qué concluye?
:::opciones
- Nada todavía: febrero y agosto son épocas distintas :: Correcto. Hace falta el mismo mes, o un grupo sin proyecto medido a la vez.
- Que el agua redujo la diarrea casi a la mitad :: Puede ser solo el clima.
- Que hay que medir con ventana de un mes :: Se olvidaría más, y la época seguiría siendo otra.
:::
:::pista
¿Qué más cambió entre las dos mediciones?
:::
:::solución
La primera. Es la razón más común por la que un proyecto de agua parece un éxito, o un fracaso.
:::

## Cuándo no vale
- **Un niño con dos casos seguidos.** La cuenta los toma como dos niños, y con cifras altas exagera.
- **Atención recibida.** "De los que tuvieron diarrea, el 40 % recibió suero" se calcula con pocos niños: de 600 quedan 90.
- **Brotes.** En una semana rara, la última semana no representa al año.
- **Lo que cada madre llama diarrea.** En un bebé que toma pecho las deposiciones ya son blandas.

## En R
```r
parte <- function(casos, ventana, dura) casos * (ventana + dura)
c(parte(10, 1, 0.5), parte(10, 2, 0.5), parte(6, 2, 1))        # 15 25 18
100 * (1 - 16 / 25)                                            # 36
```

## Para el informe
:::anota
"{1:El 16 % de los niños menores de cinco años tuvo diarrea en las últimas dos semanas}, {2:medido entre marzo y mayo}. {3:Se compara solo con la ronda de los mismos meses}."
1 arriba | la edad y la ventana
2 abajo | la época
3 abajo | con qué sí se puede comparar
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6693818" target="_blank" rel="noreferrer">Comparación de una y dos semanas en cinco países</a>, abierto, en inglés. Las cifras por país y la recomendación.
- <a href="https://intranet.mesadeconcertacion.org.pe/storage/documentos/2025-09-26/ppt-endes-ppr-2025-i-sem-2.pdf" target="_blank" rel="noreferrer">INEI, avance de la ENDES, primer semestre de 2025</a>, abierto. Las cifras del Perú en menores de tres años.
