---
en: community scorecard, citizen report card
simbolos: []
alias: [tarjeta de puntaje comunitaria, tarjeta comunitaria, vigilancia ciudadana, reporte ciudadano, rendición de cuentas, community scorecard, citizen report card, CSC]
preguntas: ["¿Cómo evalúa una comunidad su posta o su escuela?", "¿Cómo se reúnen usuarios y personal para mejorar un servicio?"]
respuesta: "Los usuarios y el personal puntúan por separado el mismo servicio. Después se juntan, comparan las notas y firman un plan de mejoras con fechas y responsables."
formula: |
  $$B=\n{1}{p}-\n{2}{u}$$
  1 arriba | nota que se pone el personal
  2 abajo | nota que ponen los usuarios
  lee | la brecha es la nota del personal menos la de los usuarios.
figura: tarjeta-comunitaria
confunde:
  - [brecha-servicio, "**\"La posta sacó 2.5 sobre 5, así que es la peor del distrito.\"** Es falso: cada comunidad elige sus indicadores y su vara. En la otra ficha se comparan promedios de una encuesta. Aquí la nota sirve para conversar."]
---
## La idea
Una encuesta de satisfacción dice que el 60 % está conforme con la posta. El informe se guarda y nada cambia. **La tarjeta comunitaria termina en una reunión y no en un informe.** Tiene seis pasos:

1. **Preparar.** Se elige el servicio y quién modera.
1. **Revisar lo que corresponde.** Personal, medicinas, horarios: lo que la norma promete y lo que hay.
1. **Nota de los usuarios.** En grupos separados, por ejemplo mujeres, hombres y jóvenes, eligen de 5 a 8 indicadores y los puntúan de 1 a 5. Explican cada nota.
1. **Nota del personal.** Se puntúa a sí mismo.
1. **Reunión.** Se ponen las dos tarjetas una junto a otra y se acuerdan cambios.
1. **Seguimiento.** A los meses se vuelve a puntuar.

**Toma de tres a seis semanas.** Su pariente, el reporte ciudadano, es una encuesta con muestra sorteada a escala de ciudad y toma de tres a seis meses.

**La brecha es lo que más enseña.** Si los dos ponen 2 a las medicinas, el problema viene de arriba y pueden reclamar juntos. Si el personal se pone 4 en trato y los usuarios 2, ahí hay que conversar.

## Un ejemplo resuelto
Son datos inventados, de una posta:

| Indicador | Mujeres | Hombres | Jóvenes | Usuarios | Personal | Brecha |
|---|--:|--:|--:|--:|--:|--:|
| Trato | 1.8 | 3.2 | 2.5 | 2.5 | 4.1 | 1.6 |
| Medicinas | 2.0 | 2.2 | 2.1 | 2.1 | 2.0 | −0.1 |
| Horario | 3.0 | 1.6 | 2.0 | 2.2 | 3.4 | 1.2 |

:::anota
$$\n{1}{4.1}-\n{2}{\frac{1.8+3.2+2.5}3}=1.6$$
1 arriba | el personal
2 abajo | los tres grupos, con igual peso
:::
**El promedio de usuarios esconde algo.** Las mujeres ponen 1.8 al trato y los hombres, 3.2. Quien más va es quien peor lo pasa. Por eso los grupos se mantienen separados en la reunión.

**En medicinas coinciden.** Llegaron 45 de las 60 cajas que correspondían, el 75 %. El acuerdo es una carta conjunta a la red de salud.

## Problemas
### Brecha en el trato
Tres grupos de usuarios ponen 2, 3 y 4 al trato en una escuela. El personal se pone 4.5. ¿Cuánto mide la brecha?
:::respuesta 1.5
Correcto.
:::
:::si 3
Ese es el promedio de los usuarios. Falta restarlo del 4.5.
:::
:::si 7.5
Sumaste. La brecha es una resta.
:::
:::pista
Primero el promedio de los tres grupos.
:::
:::solución
$$4.5-\frac{2+3+4}3=1.5$$
:::
### Lo que correspondía
A una posta le correspondían 80 kits al año y recibió 52. ¿Qué porcentaje recibió?
:::respuesta 65
Correcto. Este dato se revisa antes de poner notas.
:::
:::si 28
Esos son los kits que faltaron.
:::
:::si 153.8
Dividiste al revés.
:::
:::pista
$52/80$.
:::
:::solución
$$\frac{52}{80}=65\,\%$$
:::
### Ranking de postas
Veinte comunidades hicieron su tarjeta, cada una con sus indicadores. La dirección regional quiere ordenar las postas por su nota. ¿Qué se le dice?
:::opciones
- Que las notas no se pueden comparar entre comunidades, y que para eso hace falta una encuesta con las mismas preguntas :: Correcto. También ayuda acordar de antemano unos tres indicadores comunes.
- Que se puede, porque todas van de 1 a 5 :: La escala es la misma. Lo que se puntuó y la exigencia de cada grupo, no.
- Que se puede si se promedian las veinte :: El promedio mezcla indicadores distintos.
:::
:::pista
¿Una comunidad con un 3 en "horario" pidió lo mismo que otra?
:::
:::solución
La primera. Además, un ranking con premios o castigos haría que las notas dejen de ser sinceras.
:::

## Cuándo no vale
- **Porcentaje de satisfechos.** Los grupos no se sortean. Para eso hay una encuesta.
- **Riesgo de represalias.** Si solo hay una enfermera y todos la conocen, decir quién puso 1 la expone a ella y a quien lo dijo.
- **Problemas que nadie en la sala puede resolver.** Si falta presupuesto, tiene que venir quien lo decide.
- **Una sola vez.** Sin seguimiento, la gente aprende que opinar no sirve.

## En R
```r
usuarios <- rbind(trato = c(1.8, 3.2, 2.5), medicinas = c(2.0, 2.2, 2.1), horario = c(3.0, 1.6, 2.0))
personal <- c(4.1, 2.0, 3.4)
round(cbind(usuarios = rowMeans(usuarios), brecha = personal - rowMeans(usuarios)), 1)
100 * c(45 / 60, 52 / 80)                    # 75 65
```

## Para el informe
:::anota
"{1:Tres grupos de usuarios y el personal} puntuaron ocho aspectos de 1 a 5. {2:En trato, los usuarios pusieron 2.5 y el personal, 4.1}. {3:Se acordaron cinco cambios con responsable y fecha, que se revisan en junio}."
1 arriba | quiénes puntuaron
2 abajo | las dos notas
3 abajo | lo que se acordó
:::

## Dónde leerlo
- <a href="https://www.betterevaluation.org/sites/default/files/comscorecardsnote.pdf" target="_blank" rel="noreferrer">Nota técnica sobre tarjetas comunitarias, en BetterEvaluation</a>, abierta, en inglés. Los seis pasos y la comparación con el reporte ciudadano.
