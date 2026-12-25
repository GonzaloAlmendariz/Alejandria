---
en: standard cost model, administrative burden
simbolos: []
alias: [costo de un trámite, cargas administrativas, modelo de costo estándar, simplificación administrativa, tramitología, standard cost model, administrative burden, red tape]
preguntas: ["¿Cuánto le cuesta un trámite a la gente?", "¿Cuánto se ahorra si se quita un requisito?"]
respuesta: "Se multiplica lo que cuesta hacer el trámite una vez por las veces que se hace en el país. Un requisito pequeño repetido miles de veces cuesta millones."
formula: |
  $$\text{costo}=(\n{1}{t\cdot v}+\n{2}{g})\cdot\n{3}{N}$$
  1 arriba | horas que toma, por lo que vale una hora
  2 abajo | pasajes, copias, tasas
  3 arriba | cuántas veces se hace al año
  lee | el costo es lo que se gasta en tiempo y dinero una vez, por las veces que se repite en el año.
figura: costo-tramite
confunde:
  - [camino-usuario, "Esa sigue a una persona para ver dónde espera. Esta pone precio a lo que el trámite le quita a todos."]
  - [impacto-regulatorio, "**\"El trámite cuesta 11 millones, así que hay que eliminarlo.\"** Es falso que baste con eso. Falta saber qué evita. La otra ficha compara el costo con lo que se gana."]
---
## La idea
Pedir una copia legalizada del título parece poca cosa. A cada persona le toma tres horas y 20 soles. Si se pide 200 000 veces al año, el país gasta 600 000 horas en legalizar copias.

El **modelo de costo estándar** (*standard cost model*) hace esa cuenta para cada requisito de una norma. Usa $t$, las horas que toma; $v$, lo que vale una hora; $g$, los demás gastos; y $N$, las veces que se hace en el año. Va por pasos:

1. **Partir la norma en exigencias.** Llenar un formulario, traer una copia, ir a una inspección.
2. **Medir una vez cada una.** Se entrevista a unas pocas empresas o personas típicas, al menos tres por cada tipo. No hace falta una encuesta grande.
3. **Contar cuántas veces ocurre.** De los registros de la entidad.
4. **Multiplicar y ordenar.** Pocas exigencias suelen concentrar casi todo el costo.

**Todo o solo lo que se agrega.** El modelo suma lo que cuesta cumplir hoy. Para decidir si se quita algo hay que separar lo que se haría igual: si una empresa llevaría sus cuentas de todos modos, quitar la obligación no le ahorra ese tiempo.

**Cuánto vale una hora.** Para una empresa, lo que le paga a quien hace el trámite. Para una persona, se suele usar el ingreso medio por hora. Se escribe cuál se usó, porque cambia el resultado.

## Un ejemplo resuelto
Una licencia que piden 40 000 negocios al año. Cifras inventadas, con la hora a 15 soles.

| Exigencia | Horas | Gastos | Costo por vez | Costo al año |
|:--|--:|--:|--:|--:|
| Formulario | 1 | 0 | 15 | 600 000 |
| Copia legalizada | 3 | 20 | 65 | 2 600 000 |
| Plano firmado | 4 | 140 | 200 | 8 000 000 |
| Total | 8 | 160 | 280 | **11 200 000** |

:::anota
$$(\n{1}{3\cdot15}+\n{2}{20})\cdot40\,000=2\,600\,000$$
1 arriba | tres horas de alguien
2 abajo | la tasa y el pasaje
:::
El plano es el 71 % del costo. Si se pide solo a locales de más de 100 metros, que son el 10 %, quedan 800 000 soles por ese concepto y **se ahorran 7 200 000**. Hacer digital el formulario, que era la propuesta inicial, ahorraría a lo más 600 000.

## Problemas
### Costo de un requisito
Un requisito toma 2 horas y 10 soles de pasaje. La hora vale 20 soles y se pide 5000 veces al año. ¿Cuántos soles cuesta al año?
:::respuesta 250000
Correcto.
:::
:::si 200000
Contaste solo el tiempo. Faltan los pasajes.
:::
:::si 50
Ese es el costo de una vez.
:::
:::pista
Una vez cuesta $2\cdot20+10$.
:::
:::solución
$(2\cdot20+10)\cdot5000=250\,000$.
:::
### Ahorro de un cambio
Un certificado cuesta 60 soles cada vez y se presenta 4 veces al año. Lo hacen 3000 empresas. Se propone pedirlo una vez al año. ¿Cuántos soles se ahorran?
:::respuesta 540000
Correcto.
:::
:::si 720000
Ese es el costo completo de hoy. Se seguirá presentando una vez.
:::
:::si 180000
Es lo que costará después del cambio.
:::
:::pista
Dejan de presentarlo tres veces.
:::
:::solución
$60\cdot3\cdot3000=540\,000$.
:::
### Lo que no se cuenta
Una norma obliga a los restaurantes a lavar la vajilla con agua caliente. Casi todos ya lo hacen. ¿Cuánto costo agrega la norma?
:::opciones
- Solo el de los restaurantes que no lo hacían :: Correcto. Los demás gastarían lo mismo sin la norma.
- El del agua caliente de todos los restaurantes :: La norma no causó ese gasto en quienes ya lo hacían.
- Ninguno, porque es una práctica normal :: A quienes no lo hacían sí les agrega un costo.
:::
:::pista
¿Qué pasaría sin la norma?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No dice si la exigencia vale la pena.** Una inspección cara puede evitar un incendio.
- **El caso típico puede no serlo.** En zonas lejanas un trámite de tres horas toma dos días. Se calcula aparte.
- **No cuenta lo que se deja de hacer.** Quien no abre su negocio por el trámite no aparece en ningún registro.

## Para el informe
:::anota
"La licencia le cuesta a los negocios {1:11.2 millones de soles al año}. {2:El plano firmado explica el 71 %}. {3:Pedirlo solo a locales grandes ahorra 7.2 millones}, y se mantiene donde hay más riesgo."
1 arriba | una cifra que hace mirar
2 abajo | dónde está el problema
3 abajo | la propuesta, con su cuidado
:::

## Dónde leerlo
- Irlanda del Norte, 2014, <a href="https://www.economy-ni.gov.uk/sites/default/files/publications/deti/northern-ireland-standard-cost-model-guidance-version-1-june-2014.pdf" target="_blank" rel="noreferrer">guía del modelo de costo estándar</a>, en inglés. Explica cada paso y cómo entrevistar.
