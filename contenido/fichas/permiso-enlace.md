---
en: consent to record linkage, consent bias
simbolos: [c]
alias: [permiso para unir la encuesta con registros, consentimiento de enlace, consent to linkage, consent bias, pedir el documento de identidad, autorización para cruzar datos]
preguntas: ["¿Cuándo pido permiso para usar los registros de la persona?", "¿Qué pasa con los que dicen que no?"]
respuesta: "Unir la encuesta con un registro exige permiso. Al pedirlo al inicio acepta más gente. Los que se niegan pueden ser distintos, y eso se mide."
formula: |
  $$\text{sesgo}=(1-\n{1}{c})\cdot(\n{2}{\bar y_{\text{sí}}}-\n{3}{\bar y_{\text{no}}})$$
  1 abajo | parte que acepta
  2 arriba | promedio de los que aceptan
  3 abajo | promedio de los que se niegan
  lee | la parte que no acepta, por la diferencia entre los que aceptan y los que no.
figura: permiso-enlace
confunde:
  - [no-responde, "**\"Si aceptó la entrevista, ya aceptó que miren sus datos.\"** Es falso. Son dos permisos. La cuenta del sesgo es la misma en las dos fichas. Aquí hay una ventaja: los que se niegan ya contestaron la encuesta, y se puede ver en qué son distintos."]
---
## La idea
Unir una encuesta con la planilla del seguro ahorra veinte preguntas y evita errores de memoria. Para hacerlo hay que **pedir permiso** y decir qué se va a mirar.

**No todos aceptan.** Si los que se niegan son distintos, el resultado de los que aceptan se inclina.

**Cuándo se pide cambia cuántos aceptan.** En un experimento en Alemania, se pidió a unos al inicio y a otros al final:

| | Al inicio | Al final |
|:--|--:|--:|
| Por teléfono | 89 % | 74 % |
| Por internet | 83 % | 72 % |

**Al final, la persona quiere terminar.** Al inicio todavía no se cansó. La manera de decirlo importó menos.

**El permiso tiene que ser de verdad.** Dice qué registro, qué datos, para qué y hasta cuándo. Quien se niega sigue en la encuesta y no pierde nada.

## Un ejemplo resuelto
Son datos inventados. Acepta el 75 %. Los que aceptan ganan 1500 soles en promedio y los que no, 1900, según lo que dijeron en la encuesta:
:::anota
$$\text{sesgo}=\n{1}{0.25}\cdot(1500-\n{2}{1900})=-100$$
1 arriba | los que se niegan
2 abajo | ganan más
:::
**El promedio de los que aceptan está 100 soles por debajo del de todos, que es 1600.**

**Aquí se puede ver, y por eso se puede corregir.** De los que se negaron se conoce la edad, el ingreso que declararon y el lugar. Se calcula un peso con eso, como para la [[no-responde|falta de respuesta]].

## Problemas
### Sesgo por permiso
Acepta el 80 %. Entre ellos, el 30 % tiene un seguro. Entre los que se niegan, el 20 %. ¿De cuántos puntos es el sesgo, si solo se usa a los que aceptan?
:::respuesta 2
Correcto. La cifra sale 2 puntos por encima.
:::
:::si 8
Multiplicaste por los que aceptan. Va la parte que falta.
:::
:::si 10
Esa es la diferencia entre los dos grupos. Falta cuántos se niegan.
:::
:::pista
Se niega el 20 %.
:::
:::solución
$$0.20\cdot(30-20)=2$$
El valor de todos es $0.8\cdot30+0.2\cdot20=28$ %.
:::
### Lugar de la pregunta
La encuesta dura 40 minutos. ¿Dónde se pide el permiso?
:::opciones
- Al inicio, junto con las primeras preguntas sobre el tema del registro :: Correcto. Hay menos cansancio, y se entiende para qué es. También evita hacer preguntas que el registro ya contesta.
- Al final, para no espantar a nadie :: En el experimento aceptó entre 12 y 15 puntos menos de gente.
- En letra pequeña, dentro del permiso general :: Eso no es un permiso.
:::
:::pista
¿Cuándo está más dispuesta la persona?
:::
:::solución
La primera.
:::
### Los que se niegan
¿Qué se hace con quienes no dieron permiso?
:::opciones
- Se quedan en la encuesta, y se compara cómo son con los que aceptaron :: Correcto. Sus respuestas valen, y sirven para saber si hay sesgo.
- Se los busca en el registro solo para medir el sesgo :: Se negaron a eso. No se hace.
- Se los borra de la base :: Se pierden entrevistas buenas y no se puede medir el sesgo.
:::
:::pista
¿A qué dijeron que no?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La diferencia está en lo que no se preguntó.** Quien debe impuestos puede negarse por eso. La encuesta no lo muestra.
- **Aceptó, pero no se lo encuentra.** Documentos mal escritos producen otra pérdida. Se cuentan las dos por separado.
- **El permiso ya venció.** Si se dijo "hasta diciembre", después no se usa.
- **La ley exige más.** Los datos de salud suelen tener reglas propias. Ve [[datos-personales|consentimiento y datos personales]].

## En R
```r
sesgo <- function(c, si, no) (1 - c) * (si - no)
c(sesgo(.75, 1500, 1900), sesgo(.80, 30, 20), .75 * 1500 + .25 * 1900)     # -100 2 1600
```

## Para el informe
:::anota
"Dio permiso {1:el 75 % de los encuestados}. Quienes no lo dieron {2:declararon ingresos mayores: 1900 frente a 1500 soles}. {3:Los resultados con datos del registro llevan un peso que corrige esa diferencia}."
1 arriba | siempre se informa
2 abajo | en qué son distintos
3 abajo | qué se hizo
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6639764" target="_blank" rel="noreferrer">Sakshaug y otros (2019)</a>, abierto y en inglés. El experimento sobre cuándo y cómo pedir el permiso.
