---
en: gender-responsive evaluation
simbolos: []
alias: [enfoque de género, evaluación con enfoque de género, transversalización de género, datos separados por sexo, brecha de género, gender-responsive evaluation, gender mainstreaming, sex-disaggregated data]
preguntas: ["¿Cómo aplico el enfoque de género en una evaluación?", "¿Basta con separar los datos por sexo?"]
respuesta: "Se pregunta qué cambió para mujeres y para hombres, quién decide y quién carga con el trabajo. Un promedio bueno puede esconder que un grupo perdió."
formula: |
  $$\n{1}{\bar\tau}=w\,\n{2}{\tau_M}+(1-w)\,\n{3}{\tau_H}$$
  1 abajo | lo que sale en el informe
  2 arriba | efecto en las mujeres
  3 abajo | efecto en los hombres
  lee | el efecto promedio es el de las mujeres por su parte, más el de los hombres por la suya.
figura: enfoque-genero
confunde:
  - [efectos-grupo, "Esa dice cómo probar que dos grupos responden distinto. Esta dice qué preguntar para no pasar por alto a uno."]
  - [empoderamiento, "**\"El 60 % de participantes son mujeres, así que tiene enfoque de género.\"** Es falso. Dice quién asistió. La otra ficha mide cuánto decide una mujer sobre su propia vida."]
---
## La idea
Un proyecto de riego sube el ingreso de las familias en 100 soles al mes. Al separar los datos se ve que el ingreso que manejan los hombres subió 220 y el de las mujeres bajó 20. El riego se llevó el huerto donde ellas sembraban para vender.

La cuenta que lo escondió, con $w$ como la parte de mujeres, aquí la mitad:
:::anota
$$\n{1}{0.5}\cdot(\n{2}{-20})+0.5\cdot\n{3}{220}=100$$
1 arriba | la mitad son mujeres
2 abajo | ellas pierden
3 abajo | ellos ganan
:::

Separar por sexo es el primer paso. El enfoque de género pregunta además **por qué** salió así:

| En cada etapa | Qué se hace |
|:--|:--|
| Preguntas | ¿Quién participó, quién decidió, quién ganó y quién cargó con más trabajo? |
| Indicadores | Además del ingreso: horas de trabajo, quién decide el gasto, seguridad |
| Muestra | Bastantes mujeres y hombres para leer cada resultado por separado |
| Entrevista | A cada uno a solas, en horario y lugar que le sirvan, con una encuestadora si hace falta |
| Análisis | Cada resultado por sexo, y con otra característica que pese, como edad o lengua |
| Informe | Lo que cambió para cada uno, también lo que nadie esperaba |

**A quién se entrevista.** Si se busca "al jefe del hogar", contestan sobre todo hombres. Y si una mujer responde con el marido al lado, responde otra cosa.

## Un ejemplo resuelto
Un programa de crédito para bodegas, con 300 mujeres y 300 hombres. Cifras inventadas, frente a un grupo sin crédito:

| Resultado | Mujeres | Hombres |
|:--|--:|--:|
| Ganancia al mes, en soles | +60 | +180 |
| Horas de trabajo a la semana, con la casa | +9 | +2 |
| Decide sola o solo en qué gastar | +1 punto | +2 puntos |

El promedio dice +120 soles. Leído por separado, ellas ganaron un tercio de lo que ganaron ellos y trabajan nueve horas más.

Se preguntó por qué. Ellas atienden la bodega con los hijos al lado y cierran a mediodía para cocinar. **La recomendación no es más crédito**, es un horario de cuidado cerca del mercado.

## Problemas
### Recomponer el promedio
En un programa el 40 % son mujeres. Su ingreso subió 10 soles y el de los hombres, 60. ¿Cuánto subió el ingreso promedio?
:::respuesta 40
Correcto.
:::
:::si 35
Promediaste los dos números como si fueran mitad y mitad.
:::
:::si 30
Cruzaste los pesos: el 40 % va con las mujeres.
:::
:::pista
$0.4\cdot10+0.6\cdot60$.
:::
:::solución
$4+36=40$.
:::
### Quién llegó al programa
Podían inscribirse 400 mujeres y 300 hombres. Se inscribieron 120 mujeres y 180 hombres. ¿Cuántos puntos menor fue la parte de mujeres que se inscribió?
:::respuesta 30
Correcto: 30 % de ellas y 60 % de ellos.
:::
:::si 60
Son 60 personas menos. La pregunta es sobre la parte de cada grupo.
:::
:::si 20
Comparaste la composición de los inscritos, 40 % y 60 %. Faltó ver cuántas podían inscribirse.
:::
:::pista
Divide cada número entre quienes podían inscribirse.
:::
:::solución
$180/300-120/400=0.60-0.30=0.30$.
:::
### La muestra
Una encuesta de 400 hogares entrevista "al jefe del hogar" sobre el uso del crédito. ¿Qué cambio hace más diferencia?
:::opciones
- Entrevistar por separado a la mujer y al hombre que toman decisiones en el hogar :: Correcto. Se oyen las dos versiones, y donde difieren hay un hallazgo.
- Agregar la pregunta "sexo del jefe del hogar" :: Solo clasifica a quien contestó. La otra voz sigue sin estar.
- Subir la muestra a 800 hogares :: Más respuestas de la misma persona.
:::
:::pista
¿Quién falta en la conversación?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Una diferencia puede ser azar.** Para comparar dos efectos hace falta una muestra mucho más grande que para medir uno: ve [[efectos-grupo|efectos distintos por grupo]].
- **Mujeres y hombres no son dos bloques.** Una mujer joven de ciudad y una mayor del campo pueden estar más lejos entre sí.
- **Algunas preguntas ponen en riesgo.** Preguntar por violencia sin preparación hace daño: ve [[violencia-encuesta|encuestas sobre violencia]].

## Para el informe
:::anota
"El crédito subió la ganancia {1:60 soles en las mujeres y 180 en los hombres}. {2:Ellas trabajan nueve horas más por semana}, porque atienden la bodega y la casa. {3:Recomendamos un servicio de cuidado cerca del mercado}."
1 arriba | dos números en lugar de uno
2 abajo | el costo que el ingreso no muestra
3 abajo | ataca la causa
:::

## Dónde leerlo
- Naciones Unidas contra la Droga y el Delito, <a href="https://unodc.org/documents/evaluation/HumanRights-GenderEquality/Guidance_Note_for_Evaluators_Gender-responsive_Evaluations.pdf" target="_blank" rel="noreferrer">guía para evaluaciones con enfoque de género</a>, en inglés. Trae preguntas por criterio y una lista de revisión.
