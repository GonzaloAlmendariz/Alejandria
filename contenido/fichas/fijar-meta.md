---
en: target setting
simbolos: ["b", "r", "t"]
alias: [fijar una meta, metas, línea de base y meta, target, target setting, programación de metas, meta alcanzable, meta anual]
preguntas: ["¿Qué meta le pongo a un indicador?", "¿Cómo sé si una meta es alcanzable?", "¿Se cumplió la meta si faltó un punto?"]
respuesta: "Es donde se espera estar en una fecha. Parte del valor de hoy y le suma lo que se puede mejorar cada año con el dinero que hay."
formula: |
  $$\text{meta}=\n{1}{b}+\n{2}{r}\cdot\n{3}{t}$$
  1 abajo | el valor de hoy, medido
  2 arriba | lo que se puede mejorar por año
  3 abajo | los años que faltan
  lee | la meta es el valor de hoy más lo que se mejora cada año por el número de años.
figura: fijar-meta
confunde:
  - [indicadores, "El indicador dice qué se mide. La meta dice a cuánto debe llegar y cuándo. El mismo indicador puede tener metas distintas en dos distritos."]
  - [linea-base, "**\"Si se alcanzó la meta, el programa funcionó.\"** Es falso. Quizá el indicador ya venía subiendo solo. Para saberlo hace falta comparar con lo que habría pasado."]
---
## La idea
"Subir la vacunación a 95 %." Suena bien y no se sabe de dónde salió. Una meta se puede defender cuando responde cuatro preguntas:

1. **¿Dónde estamos?** Sin una medida de hoy no hay meta, hay un deseo.
1. **¿A dónde iríamos sin hacer nada nuevo?** Si ya sube 1 punto por año, una meta de 1 punto por año no pide nada.
1. **¿Cuánto lograron otros?** Lugares parecidos, con un programa parecido y un dinero parecido.
1. **¿Alcanza el dinero?** Si cada punto cuesta 200 mil soles y hay un millón, la meta no puede ser de diez puntos.

**Una meta al final y otras en el camino.** Las mejoras no suelen ser parejas: el primer año se contrata y se capacita, y casi nada se mueve. Se escribe cuánto se espera cada año.

**Medir también tiene error.** Si la meta es 61 % y una encuesta da 59 % con un margen de 5 puntos, no se sabe si se cumplió. Se decide antes cómo se juzgará.

## Un ejemplo resuelto
Hoy el 52 % de los niños tiene sus controles al día. En los últimos años subió 1 punto por año. Distritos parecidos, con visitas a las casas, subieron 3 por año. El plan es de tres años.
:::anota
$$\text{meta}=\n{1}{52}+\n{2}{3}\cdot3=61\,\%$$
1 abajo | la medida de hoy
2 arriba | lo que lograron otros con lo mismo
:::
Sin programa se llegaría a 55 %. La meta le pide al programa 6 puntos, no 9.

**¿Qué pasa si se cumple justo?** Con una encuesta de 400 niños, el error estándar es de 2.4 puntos. Si el valor verdadero es exactamente 61 %, la encuesta dará menos de 61 % la mitad de las veces. Un programa que logró lo prometido saldría reprobado por azar.

Por eso conviene escribir: "se considera cumplida si el intervalo de confianza incluye 61 %, y no lograda si todo el intervalo queda por debajo".

## Problemas
### Una meta a cuatro años
Hoy el indicador está en 40 %. Sube 2 puntos por año por sí solo. En lugares parecidos, un programa como este agregó 3 puntos por año a lo que ya subía. ¿Qué meta pones para dentro de 4 años, en porcentaje?
:::respuesta 60 %
Correcto: 8 puntos llegarían solos y 12 los pone el programa.
:::
:::si 52
Olvidaste lo que ya venía subiendo.
:::
:::si 48
Es a donde se llegaría sin programa.
:::
:::pista
¿Cuántos puntos por año en total?
:::
:::solución
$40+(2+3)\cdot4=60$.
:::
### Cumplida justo
Un programa logró **exactamente** su meta. Se comprueba con una encuesta por muestreo, y se declara cumplida solo si el resultado es igual o mayor que la meta. ¿Con qué probabilidad se declara cumplida, aproximadamente?
:::respuesta 0.5
Correcto. El resultado de una encuesta cae por debajo del valor verdadero la mitad de las veces.
:::
:::si 0.95
Es la confianza de un intervalo. Aquí se compara un solo número con la meta.
:::
:::si 1
Eso pasaría si se midiera a toda la población y sin error.
:::
:::pista
¿Dónde queda el centro de los resultados posibles?
:::
:::solución
La estimación se reparte alrededor del valor verdadero, que es la meta. La mitad queda debajo: 0.5.
:::
### Una meta heredada
Un convenio pide pasar de 30 a 80 % en un año. Distritos parecidos subieron, como mucho, 6 puntos por año. ¿Qué haces antes de firmar?
:::opciones
- Mostrar lo que lograron otros y proponer una meta para cada año :: Correcto. Cambia la conversación de querer a poder, con datos.
- Firmar y explicar después por qué no se llegó :: Todo lo que se logre parecerá un fracaso, aunque sea mucho.
- Cambiar el indicador por uno que ya esté en 80 % :: Cumple el papel y no dice nada del problema.
:::
:::pista
¿Con qué se compara para saber si 50 puntos son muchos?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Una meta de 100 %** casi nunca se cumple, y perseguir al último caso puede costar más que atender a cien nuevos.
- **Cerca del tope se avanza más lento.** Pasar de 90 a 95 % suele ser más difícil que de 50 a 55 %.
- **La misma meta para todos** castiga a quien parte de más abajo. Se fija el avance, o una meta por lugar.
- **Una meta con premio cambia la conducta:** ve [[trampas-meta|efectos de premiar una meta]].
- **Una meta puede quedar dentro de lo que el servicio varía por azar.** Entonces se cumple unos meses sí y otros no: [[meta-limites]].

## Para el informe
:::anota
"Se propone pasar {1:de 52 % (encuesta de 2026)} a 61 % en 2029: 53, 57 y 61. {2:Sin el programa se esperaría 55 %}. El ritmo es {3:el que lograron tres distritos parecidos}."
1 arriba | el valor de hoy, con su fuente
2 abajo | lo que no es mérito del programa
3 abajo | por qué es posible
:::

## Dónde leerlo
- Kusek y Rist, Banco Mundial, <a href="https://documents1.worldbank.org/curated/en/638011468766181874/pdf/A-handbook-for-development-practitioners-ten-steps-to-a-results-based-monitoring-and-evaluation-system.pdf" target="_blank" rel="noreferrer">Ten Steps to a Results-Based Monitoring and Evaluation System</a>, en inglés. El paso 5 trata las metas. Se leyó solo en parte.
