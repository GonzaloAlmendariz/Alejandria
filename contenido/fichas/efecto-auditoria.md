---
en: effect of audits on corruption
simbolos: ["G", "d", "A"]
alias: [efecto de una auditoría, auditorías por sorteo, audit experiment, control de obras, reducir la corrupción, caminos de Indonesia]
preguntas: ["¿Sirve auditar?", "¿Cuánto dinero recupera una auditoría?"]
respuesta: "Se elige por sorteo a quién se audita y se compara lo que falta. La ganancia es lo que se dejó de perder menos el costo de auditar."
formula: |
  $$\text{ganancia}=\n{1}{G}\cdot\n{2}{d}-\n{3}{A}$$
  1 abajo | lo que se gastará en la obra
  2 arriba | parte que deja de perderse
  3 abajo | costo de auditar
  lee | la ganancia es el gasto por la parte que deja de perderse, menos el costo de la auditoría.
figura: efecto-auditoria
confunde:
  - [supervision, "Revisa el trabajo de los encuestadores mientras se hace. Aquí se mide si avisar de una auditoría cambia lo que se gasta."]
---
## La idea
Si se audita donde hay sospechas, las obras auditadas saldrán peores que las demás. **La auditoría parecerá empeorar todo.** Para saber si sirve hay que sortear.

Benjamin Olken lo hizo en 608 pueblos de Indonesia que iban a construir un camino. A unos se les avisó que serían auditados con seguridad. En el resto la probabilidad siguió cerca de 4 %.

Después calculó lo que faltaba. Ingenieros sacaron muestras del camino, estimaron cuánto material había y lo compararon con lo cobrado. Es la diferencia entre lo que se informó y lo que se encontró. **Sin aviso faltaba cerca de 28 %. Con aviso, unos 8 puntos menos.**

Invitar a más vecinos a la reunión de cuentas casi no cambió el total. Y donde hubo auditoría **se contrató a más parientes de las autoridades,** algo que el auditor no miraba.

## Un ejemplo resuelto
Una obra de 500 mil soles, con el efecto de Indonesia redondeado a 8 puntos y una auditoría que cuesta 15 mil. El costo es inventado:
:::anota
$$\n{1}{500}\cdot\n{2}{0.08}-\n{3}{15}=25$$
1 abajo | miles de soles de la obra
2 arriba | lo que deja de perderse
3 abajo | lo que cuesta auditar
:::
Se ganan 25 mil soles. En una obra de 100 mil se dejarían de perder 8 mil y la auditoría costaría 15: **ahí conviene sortear algunas** en lugar de auditar todas.

En Brasil el gobierno sorteaba municipios. Los que ya habían sido auditados tuvieron después 8 % menos corrupción que los auditados por primera vez. Ojo con las unidades: **allá son 8 de cada 100 irregularidades. En Indonesia son 8 puntos del gasto.**

## Problemas
### Desde qué monto
Auditar cuesta 12 mil soles y evita que se pierda 8 % de la obra. ¿Desde qué monto de obra se paga, en miles de soles?
:::respuesta 150
Correcto.
:::
:::si 0.96
Multiplicaste. Se busca el monto cuyo 8 % es 12.
:::
:::pista
¿El 8 % de cuánto es 12?
:::
:::solución
$12/0.08=150$.
:::
### Puntos y porcentaje
Sin auditoría faltaba 28 % del gasto y con ella, 20 %. ¿En qué porcentaje se redujo lo que faltaba? Redondea al entero.
:::respuesta 29
Correcto.
:::
:::si 8
Son los puntos de diferencia. Se pide qué parte de lo que faltaba se evitó.
:::
:::si 40
Dividiste entre lo que faltaba con auditoría.
:::
:::pista
La diferencia, entre lo que faltaba al inicio.
:::
:::solución
$8/28=29\,\%$.
:::
### Lo que no se mira
Después de las auditorías faltó menos material y se contrató a más parientes. ¿Qué enseña?
:::opciones
- Que hay que medir también lo que el auditor no revisa :: Correcto. Parte del problema se mudó.
- Que auditar no sirve :: El camino quedó con más material. Eso es real.
- Que contratar parientes es la nueva corrupción :: Puede ser gente que trabajó bien. Hay que mirarlo aparte.
:::
:::pista
¿Qué podían cambiar las autoridades sin que se notara?
:::
:::solución
La primera. Se anota antes a dónde podría irse el problema, y se mide.
:::

## Cuándo no vale
- **Si el auditor también cobra.** El efecto depende de que un informe tenga consecuencias.
- **Si se avisa y no se cumple.** La segunda vez nadie cree.
- **Llevar el 8 a otro país.** El efecto es de caminos rurales en Java. Sirve como punto de partida y no como pronóstico.

## Para el informe
:::anota
"Si aquí la auditoría evitara {1:la mitad de lo que evitó en Indonesia, 4 puntos}, {2:se pagaría en obras de más de 375 mil soles}."
1 arriba | una hipótesis prudente, dicha
2 abajo | para qué obras alcanza
:::

## Dónde leerlo
- Olken (2007), <a href="https://nber.org/system/files/working_papers/w11753/w11753.pdf" target="_blank" rel="noreferrer">Monitoring Corruption</a>, en inglés. Se leyó la versión de trabajo. El efecto en el camino solo fue de 8.5 puntos, con un valor p de 0.058. El 28 es una diferencia de logaritmos, parecida a un porcentaje.
- Avis, Ferraz y Finan (2018), <a href="https://nber.org/system/files/working_papers/w22443/w22443.pdf" target="_blank" rel="noreferrer">Do Government Audits Reduce Corruption?</a>, en inglés. El caso de Brasil.
