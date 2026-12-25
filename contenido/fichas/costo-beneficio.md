---
en: cost-benefit analysis, net present value
simbolos: [VAN, TIR, "B_t", "C_t", MVPF]
alias: [costo beneficio, costo-beneficio, análisis costo beneficio, VAN, valor actual neto, TIR, tasa interna de retorno, ratio beneficio costo, cost-benefit analysis, NPV, MVPF, valor marginal de los fondos públicos]
preguntas: ["¿Los beneficios del programa superan lo que costó?", "¿Cómo comparo una carretera con una posta de salud?"]
respuesta: "Convierte a dinero todos los costos y beneficios de un proyecto, los lleva a valor de hoy y los resta."
formula: |
  $$\text{VAN}=\sum_t\frac{\n{1}{B_t}-\n{2}{C_t}}{(1+\n{3}{r})^t}$$
  1 arriba | los beneficios del año $t$, en soles
  2 arriba | los costos de ese año
  3 abajo | la tasa de descuento
  lee | la suma, año por año, de beneficios menos costos, cada uno llevado a valor de hoy.
figura: costo-beneficio
confunde:
  - [costo-efectividad, "**\"El proyecto con mejor razón entre beneficio y costo es siempre el mejor.\"** Es falso. Un proyecto chico puede tener una razón muy alta y dejar poco beneficio en total. Si solo se puede hacer uno, se compara el valor actual neto."]
  - [valor-presente, "Es la herramienta para sumar años distintos. El valor actual neto la aplica a todos los flujos de un proyecto."]
---
## La idea
Una carretera ahorra horas de viaje. Una posta evita enfermedades. No se pueden comparar por "costo por resultado", porque los resultados son distintos. El **análisis de costo-beneficio** (*cost-benefit analysis*) los pone en la misma unidad, dinero, y pregunta si lo ganado supera lo gastado.

Tres formas de dar el resultado, con los mismos flujos:

- **Valor actual neto (VAN):** beneficios menos costos, en soles de hoy. Conviene si es mayor que cero.
- **Razón beneficio-costo:** beneficios entre costos, los dos en valor de hoy. Conviene si es mayor que 1.
- **Tasa interna de retorno (TIR):** la tasa con la que el VAN sería cero. Conviene si supera la tasa de descuento.

:::anota
$$\frac{\n{1}{\text{beneficios de hoy}}}{\n{2}{\text{costos de hoy}}}$$
1 arriba | todos los años, ya descontados
2 abajo | la inversión y la operación, ya descontadas
:::

## Un ejemplo resuelto
Un programa cuesta 1000 soles por persona hoy. Aumenta el ingreso en 300 soles al año durante 5 años.

| Tasa | Beneficios de hoy | VAN | Razón |
|---|---|---|---|
| 8 % | 1198 | 198 | 1.20 |
| 12 % | 1081 | 81 | 1.08 |
| 20 % | 897 | −103 | 0.90 |

El VAN cruza el cero cerca de 15.2 %: esa es la TIR. Con la tasa de 8 % el programa conviene. Si el ingreso extra durara solo 4 años, los beneficios serían 994 y ya no convendría. Ese supuesto pesa más que la tasa, y suele ser el que menos evidencia tiene.

### Quién gana y quién paga
El VAN suma soles de todas las personas como si valieran igual. Un proyecto puede tener VAN positivo y dejar peor a los más pobres. Conviene una tabla con lo que gana y pierde cada grupo: participantes, Estado y resto de la población.

Una transferencia de 100 soles es un beneficio de 100 para quien la recibe y un costo de 100 para el Estado. En la suma total se cancelan, salvo por lo que cueste entregarla.

### Valor marginal de los fondos públicos
Es otra manera de resumir (*marginal value of public funds*, MVPF). Divide lo que el programa vale para los beneficiarios entre lo que **termina costando** al Estado:
:::anota
$$\text{MVPF}=\frac{\n{1}{\text{lo que vale para ellos}}}{\n{2}{\text{gasto}-\text{lo que vuelve al Estado}}}$$
1 arriba | cuánto pagarían por recibirlo
2 abajo | más impuestos después, o menos subsidios
:::
Si un programa cuesta 100, vale 150 para la gente y devuelve 40 en impuestos futuros, el resultado es $150/60=2.5$: cada sol neto del Estado produce 2.5 soles de beneficio. Si devuelve todo lo que costó, se paga solo.

## Problemas
### Valor actual neto
Un proyecto cuesta 500 hoy. Da 330 dentro de un año y 363 dentro de dos. La tasa es 10 %. ¿Cuál es su VAN?
:::respuesta 100
Correcto.
:::
:::si 193
Sumaste sin descontar.
:::
:::si 130
Descontaste los dos beneficios un solo año. El segundo se divide entre $1.1^2$.
:::
:::pista
$330/1.1$ y $363/1.21$.
:::
:::solución
$300+300-500=100$.
:::
### Elección entre dos proyectos
Solo se puede hacer uno. El proyecto A cuesta 10 y da 30 en beneficios de hoy. El B cuesta 100 y da 160. Hay dinero para cualquiera de los dos y no hay otro uso previsto. ¿Cuál conviene?
:::opciones
- B, porque deja 60 y A deja 20 :: Correcto. Con uno solo por elegir se compara el valor actual neto.
- A, porque su razón es 3 y la de B, 1.6 :: La razón sirve para ordenar varios proyectos chicos cuando el dinero no alcanza para todos. Aquí se elige uno.
- Son iguales, porque los dos superan 1 :: Los dos convienen frente a no hacer nada, pero uno deja más.
:::
:::pista
¿Cuánto queda después de pagar cada uno?
:::
:::solución
La primera. Si se pudieran hacer diez proyectos como A, la respuesta cambiaría: dejarían 200 con el mismo dinero que B.
:::
### Beneficio contado dos veces
Una carretera reduce el tiempo de viaje y, por eso, sube el precio de las casas cercanas. El informe suma el valor del tiempo ahorrado y el aumento de precio. ¿Qué problema hay?
:::opciones
- Se cuenta dos veces el mismo beneficio :: Correcto. Las casas suben porque se viaja menos: el precio refleja el tiempo ahorrado.
- Ninguno, son dos beneficios distintos :: Uno es la causa del otro. Quien compra la casa paga por el tiempo que ahorrará.
- Falta restar el precio inicial de las casas :: El aumento ya es una resta. El problema es otro.
:::
:::pista
¿Por qué suben de precio las casas?
:::
:::solución
La primera. Se usa uno de los dos y se explica cuál.
:::

## Cuándo no vale
- **Si el efecto no está bien medido,** ponerle precio no lo mejora. El análisis hereda todos los problemas de la evaluación.
- **Si se deja fuera lo que no tiene precio,** como la dignidad o un ecosistema, hay que decirlo al lado del número y no en un anexo.
- **La TIR falla** cuando los flujos cambian de signo más de una vez, porque puede haber dos o ninguna. También cuando se comparan proyectos de tamaño distinto.
- **El MVPF no dice a quién ayudar.** Un valor bajo no descarta un programa para personas que la sociedad quiere proteger.
- **Un solo resultado esconde los supuestos.** Se dice cuánto pueden fallar antes de cambiar la decisión: [[punto-equilibrio]].
- **Una norma tiene además a quien no la cumple.** Cómo contarlo está en [[impacto-regulatorio|impacto de una norma]].
- **Un multiplicador de ventas no es un beneficio.** Qué cuenta y qué no, en [[insumo-producto]].

## En R
```r
van <- function(r, flujo) sum(flujo / (1 + r)^(seq_along(flujo) - 1))
flujo <- c(-1000, rep(300, 5))
round(sapply(c(0.08, 0.12, 0.20), van, flujo = flujo))     # 198 81 -103
uniroot(van, c(0, 1), flujo = flujo)$root                  # 0.152
van(0.10, c(-500, 330, 363))                               # 100
```

## Para el informe
:::anota
"Con una tasa de 8 %, cada persona atendida deja un beneficio neto de 198 soles. {1:El resultado depende de que el ingreso adicional dure cinco años}; {2:con cuatro años, el programa no recupera lo invertido}."
1 arriba | el supuesto que más pesa
2 abajo | qué pasa si falla
:::

## Dónde leerlo
- Hendren y Sprung-Keyser, 2020, <a href="https://www.nber.org/system/files/working_papers/w26144/revisions/w26144.rev1.pdf" target="_blank" rel="noreferrer">A unified welfare analysis of government policies</a>, en inglés. Define el MVPF y lo calcula para muchas políticas de Estados Unidos.
- MEF, 2023, <a href="https://www.mef.gob.pe/contenidos/inv_publica/docs/capacitaciones/2023/Capacitacion_2023_03_15.pdf" target="_blank" rel="noreferrer">Guía general para la identificación, formulación y evaluación social de proyectos</a>, presentación de una capacitación, con las fórmulas que usa el sistema peruano.
