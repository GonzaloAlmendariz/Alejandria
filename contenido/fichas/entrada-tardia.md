---
en: left truncation, delayed entry
simbolos: []
alias: [truncamiento por la izquierda, left truncation, delayed entry, entrada tardía, cohorte prevalente, prevalent cohort, padrón de activos]
preguntas: ["¿Puedo medir la permanencia con el padrón de los que están activos?", "Algunos entraron al estudio cuando ya llevaban meses. ¿Cómo los cuento?"]
respuesta: "Quien salió antes de que empezara el registro no aparece. Cada persona cuenta solo desde que se la empezó a observar, no desde que ingresó al programa."
formula: |
  $$\n{1}{\frac{60}{100}}\cdot\n{2}{\frac{30}{60}}=30\,\%$$
  1 arriba | siguen a los tres meses, y el padrón no lo ve
  2 abajo | lo que muestra el padrón
  lee | sesenta de cien, por treinta de sesenta, es treinta por ciento.
figura: entrada-tardia
confunde:
  - [supervivencia, "Allí falta saber cuándo termina alguien. Aquí falta la gente que terminó antes de que se empezara a mirar."]
  - [solo-quedan, "Es el mismo problema en cualquier resultado. Esta ficha lo corrige cuando se mide una duración."]
---
## La idea
Se quiere saber cuánto permanece la gente en un programa. Se toma el padrón de activos y se los sigue. **El padrón ya perdió a los que duraron poco,** y nadie avisa que faltan.

De cada 100 que ingresan, 40 se van en los primeros tres meses. El registro empieza en el tercer mes, con 60. Al año quedan 30.
- Con el padrón: 30 de 60. Parece que se queda la mitad.
- En verdad: 30 de 100.

**La corrección:** una persona cuenta en un mes solo si ya se la estaba observando.
:::anota
$$\text{cuentan en el mes }t:\quad\n{1}{\text{entró a la vista antes de }t}\;\text{ y }\;\n{2}{\text{no ha salido}}$$
1 arriba | es la condición nueva
2 abajo | la de siempre
:::

Eso exige saber dos fechas: cuándo ingresó al programa y cuándo se la empezó a observar.

## Un ejemplo resuelto
Seis personas. El tiempo se cuenta desde que cada una ingresó al programa. Son datos inventados.

| | Se la observa desde el mes | Hasta el mes | ¿Salió? |
|:--|--:|--:|:--|
| 1 | 0 | 2 | sí |
| 2 | 0 | 7 | sí |
| 3 | 3 | 5 | sí |
| 4 | 4 | 10 | no |
| 5 | 0 | 10 | no |
| 6 | 6 | 8 | sí |

| Mes con salida | En observación | Parte que sigue |
|--:|--:|--:|
| 2 | 3 | 2/3 |
| 5 | 4 | 3/4 |
| 7 | 4 | 3/4 |
| 8 | 3 | 2/3 |

:::anota
$$\frac{\n{1}{2}}{3}\cdot\frac34\cdot\frac34\cdot\frac23=\n{2}{25\,\%}$$
1 arriba | en el mes 2 solo se veía a tres
2 abajo | siguen a los 10 meses
:::

Si se cuenta a los seis desde el comienzo sale 33 %. A la persona 4 no se la pudo ver salir en el mes 2: si hubiera salido, no estaría en la base.

## Problemas
### Permanencia real
Ingresan 200 personas y 50 se van el primer mes. El registro empieza con las 150 que quedan. Al año siguen 90. ¿Qué porcentaje de los que ingresaron sigue al año?
:::respuesta 45 0.1 %
Correcto.
:::
:::si 60
Ese es el del registro: 90 de 150. Faltan los que se fueron antes.
:::
:::pista
$0.75\cdot0.60$, o 90 entre los que ingresaron.
:::
:::solución
$90/200=0.45$.
:::
### Personas en observación
A cuatro personas se las observó del mes 0 al 6, del 2 al 9, del 5 al 12 y del 7 al 10. ¿Cuántas cuentan en una salida del mes 6?
:::respuesta 3 0
Correcto.
:::
:::si 4
La cuarta entró a la vista en el mes 7. En el 6 todavía no se la observaba.
:::
:::si 2
La primera salió justo en el mes 6: ese mes todavía cuenta.
:::
:::pista
Entró antes del 6 y no había salido antes del 6.
:::
:::solución
Cuentan las tres primeras.
:::
### Embarazos en un estudio
Un estudio inscribe gestantes en su primer control, casi siempre en el tercer mes. Informa que se pierde el 4 % de los embarazos. ¿Qué se puede decir?
:::opciones
- Que es el riesgo después del tercer mes, no el del embarazo completo :: Correcto. Las pérdidas tempranas ocurrieron antes del primer control.
- Que es el riesgo del embarazo completo :: Faltan quienes lo perdieron antes de inscribirse.
- Que el estudio no sirve :: Sirve para lo que pasa desde la inscripción, si se dice así.
:::
:::pista
¿Quién no llegó a inscribirse?
:::
:::solución
Ninguna cuenta recupera lo que nadie vio. Si todas entran en el tercer mes, la curva solo puede empezar ahí.
:::

## Cuándo no vale
- **Si nadie fue visto desde el comienzo,** la primera parte de la curva no se puede estimar. Se informa "entre quienes llegaron al tercer mes".
- **Si al comienzo se ve a dos o tres personas,** una salida temprana mueve toda la curva.
- **Si la fecha de entrada a la vista depende de cómo le iba,** la corrección no alcanza. Pasa si se registra a los que piden ayuda.

## En R
```r
library(survival)
entra <- c(0, 0, 3, 4, 0, 6); hasta <- c(2, 7, 5, 10, 10, 8); sale <- c(1, 1, 1, 0, 0, 1)
round(min(survfit(Surv(entra, hasta, sale) ~ 1)$surv), 2)   # 0.25
round(min(survfit(Surv(hasta, sale) ~ 1)$surv), 2)          # 0.33, sin corregir
```

## Para el informe
"El registro empezó en el tercer mes, cuando ya se habían ido 40 de cada 100. La permanencia al año es de 30 % de quienes ingresaron, y de 50 % de quienes llegaron al tercer mes."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6151356" target="_blank" rel="noreferrer">artículo sobre estudios de embarazo</a> muestra cuándo este problema cambia el resultado y cómo se arma bien la cuenta. En inglés.
