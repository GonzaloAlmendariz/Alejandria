---
en: consulting fees, billable rate, overhead
simbolos: [C, "g"]
alias: [costo de un encargo, tarifa diaria, honorarios de consultoría, gastos generales, margen, utilidad, días facturables, cotización, billable days, overhead, daily rate, utilization]
preguntas: ["¿Cuánto cobro por un día de consultoría?", "¿Cómo armo una cotización?", "¿Le agrego 20 % o divido entre 0.8?"]
respuesta: "Son los días de cada persona por su costo diario, que incluye la oficina y los días sin cobrar. Se suman los gastos del encargo y el margen."
formula: |
  $$\text{precio}=\frac{\n{1}{C}}{1-\n{2}{g}}$$
  1 arriba | lo que cuesta hacer el trabajo
  2 abajo | la parte del precio que queda como margen
  lee | el precio es el costo dividido entre uno menos el margen.
figura: costo-encargo
confunde:
  - [presupuesto, "**\"El costo de un día es el sueldo mensual entre 22.\"** Es falso. Nadie cobra los 22 días: hay propuestas, reuniones y vacaciones. Y la oficina también se paga. La otra ficha arma el gasto de campo; esta, el tiempo del equipo."]
  - [puntaje-propuesta, "Allí se ve qué precio puede ganar. Aquí, desde qué precio se pierde dinero."]
---
## La idea
Una consultora cotiza un estudio contando sueldos: "Una analista gana 6000 al mes, son 22 días, el día cuesta 273 soles". Hace diez encargos así y a fin de año no alcanza para pagar la oficina.

Faltaron tres cosas:

1. **Lo que cuesta la persona completa,** con gratificaciones, seguro y vacaciones.
1. **Su parte de los gastos generales** (*overhead*): local, licencias, contabilidad, gerencia.
1. **Los días que de verdad se cobran.** De unos 220 días de trabajo al año, una parte se va en propuestas que no se ganan, capacitación y reuniones. Los que quedan son los **días facturables**.

Con eso sale el costo por día:

:::anota
$$\text{costo por día}=\frac{\n{1}{\text{costo anual}}\cdot(1+\n{2}{\text{gastos generales}})}{\n{3}{\text{días facturables}}}$$
1 arriba | sueldo y beneficios de un año
2 arriba | la oficina, como parte de ese costo
3 abajo | bastante menos de 220
:::

**Margen y recargo no son lo mismo.** Un margen de 20 % es la quinta parte **del precio**. Para lograrlo se divide entre 0.8, que es agregar 25 % al costo. Quien agrega 20 % se queda con un margen de 16.7 %.

## Un ejemplo resuelto
Una analista cuesta 96 000 soles al año con beneficios. Los gastos generales son 60 % de los sueldos. De 220 días, cobra 65 %. Todos los números son inventados.

1. Costo con oficina: $96\,000\cdot1.6=153\,600$ soles.
1. Días facturables: $220\cdot0.65=143$.
1. **Costo por día:** $153\,600/143=1074$ soles.

Un encargo pide 40 días suyos y 25 000 soles de campo:

| Concepto | Soles |
|:--|--:|
| 40 días a 1074 | 42 960 |
| Campo | 25 000 |
| **Costo** | **67 960** |
| Precio con margen de 15 %: $67\,960/0.85$ | 79 953 |

Los impuestos van aparte y se dice si están incluidos. Quien hubiera contado 273 por día habría puesto 10 920 soles donde el costo es 42 960.

## Problemas
### Precio con margen
Un encargo cuesta 60 mil soles y la consultora quiere que el 25 % del precio sea margen. ¿Cuál es el precio, en miles?
:::respuesta 80
Correcto. Quedan 20 mil, la cuarta parte de 80.
:::
:::si 75
Agregaste 25 % al costo. Los 15 mil que quedan son 20 % del precio.
:::
:::si 45
Restaste el margen del costo.
:::
:::pista
El costo es el 75 % del precio.
:::
:::solución
$60/0.75=80$ mil soles.
:::
### Costo por día
Una persona cuesta 90 000 soles al año, con gastos generales de 50 %. Cobra 150 días. ¿Cuánto cuesta cada día?
:::respuesta 900 soles
Correcto.
:::
:::si 600
Faltan los gastos generales.
:::
:::si 300
Usaste solo los gastos generales. Se suman al costo de la persona.
:::
:::pista
$90\,000\cdot1.5$, entre los días que cobra.
:::
:::solución
$135\,000/150=900$ soles.
:::
### Un cliente pide descuento
El cliente pide 15 % menos y el margen es justamente 15 %. ¿Qué propones?
:::opciones
- Quitar algo del alcance y mostrar cuánto baja el precio :: Correcto. Así se ve qué se deja de hacer. Por ejemplo, un informe por región menos.
- Aceptar, porque el costo queda cubierto :: Queda cubierto solo si nada sale mal. Una semana más de campo ya es pérdida.
- Aceptar y reducir los días del equipo sin decirlo :: El trabajo es el mismo. Se hará apurado o fuera de horario, y el cliente no lo sabe.
:::
:::pista
Precio, plazo y alcance se mueven juntos.
:::
:::solución
La primera. Si hay razones para bajar el margen, como entrar a un tema nuevo, se decide a propósito y se anota.
:::

## Cuándo no vale
- **Los días facturables son una meta.** En un año flojo bajan, y el costo real de cada día sube.
- **El tiempo se subestima.** Se compara lo cotizado con lo que tomaron encargos anteriores. Sin ese registro, la cuenta es un deseo.
- **No dice cuánto vale para el cliente.** El costo es el piso. El precio depende también de lo que otros cobran y de lo que se decide con el estudio.
- **Impuestos, detracciones y retenciones** cambian lo que se recibe. Se consulta con contabilidad.

## Para el informe
:::anota
"El precio es de 79 953 soles, {1:sin impuestos}. Incluye 40 días de análisis y el campo en 30 colegios. {2:Cada colegio adicional cuesta 1100 soles}."
1 arriba | siempre se dice
2 abajo | evita discutir un cambio de alcance
:::

## Dónde leerlo
- Esta ficha no resume un libro. Las cuentas son contabilidad de costos común, y los números del ejemplo se inventaron. Los tuyos salen de los registros de la consultora.
