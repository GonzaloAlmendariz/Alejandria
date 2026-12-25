---
en: back check, field quality control
simbolos: [k, p]
alias: [supervisión de campo, revisita, back-check, reentrevista, control de calidad, auditoría de campo, verificación, acompañamiento, spot check]
preguntas: ["¿Cuántas entrevistas reviso?", "¿Qué se pregunta en una revisita?", "¿Cómo superviso al equipo de campo?"]
respuesta: "Es volver a una parte de los hogares para comprobar que la entrevista ocurrió y que se anotó bien. Se decide cuántas revisar por encuestador."
formula: |
  $$P(\text{detectar})=1-\n{1}{(1-\n{2}{p})}^{\n{3}{k}}$$
  1 abajo | que una revisada esté bien
  2 arriba | qué parte de sus entrevistas tiene el problema
  3 arriba | cuántas le revisas a esa persona
  lee | uno menos la probabilidad de que todas las revisadas salgan bien.
figura: supervision
confunde:
  - [fiabilidad, "**\"Si la respuesta cambió, el encuestador mintió.\"** Es falso para opiniones y cantidades, que cambian de un día a otro. Por eso se comparan primero datos que no cambian, como la edad o cuántos viven en la casa."]
---
## La idea
La supervisión tiene tres herramientas y cada una ve algo distinto:

- **Acompañar** la entrevista: ve cómo se pregunta. Sirve para capacitar, sobre todo los primeros días.
- **Revisar la base cada noche:** duraciones, horas, "No sabe", saltos y coordenadas.
- **Volver a la casa** (*back check*): comprueba que la entrevista ocurrió. La hace otra persona.

**Qué se pregunta en la revisita.** De 5 a 10 minutos, con preguntas de tres clases:

| Clase | Ejemplo | Si no coincide |
|:--|:--|:--|
| 1. No cambian | Edad, estudios, número de cuartos | Problema de la entrevista. Más de 10 % es una alerta |
| 2. Difíciles de aplicar | Lista de personas del hogar | Falta capacitar |
| 3. Que interesan al estudio | Gasto de la semana | Mide qué tan estable es la respuesta |

**Cuántas.** Las guías de J-PAL y del World Bank piden de 10 a 20 % del total, y al menos una por cada encuestador. Conviene **adelantarlas**: una falla vista el tercer día se corrige; al final, solo se cuenta.

El porcentaje solo no alcanza. Lo que decide si ves un problema es **cuántas le tocan a cada persona**. Con el 10 % de 60 son 6. Con el 10 % de 20, solo 2.

## Un ejemplo resuelto
Una encuestadora hizo 60 entrevistas. Le revisas 6. Si el 20 % de las suyas tuviera un problema, ¿lo verías?
:::anota
$$1-\n{1}{0.8^6}=\n{2}{0.74}$$
1 arriba | que las seis salgan bien
2 abajo | la ves tres de cada cuatro veces
:::

Con 2 revisadas la probabilidad baja a 36 %, y con 12 sube a 93 %.

**Un reparto mejor con las mismas revisitas:** dos por persona al inicio, y las demás donde la base muestre algo raro. Las que se eligen por sospecha encuentran más, y las elegidas al azar dicen qué tan extendido está. Se anotan por separado.

## Problemas
### Probabilidad de ver el problema
A cada encuestador le revisas 4 entrevistas. Si una de cada cuatro de las suyas tuviera un problema, ¿con qué probabilidad lo verías, en %?
:::respuesta 68.4 %
Correcto. Una de cada tres veces se te escaparía.
:::
:::si 100
Multiplicaste 4 por 25 %. Las cuatro revisadas pueden salir bien.
:::
:::si 31.6
Esa es la probabilidad de no ver nada.
:::
:::pista
¿Con qué probabilidad salen bien las cuatro?
:::
:::solución
$$1-0.75^4=1-0.316=0.684$$
:::
### Respuesta distinta
En la revisita, la persona dice que gastó 80 soles en la semana. En la entrevista había dicho 65. La edad y el número de hijos coinciden. ¿Qué concluyes?
:::opciones
- Que la entrevista ocurrió y el gasto se recuerda con error :: Correcto. Si pasa en muchas casas, dice que esa pregunta es poco estable.
- Que hay que anular la entrevista :: Los datos que no cambian coinciden. No hay motivo para dudar de que ocurrió.
- Que hay que corregir la base con 80 soles :: La segunda respuesta no es más cierta que la primera. La original se queda.
:::
:::pista
¿De qué clase es cada pregunta?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La fórmula supone que elegiste al azar** entre las entrevistas de esa persona. Si el encuestador sabe cuáles se revisan, no sirve.
- **Supone que al revisar una mala siempre lo notas.** Si solo lo notas la mitad de las veces, se usa $p/2$.
- **Una revisita por teléfono** cuesta menos y pierde a quien no tiene teléfono, o a quien dio un número falso. No contestar no prueba nada.
- **Quien revisa también puede inventar.** Una comisión de la AAPOR recomienda que no lo haga el supervisor directo.

## En R
```r
ver <- function(k, p) 1 - (1 - p)^k
round(ver(c(2, 6, 12), .20), 2)          # 0.36 0.74 0.93
ceiling(log(.10) / log(1 - .20))         # 11 revisitas para verlo 9 de cada 10 veces
```

## Para el informe
:::anota
"Se volvió a {1:184 hogares, el 15 %, con al menos seis por encuestador}. La edad y el tamaño del hogar coincidieron en {2:el 96 % de los casos}."
1 arriba | total y por persona
2 abajo | preguntas que no cambian
:::

## Dónde leerlo
- @lohr(16.5) ubica la supervisión dentro de la calidad de toda la encuesta.
- <a href="https://dimewiki.worldbank.org/Back_Checks" target="_blank" rel="noreferrer">DIME Wiki, Back Checks</a> y <a href="https://www.povertyactionlab.org/resource/data-quality-checks" target="_blank" rel="noreferrer">J-PAL, Data quality checks</a>, abiertos y en inglés.
