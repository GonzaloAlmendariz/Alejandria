---
en: feeling thermometer
simbolos: []
alias: [termómetro de sentimientos, escala de 0 a 100, simpatía por un partido, polarización, polarización afectiva, feeling thermometer]
preguntas: ["¿Cómo mido cuánto agrada un grupo o un candidato?", "¿Dos personas que ponen 60 sienten lo mismo?"]
respuesta: "Es una nota de 0 a 100: 0 es muy frío, 50 ni frío ni cálido y 100 muy cálido. Conviene comparar las notas de una misma persona."
formula: |
  $$d=\n{1}{x}-\n{2}{y}$$
  1 arriba | nota que da al primer grupo
  2 abajo | nota que da al segundo
  lee | la diferencia es la nota al primer grupo menos la nota al segundo, de la misma persona.
figura: termometro-sentimientos
confunde:
  - [estilos-respuesta, "**\"Quien pone 80 quiere más que quien pone 50.\"** Es falso: hay quien reparte notas altas a todos. En la otra ficha se mide esa costumbre. Aquí se evita restando dos notas de la misma persona."]
---
## La idea
Una pregunta de "me agrada, me desagrada" deja dos grupos. Un termómetro de 0 a 100 deja ver matices, y es fácil de imaginar. Se usa mucho para partidos, candidatos, instituciones y países.

**El problema es que cada quien tiene su termómetro.** Ana casi nunca baja de 60. Beto casi nunca sube de 50. Un 60 de Ana es frío, y uno de Beto, puro entusiasmo.

**La salida es restar dentro de cada persona.** Si Ana pone 80 a su partido y 60 al rival, y Beto 50 y 30, los dos ven 20 grados de diferencia. Su costumbre se cancela.

**En la práctica los números se juntan.** Casi nadie pone 63. Se eligen 0, 50, 100 y las decenas. Un cambio de 2 grados en el promedio no quiere decir que la gente se movió 2 grados.

**Un uso conocido.** En Estados Unidos, la diferencia entre el partido propio y el contrario pasó de 24 grados en 1980 a 51 en 2020. La parte que pone un 0 al partido contrario subió de 8 % en 2000 a 40 %.

**Cambiar la manera de encuestar mueve la cifra.** En esa misma serie, por internet la diferencia sale unos 8 o 9 grados más grande que cara a cara.

## Un ejemplo resuelto
Son datos inventados. Tres personas puntúan a dos candidatos:

| | Candidato A | Candidato B | Diferencia |
|---|--:|--:|--:|
| Ana | 80 | 60 | 20 |
| Beto | 50 | 30 | 20 |
| Carla | 70 | 90 | −20 |

:::anota
$$\frac{\n{1}{20+20}\n{2}{-20}}3=6.7$$
1 arriba | dos prefieren a A
2 abajo | Carla prefiere a B
:::
**Beto pone a A la misma nota que otros ponen a quien no les gusta,** y aun así lo prefiere. Con el promedio de A, 66.7, eso no se ve.

**Conviene dar tres datos:** el promedio de la diferencia, cuántos prefieren a cada uno y cuántos ponen 0 o 100.

## Problemas
### Diferencia promedio
Tres personas ponen a su partido y al contrario: 90 y 70, 60 y 50, 40 y 10. ¿Cuál es la diferencia promedio?
:::respuesta 20
Correcto.
:::
:::si 63.3
Ese es el promedio de las notas a su partido.
:::
:::si 60
Falta dividir entre tres.
:::
:::pista
$20$, $10$ y $30$.
:::
:::solución
$$\frac{20+10+30}3=20$$
:::
### Nota según su costumbre
Una persona puntúa a varios grupos con un promedio de 60 y una desviación estándar de 10. A uno le pone 80. ¿A cuántas desviaciones de su promedio está?
:::respuesta 2
Correcto. Es otra manera de quitar la costumbre, si hay varios grupos.
:::
:::si 20
Falta dividir entre la desviación.
:::
:::si 8
Dividiste 80 entre 10. Primero se resta su promedio.
:::
:::pista
$(80-60)/10$.
:::
:::solución
$$\frac{80-60}{10}=2$$
:::
### Cambio de la encuesta
Un estudio medía cada año con entrevistas en casa. Este año pasó a internet, y la diferencia entre partidos subió 9 grados. ¿Qué se informa?
:::opciones
- Que no se puede separar el cambio de opinión del cambio de modo :: Correcto. Frente a una persona se suelen dar notas más amables.
- Que la polarización creció 9 grados :: En una serie de Estados Unidos, el modo solo produce una diferencia así de grande.
- Que la encuesta por internet es incorrecta :: Puede ser la más sincera. El problema es unirla a la serie.
:::
:::pista
¿Qué más cambió entre un año y otro?
:::
:::solución
La primera. Para unir la serie, un año se hacen las dos a la vez.
:::

## Cuándo no vale
- **Grupos desconocidos.** Mucha gente pone 50 a quien no conoce. Se ofrece "no lo conozco".
- **Por teléfono.** Sin ver el termómetro, cuesta más usarlo.
- **Decir cuánto se odia.** Un 0 es frío. Lo que la persona haría es otra pregunta.
- **Comparar países.** La costumbre de dar notas altas cambia de un lugar a otro.

## En R
```r
a <- c(ana = 80, beto = 50, carla = 70); b <- c(60, 30, 90)
a - b                                                    # 20 20 -20
round(c(mean(a - b), mean(a), mean(b)), 1)               # 6.7 66.7 60.0
```

## Para el informe
:::anota
"En promedio, cada persona puso a su partido {1:32 grados más que al contrario}. {2:El 18 % puso 0 al contrario}. {3:La encuesta fue cara a cara, como en los años anteriores}."
1 arriba | la diferencia dentro de cada persona
2 abajo | los extremos, aparte
3 abajo | el modo no cambió
:::

## Dónde leerlo
- <a href="https://par.nsf.gov/servlets/purl/10479891" target="_blank" rel="noreferrer">Tyler e Iyengar, 2023</a>, abierto, en inglés. La serie de Estados Unidos, y cuánto cambia por el modo y por quién contesta.
