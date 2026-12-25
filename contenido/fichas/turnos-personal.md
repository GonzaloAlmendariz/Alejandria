---
en: staff scheduling, shift scheduling
simbolos: []
alias: [turnos de personal, horarios, shift scheduling, rol de turnos, cuadro de turnos, dotación, nurse scheduling, personal por día]
preguntas: ["¿Cuántas personas necesito para cubrir la semana?", "¿Cómo armo los turnos sin contratar de más?"]
respuesta: "Se cuentan los turnos que hay que cubrir y se dividen entre los que trabaja cada persona. Ese es el mínimo, y el día más cargado puede pedir más."
confunde:
  - [carga-trabajo, "Calcula cuántas personas pide la cantidad de atenciones. Aquí se acomodan en días y descansos."]
  - [colas, "Dice cuántas personas hacen falta en un momento para que no se forme cola."]
---
## La idea
Un servicio abre todos los días, pero cada persona descansa dos. Cada día pide una cantidad distinta de gente. **¿Cuál es el menor equipo que cubre todo?**

**Hay dos pisos que ningún horario puede bajar:**

1. Los turnos de la semana entre los que hace cada uno, redondeado hacia arriba.
1. Lo que pide el día más cargado.

:::anota
$$\frac{\n{1}{\text{turnos por cubrir}}}{\n{2}{\text{turnos por persona}}}$$
1 arriba | suma de los siete días
2 abajo | cinco, si descansa dos
:::

A veces los descansos seguidos impiden llegar al piso. Un programa prueba cuántas personas empiezan su semana cada día.

**Después viene lo que la cuenta no trae:** feriados, vacaciones, enfermedad y pedidos de cada persona. Se agrega gente para eso, o se acepta que algún día falte.

## Un ejemplo resuelto
Un centro de atención inventado. Cada persona trabaja cinco días seguidos y descansa dos.

| | Lu | Ma | Mi | Ju | Vi | Sá | Do |
|:--|--:|--:|--:|--:|--:|--:|--:|
| **Pide** | 6 | 5 | 5 | 6 | 8 | 9 | 7 |
| Empiezan ese día | 1 | 2 | 0 | 5 | 0 | 2 | 0 |
| Trabajan | 8 | 5 | 5 | 8 | 8 | 9 | 7 |

:::anota
$$\frac{\n{1}{46}}{\n{2}{5}}=9.2\;\Rightarrow\;\n{3}{10}$$
1 arriba | turnos pedidos
2 abajo | turnos por persona
3 arriba | no hay dos décimos de persona
:::
El piso es 10 y existe un horario que lo logra. Son 50 turnos: sobran 4, dos el lunes y dos el jueves.

Si todos descansaran sábado y domingo, no habría nadie los días de más público.

## Problemas
### Equipo mínimo
Un local necesita 63 turnos por semana y cada persona hace 5. ¿Cuál es el menor equipo posible según los turnos?
:::respuesta 13 0.001 personas
Correcto.
:::
:::si 12.6
Falta redondear. Con 12 personas quedarían 3 turnos sin cubrir.
:::
:::si 9
Dividiste entre los siete días. Cada persona trabaja cinco.
:::
:::pista
Divide y redondea hacia arriba.
:::
:::solución
$63/5=12.6$, así que 13.
:::
### Atención día y noche
Un puesto de salud necesita 2 personas en cada uno de sus 3 turnos, los siete días. Cada persona hace 6 turnos por semana. ¿Cuántas personas hacen falta como mínimo?
:::respuesta 7 0.001 personas
Correcto. Son 42 turnos. No queda nadie de reemplazo.
:::
:::si 6
Es la gente de un solo día. Nadie descansaría.
:::
:::pista
Cuenta los turnos de toda la semana.
:::
:::solución
$2\cdot3\cdot7=42$ y $42/6=7$.
:::
### Día de feria
Un mercado pide 2 personas de lunes a viernes y el domingo, y 12 el sábado. Cada una hace 5 turnos. ¿Cuántas personas hacen falta para el sábado?
:::opciones
- 12, porque ese día las pide todas a la vez :: Correcto. Los demás días sobraría gente. Conviene contratar solo por ese día.
- 5, porque son 24 turnos entre 5 :: Alcanza para la suma de la semana, pero el sábado solo habría 5.
- 4, el promedio por día redondeado :: El sábado faltarían 8.
:::
:::pista
Mira los dos pisos.
:::
:::solución
El piso por turnos es 5 y el del sábado, 12. Manda el mayor. Un equipo fijo de 12 tendría casi siempre gente de más.
:::

## Cuándo no vale
- **La demanda cambia dentro del día.** Hay que hacer la cuenta por horas.
- **La ley fija descansos y máximos.** Son límites que se agregan antes de calcular.
- **La gente renuncia por el horario.** Un cuadro sin turnos de sobra, pero que nadie quiere, sale caro: [[rotacion-personal]].

## En R
```r
library(lpSolve)
pide <- c(6, 5, 5, 6, 8, 9, 7)
cubre <- sapply(1:7, function(d) { x <- rep(0, 7); x[(d + 0:4 - 1) %% 7 + 1] <- 1; x })
r <- lp("min", rep(1, 7), cubre, ">=", pide, all.int = TRUE)
r$objval                                       # 10 personas
drop(cubre %*% r$solution) - pide              # nadie falta; sobran 4 turnos
```

## Para el informe
"Con cinco días de trabajo y dos de descanso seguidos, hacen falta al menos 10 personas para cubrir los 46 turnos de la semana. El cálculo no incluye reemplazos por vacaciones ni enfermedad."

## Dónde leerlo
La <a href="https://developers.google.com/optimization/scheduling/employee_scheduling" target="_blank" rel="noreferrer">guía de OR-Tools</a> arma el horario de un grupo de enfermeras y luego agrega los pedidos de cada una. En inglés.
