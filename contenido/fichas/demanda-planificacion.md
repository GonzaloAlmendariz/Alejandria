---
en: unmet need for family planning, demand satisfied by modern methods
simbolos: []
alias: [necesidad insatisfecha de planificación familiar, demanda insatisfecha, planificación familiar, uso de anticonceptivos, unmet need, demand satisfied]
preguntas: ["¿Cuántas mujeres no quieren un embarazo y no usan nada?", "¿Por qué no basta el porcentaje que usa anticonceptivos?"]
respuesta: "Es la parte de las mujeres que no quiere un embarazo pronto y no usa ningún método. Se arma con varias preguntas, porque casi nadie lo diría así."
formula: |
  $$D=\frac{\n{1}{m}}{\n{2}{u+i}}$$
  1 arriba | usan un método moderno
  2 abajo | usan cualquiera, más las que lo necesitan
  lee | la demanda atendida son las que usan un método moderno, entre las que usan alguno o lo necesitan.
figura: demanda-planificacion
confunde:
  - [cobertura, "**\"Solo el 48 % usa un método moderno: la mitad está sin atender.\"** Es falso: muchas quieren un hijo o no pueden quedar embarazadas. En la otra ficha se divide entre la población a la que le toca un programa. Aquí, hay que averiguar primero quién lo necesita."]
---
## La idea
Si se pregunta "¿necesita planificación familiar?", la respuesta sirve de poco. La encuesta lo deduce con preguntas sencillas:

1. **¿Usa algún método?** Si sí, su necesidad está atendida.
1. **Si no usa, ¿podría quedar embarazada?** Con años de pareja sin método y sin embarazo, o después de la menopausia, no hay necesidad.
1. **¿Cuándo quiere otro hijo?** Si en menos de dos años, no la hay. Si más tarde, no sabe o ya no quiere, **hay necesidad sin atender.**
1. **¿Y si está embarazada?** Se pregunta si lo quería entonces, más tarde o nunca. Si no lo quería entonces, cuenta.

**Hay dos clases:** para **espaciar,** si quiere un hijo después, y para **limitar,** si ya no quiere más.

**El indicador de Naciones Unidas** es la parte de la demanda que se atiende con métodos **modernos.** Quien usa el ritmo está en el denominador, y no en el numerador.

**En el Perú,** en 2024, la demanda insatisfecha era de 6.4 % entre las mujeres en unión.

## Un ejemplo resuelto
Son datos inventados, de 1000 mujeres en unión:

| | Mujeres |
|---|--:|
| Usan un método moderno | 480 |
| Usan uno tradicional | 200 |
| No usan y lo necesitan | 70 |
| No lo necesitan | 250 |

:::anota
$$\frac{70}{1000}=7\,\%\qquad\frac{\n{1}{480}}{\n{2}{750}}=64\,\%$$
1 arriba | con método moderno
2 abajo | todas las que no quieren un embarazo pronto
:::
**La demanda sin atender es baja, 7 %.** Pero el 27 % de la demanda depende de un método tradicional, que falla más.

**El porcentaje que usa, 68 %, no se puede leer solo.** Puede bajar porque más parejas quieren un hijo, y eso no es un problema.

## Problemas
### Demanda con método moderno
En una región, 300 mujeres usan un método moderno, 100 uno tradicional y 100 no usan y lo necesitan. ¿Qué porcentaje de la demanda se atiende con métodos modernos?
:::respuesta 60
Correcto.
:::
:::si 75
Dejaste fuera a las que lo necesitan y no usan.
:::
:::si 80
Contaste también los tradicionales.
:::
:::pista
$300/(300+100+100)$.
:::
:::solución
$$\frac{300}{500}=60\,\%$$
:::
### Mujeres que faltan
En un distrito viven 5000 mujeres en unión. El 7 % tiene demanda sin atender. ¿Cuántas son?
:::respuesta 350
Correcto.
:::
:::si 4650
Esas son las demás.
:::
:::si 35
Falta un cero.
:::
:::pista
$5000\cdot0.07$.
:::
:::solución
$$5000\cdot0.07=350$$
:::
### Por qué no usan
De las 350 mujeres con demanda sin atender, la mitad dice que teme los efectos y otro tercio que su pareja se opone. Solo el 5 % dice que no consigue el método. ¿Qué se propone?
:::opciones
- Consejería, con la pareja incluida y seguimiento de las molestias :: Correcto. Responde a lo que ellas dijeron.
- Repartir más métodos en la posta :: Ayudaría a una de cada veinte.
- Nada, porque no quieren usarlos :: No quieren un embarazo. Lo que falta es una opción que les sirva.
:::
:::pista
¿Cuál es la barrera más nombrada?
:::
:::solución
La primera. "Necesidad" aquí la define la encuesta. Por eso siempre se acompaña de los motivos.
:::

## Cuándo no vale
- **Mujeres sin pareja.** Se les pregunta antes si tuvieron relaciones en el último mes, y muchas lo callan. Suele darse aparte.
- **Comparar con encuestas viejas.** La definición se cambió en 2012. Hay que recalcular con la misma.
- **Leerla como falta de servicios.** Puede ser miedo, religión, pareja o no creer que se quede embarazada.
- **Presionar para bajarla.** La meta es que cada una decida, y no que todas usen algo.

## En R
```r
m <- c(moderno = 480, tradicional = 200, necesita = 70, no_necesita = 250)
100 * m["necesita"] / sum(m)                                   # 7
100 * m["moderno"] / sum(m[1:3])                               # 64
```

## Para el informe
:::anota
"{1:El 7 % de las mujeres en unión no quiere un embarazo pronto y no usa ningún método}. {2:El 64 % de la demanda se atiende con métodos modernos}. {3:El motivo más frecuente fue el temor a los efectos}."
1 arriba | la definición, en palabras
2 abajo | el indicador internacional
3 abajo | por dónde empezar
:::

## Dónde leerlo
- <a href="https://dhsprogram.com/data/Guide-to-DHS-Statistics/Need_and_Demand_for_Family_Planning.htm" target="_blank" rel="noreferrer">Programa DHS, necesidad y demanda de planificación familiar</a>, abierto, en inglés. El camino completo de preguntas.
- <a href="https://proyectos.inei.gob.pe/endes/2024/ppr2/indicadores_de_resultados_de_los_programas_presupuestales_endes_2024.pdf" target="_blank" rel="noreferrer">INEI, indicadores de los programas presupuestales, ENDES 2024</a>, abierto. La cifra del Perú.
