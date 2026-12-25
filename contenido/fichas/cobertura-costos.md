---
en: cost recovery ratio, financial sustainability
simbolos: ["I", "K"]
alias: [índice de cobertura, sostenibilidad financiera, cobranza, tarifa que cubre costos, operación y mantenimiento, cost recovery, morosidad]
preguntas: ["¿Quién pagará el mantenimiento después?", "¿Alcanza la tarifa para operar el servicio?"]
respuesta: "Es la parte de los gastos de operar y mantener que cubren los ingresos propios. Si es menor que uno, alguien debe poner el resto cada año."
formula: |
  $$\text{cubre}=\frac{\n{1}{I}}{\n{2}{K}}$$
  1 arriba | lo que se cobra de verdad en un año
  2 abajo | lo que cuesta operar y mantener ese año
  lee | lo que cubre es lo que se cobra en un año, dividido entre lo que cuesta operar y mantener.
figura: cobertura-costos
confunde:
  - [despues-proyecto, "Pregunta si los efectos duran cuando el proyecto se va. Aquí se mira solo el dinero para que el servicio siga abierto."]
  - [costo-beneficio, "**\"Si no cubre sus costos, no conviene.\"** Es falso. Una escuela no cobra y puede valer mucho. Solo hay que saber quién la paga."]
---
## La idea
Se inaugura un sistema de agua. A los tres años la bomba se malogra y no hay dinero para repararla. **La obra estaba financiada; el servicio, no.**

La pregunta se hace antes de construir, para cada año:

- $I$ | **ingresos** | lo que se cobrará de verdad, no lo que se facturará |
- $K$ | **gastos** | energía, personal, repuestos y mantenimiento |

Si el cociente es 1 o más, el servicio se paga solo. Si es menor, el resto tiene que tener nombre: qué entidad lo pone, con qué partida y desde cuándo.

**La morosidad decide.** Una tarifa que alcanza con todos pagando no alcanza si paga la mitad.

## Un ejemplo resuelto
Es un caso de una guía del Ministerio de Economía. En el primer año se esperan 51 240 soles de ingresos y 95 050 de gastos:
:::anota
$$\frac{\n{1}{51\,240}}{\n{2}{95\,050}}=0.54$$
1 arriba | ingresos del año
2 abajo | gastos del año
:::
Cubre 54 %. Faltan 43 810 soles **cada año**. Sin alguien que los comprometa por escrito, la obra se va deteriorando.

## Problemas
### Cobranza real
Hay 500 familias con una tarifa de 8 soles al mes. Paga el 75 %. El servicio cuesta 60 000 soles al año. ¿Qué porcentaje se cubre?
:::respuesta 60
Correcto.
:::
:::si 80
Supusiste que pagan todas.
:::
:::si 5
Comparaste el ingreso de un mes con el gasto de un año.
:::
:::pista
Ingreso anual: familias que pagan, por 8, por 12.
:::
:::solución
$375\cdot8\cdot12=36\,000$, y $36\,000/60\,000=0.60$.
:::
### Tarifa necesaria
Un servicio cuesta 60 000 soles al año. Tiene 500 familias y paga el 75 %. ¿Qué tarifa mensual, en soles, cubriría todo?
:::respuesta 13.33
Correcto. Si sube, habrá que ver si siguen pagando las mismas.
:::
:::si 10
Es la tarifa si pagaran todas.
:::
:::si 160
Es lo que pagaría cada familia en un año.
:::
:::pista
60 000 entre 375 familias y 12 meses.
:::
:::solución
$60\,000/(375\cdot12)=13.33$.
:::
### Acta de compromiso
La municipalidad firma que pagará el faltante. ¿Qué se revisa?
:::opciones
- Cuánto gastó en mantenimiento los últimos años y qué parte sería esto :: Correcto. Si es el triple de lo que gasta hoy, el acta vale poco.
- Que esté firmada y sellada :: Es necesario y no dice si puede pagar.
- Que el monto coincida con el faltante :: También. Lo difícil es cumplirlo diez años.
:::
:::pista
¿Con qué dinero pagaría?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el gasto no incluye reponer equipos,** el servicio parece cubrirse hasta que algo se rompe. Se agrega el [[costo-anual|costo por año]] de cada equipo.
- **Si subir la tarifa deja fuera a los más pobres,** cubrir costos contradice el objetivo.
- **Un promedio de diez años esconde el peor.** Se mira año por año.

## Para el informe
:::anota
"Los ingresos cubren 54 % de la operación. {1:Faltan 43 810 soles al año}, {2:tres veces lo que la municipalidad gasta hoy en mantenimiento}."
1 arriba | en soles y por año
2 abajo | si es creíble que se paguen (dato inventado)
:::

## Dónde leerlo
- MEF, <a href="https://www.mef.gob.pe/contenidos/inv_publica/docs/capacitacion/20191203/Guia_Formulacion_Evaluacion.pdf" target="_blank" rel="noreferrer">guía de formulación y evaluación</a>. El índice de cobertura y el caso de esta ficha.
