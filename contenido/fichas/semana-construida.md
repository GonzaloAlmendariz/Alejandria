---
en: constructed week, content analysis
simbolos: ["N_d", "ȳ_d"]
alias: [semana construida, semana compuesta, análisis de contenido, muestra de noticias, muestra de publicaciones, monitoreo de medios, constructed week, content analysis]
preguntas: ["¿Cuántos días de noticias reviso?", "¿Puedo leer una sola semana de un diario?"]
respuesta: "Se sortea un lunes, un martes y así hasta el domingo, de todo el periodo. Cada día de la semana queda representado, y una sola noticia no llena la muestra."
formula: |
  $$\hat T=\sum_d\n{1}{N_d}\,\n{2}{\bar y_d}$$
  1 abajo | cuántos lunes hay en el periodo
  2 arriba | promedio en los lunes que leíste
  lee | para cada día de la semana, cuántos hay por su promedio. Después se suman los siete.
figura: semana-construida
confunde:
  - [estratos, "**\"Siete días seguidos y siete días sorteados son la misma cantidad de información.\"** Es falso: en siete días seguidos manda la noticia de la semana. En la otra ficha está la idea general de sortear dentro de grupos. Aquí los grupos son los días de la semana."]
---
## La idea
Quieres contar cuántas noticias sobre violencia salieron en un año en un diario. Son 365 ediciones. **¿Cuáles lees?**

**Una semana seguida es mala muestra.** Si hubo una elección o un terremoto, todo habla de eso.

**Siete días al azar también tienen un problema.** Pueden salir tres domingos, y los domingos el diario es más gordo.

**La semana construida junta las dos ideas:** entre todos los lunes del año se sortea uno, entre los martes otro, y así. Con dos semanas construidas son 14 días.

**Se probó con un diario** del que se conocía todo: 182 días y 15.2 notas locales al día. Se sacaron 20 muestras de cada tipo, de 7, 14, 21 y 28 días. Cuántas quedaron a menos de un error estándar del valor real:

| Días | Muestras cercanas |
|:--|--:|
| Semana construida | **85 a 90 %** |
| Al azar | 55 a 75 % |
| Seguidos | 35 a 65 % |

**Los autores sugieren dos semanas construidas para un año** de un diario. Es un solo periódico: para noticias en internet o temas raros harán falta más.

## Un ejemplo resuelto
Son datos inventados. En 26 semanas se leen dos semanas construidas. Notas sobre salud por edición:

| | Lunes a viernes | Sábado | Domingo |
|:--|--:|--:|--:|
| Promedio | 14 | 10 | 25 |
| Días en el periodo | 130 | 26 | 26 |

:::anota
$$130\cdot14+26\cdot10+\n{1}{26\cdot25}=2730$$
1 abajo | el domingo pesa lo suyo
:::
**Salieron cerca de 2730 notas.** Con cuatro domingos en siete días al azar, el promedio habría salido mucho más alto.

## Problemas
### Notas en un año
De lunes a viernes sale un promedio de 4 notas sobre educación por día, el sábado 2 y el domingo 8. ¿Cuántas salen en 52 semanas?
:::respuesta 1560
Correcto.
:::
:::si 1703
Promediaste los tres números y multiplicaste por 365. De lunes a viernes son cinco días.
:::
:::si 30
Son las de una semana.
:::
:::pista
En una semana, $5\cdot4+2+8$.
:::
:::solución
$$52\cdot(5\cdot4+2+8)=1560$$
:::
### Publicaciones en redes
Se estudian las publicaciones de una municipalidad durante un año. ¿Qué muestra conviene?
:::opciones
- Semanas construidas, y dentro de cada día, todas las publicaciones :: Correcto. Cambian con el día de la semana, y así quedan todos los días.
- Las 200 más comentadas :: Describe lo que tuvo éxito, y no lo que se publicó.
- Las del último mes :: Deja fuera las campañas de otras fechas.
:::
:::pista
¿Qué cambia a lo largo de la semana y del año?
:::
:::solución
La primera. Si se pueden bajar y clasificar todas, no hace falta muestra.
:::
### Una noticia que lo tapa todo
En octubre hubo elecciones y casi no se habló de salud. Se tienen dos semanas construidas y ningún día de octubre. ¿Qué se hace?
:::opciones
- Sortear por mes además de por día de la semana, si el mes importa :: Correcto. Así cada parte del año queda. Se decide antes de mirar los resultados.
- Agregar un día de octubre a mano :: Ese día elegido ya no es un sorteo.
- Nada, el sorteo es el sorteo :: Es válido, y sirve poco si se quiere hablar de octubre.
:::
:::pista
¿Qué otra división se podía hacer antes de sortear?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El tema es raro.** Si sale una nota al mes, catorce días no la encuentran. Se busca por palabras en todo el año.
- **El día de la semana no importa.** Con documentos de archivo se sortean documentos.
- **Dos personas clasifican distinto.** La muestra no arregla eso. Se mide antes su [[kappa|acuerdo]].
- **El archivo está incompleto.** Las páginas borradas no salen en el sorteo.

## En R
```r
dias <- c(130, 26, 26); prom <- c(14, 10, 25)
c(sum(dias * prom), 52 * (5 * 4 + 2 + 8))       # 2730 1560
# Una semana construida: tapply(fechas, weekdays(fechas), sample, 1)
```

## Para el informe
:::anota
"Se leyeron {1:dos semanas construidas del año 2025, 14 ediciones}. {2:Dos personas clasificaron las notas, con un acuerdo de 0.81}. {3:Se estiman 2730 notas sobre salud}."
1 arriba | qué días y de qué periodo
2 abajo | que se clasificó igual
3 abajo | el total, no el conteo
:::

## Dónde leerlo
- <a href="https://aejmc.us/wp-content/uploads/sites/29/2012/09/Journalism-Quarterly-1993-RiffeAustLacy-133-39.pdf" target="_blank" rel="noreferrer">Riffe, Aust y Lacy (1993)</a>, abierto y en inglés. La prueba con el diario de 182 días.
