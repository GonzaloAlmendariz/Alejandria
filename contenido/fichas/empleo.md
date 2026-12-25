---
en: labour force, unemployment rate
simbolos: [PEA, PET]
alias: [desempleo, tasa de desempleo, desocupación, pea, pet, población económicamente activa, subempleo, tasa de actividad, epen, fuerza de trabajo, unemployment, inactivos, desalentados]
preguntas: ["¿Cómo se calcula el desempleo?", "¿Por qué el desempleo es bajo si hay tanta gente sin trabajo?", "¿Quién cuenta como ocupado?"]
respuesta: "Son las cuentas de quién trabaja, quién busca y quién está fuera. El desempleo se divide entre quienes trabajan o buscan, y no entre toda la población."
formula: |
  $$\text{desempleo}=\frac{\n{1}{D}}{\n{2}{O}+\n{3}{D}}$$
  1 arriba | no trabaja, está disponible y busca
  2 abajo | trabajó al menos una hora esa semana
  3 arriba | los mismos de arriba; quien no busca no está
  lee | quienes buscan trabajo entre quienes trabajan o lo buscan.
figura: empleo
confunde:
  - [indicadores, "**\"Si baja el desempleo, hay más trabajo.\"** Es falso como regla. También baja cuando la gente se cansa de buscar. Por eso se mira junto con la tasa de ocupación, que divide entre todas las personas en edad de trabajar."]
---
## La idea
Se toma a las personas en edad de trabajar (**PET**, de 14 años o más en el Perú) y se pregunta por la semana anterior. Cada una cae en un solo grupo:

| Grupo | Quién es |
|:--|:--|
| Ocupada, $O$ | Trabajó al menos una hora a cambio de pago o ganancia, o tiene un empleo del que faltó |
| Desocupada, $D$ | No trabajó, está disponible y buscó trabajo |
| Fuera de la fuerza de trabajo | Lo demás: estudia, cuida, está jubilada, o quiere trabajar y ya no busca |

Las dos primeras forman la **PEA**. De ahí salen tres tasas con dos denominadores distintos:

- **Actividad:** PEA entre PET.
- **Ocupación:** ocupadas entre PET.
- **Desempleo:** desocupadas entre **PEA**.

**Una hora es muy poco, y es a propósito.** Así todo trabajo cuenta en la producción del país. El problema de trabajar poco o ganar poco se mide aparte, con el **subempleo**: por horas, si trabaja menos de 35 y quiere y puede más; por ingresos, si trabaja 35 o más y gana menos que un mínimo de referencia.

En países con poco seguro de desempleo casi nadie puede pasar meses solo buscando. **La tasa de desempleo sale baja y el subempleo, alto.**

## Un ejemplo resuelto
En una ciudad inventada, de 1000 personas de 14 años o más, 620 trabajan, 40 buscan y 340 están fuera.

- Actividad: $660/1000=66\,\%$. Ocupación: $620/1000=62\,\%$.
- Desempleo: $40/660=6.1\,\%$.

Al año siguiente nadie consigue trabajo y 20 personas dejan de buscar:
:::anota
$$\frac{40-\n{1}{20}}{660-\n{2}{20}}=\n{3}{3.1\,\%}$$
1 arriba | dejaron de buscar
2 abajo | salieron también de la PEA
3 arriba | la mitad, sin un solo empleo nuevo
:::
La ocupación sigue en 62 %. **Esa es la que muestra que nada mejoró.**

## Problemas
### Tasa de desempleo
De 2000 personas de 14 años o más, 1100 trabajan, 100 buscan trabajo y 800 no trabajan ni buscan. ¿Cuál es la tasa de desempleo?
:::respuesta 8.33 % 0.05
Correcto.
:::
:::si 5
Dividiste entre las 2000. Quienes no buscan no entran en esta tasa.
:::
:::si 9.09
Dividiste entre las que trabajan. El total es de quienes trabajan y quienes buscan.
:::
:::si 45
Contaste como desempleadas a todas las que no trabajan. 800 no están buscando.
:::
:::pista
¿Cuántas personas forman la PEA?
:::
:::solución
$$\frac{100}{1100+100}=\frac{100}{1200}=8.33\,\%$$
:::
### Dos horas de trabajo en la semana
Una mujer vendió comida dos horas el sábado y pasó el resto de la semana buscando un empleo fijo. ¿Cómo se clasifica?
:::opciones
- Ocupada, y con subempleo por horas si quiere y puede trabajar más :: Correcto. Trabajó más de una hora con ganancia. Que busque otro empleo no la saca del grupo.
- Desocupada, porque está buscando :: Para estar desocupada no tiene que haber trabajado ni una hora.
- Fuera de la fuerza de trabajo, porque dos horas no cuentan :: Desde una hora cuenta.
:::
:::pista
La pregunta que manda es si trabajó al menos una hora.
:::
:::solución
La primera.
:::
### Personas que quieren trabajar y no buscan
Hay 600 ocupadas, 40 desocupadas y 80 que quieren trabajar, están disponibles y no buscaron. ¿Qué porcentaje sale si se cuenta a las 80, arriba y abajo?
:::respuesta 16.67 % 0.05
Correcto.
:::
:::si 6.25
Esa es la tasa de desempleo usual, sin las 80.
:::
:::si 18.75
Las sumaste solo arriba. También entran en el total.
:::
:::pista
Arriba van $40+80$.
:::
:::solución
$$\frac{40+80}{600+40+80}=\frac{120}{720}=16.67\,\%$$
:::

## Cuándo no vale
- **"Tasa de ocupación" tiene dos usos.** La OIT divide entre la PET. En algunos cuadros del INEI, el porcentaje de ocupados se calcula sobre la PEA y sale cerca de 95 %. Se mira el denominador antes de comparar.
- **Trabajo familiar sin pago:** en el Perú cuenta como ocupación desde 15 horas a la semana. Otros países usan otro corte.
- **La norma internacional cambió en 2013.** El trabajo para el propio consumo dejó de contar como ocupación. Una serie que cruza ese cambio puede tener un salto que no ocurrió.
- **El empleo informal es otra pregunta:** cruza a las personas ocupadas con sus derechos y con el registro de la empresa.
- **Es una foto de una semana.** No dice cuántas personas pierden el empleo en un año. Para eso se cuenta por tiempo: [[incidencia|tasa de incidencia]].

## En R
```r
O <- 620; D <- 40; PET <- 1000
round(100 * c(actividad = (O + D) / PET, ocupacion = O / PET, desempleo = D / (O + D)), 1)   # 66.0 62.0 6.1
```

## Para el informe
:::anota
"El desempleo fue de {1:5.0 % de la PEA}, con un intervalo de {2:4.4 a 5.6}."
1 arriba | el denominador va escrito
2 abajo | es una encuesta, y tiene margen
:::
Esa cifra es de Lima Metropolitana, de marzo a mayo de 2026, publicada por el INEI.

## Dónde leerlo
- <a href="https://cdn.www.gob.pe/uploads/document/file/3028174/8528-ficha-tecnica-2026.pdf" target="_blank" rel="noreferrer">INEI, ficha técnica de la EPEN 2026</a>, abierta. Es la encuesta de empleo: 142 980 viviendas al año.
- <a href="https://ilostat.ilo.org/es/methods/concepts-and-definitions/work-statistics-in-the-21st-century-improved-visibility-of-all-work/" target="_blank" rel="noreferrer">OIT, estadísticas del trabajo en el siglo XXI</a>, abierto. Explica el cambio de 2013.
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/metodologias/empleo01.pdf" target="_blank" rel="noreferrer">INEI, metodología de los niveles de empleo</a>, abierto. Es del año 2000: define bien el subempleo y sus montos ya no valen.
