---
en: cost-effectiveness analysis, incremental cost-effectiveness ratio
simbolos: [RCE, "C_1", "E_1", ICER]
alias: [costo efectividad, costo-efectividad, análisis de costo efectividad, costo por resultado, cost-effectiveness, ICER, razón de costo efectividad incremental, costo eficacia]
preguntas: ["Tres programas sirven, ¿cuál logra más con el mismo dinero?", "¿Cuánto cuesta cada punto de mejora?"]
respuesta: "Es lo que cuesta de más un programa, dividido entre lo que logra de más. Compara programas que buscan el mismo resultado."
formula: |
  $$\text{RCE}=\frac{\n{1}{C_1-C_0}}{\n{2}{E_1-E_0}}$$
  1 arriba | lo que cuesta de más
  2 abajo | lo que logra de más
  lee | la diferencia de costos, dividida entre la diferencia de resultados.
figura: costo-efectividad
confunde:
  - [indicadores, "**\"Costo por beneficiario y costo por resultado son lo mismo.\"** Es falso. Un taller puede atender a mucha gente por poco dinero y no cambiar nada. Aquí se divide entre lo que cambió gracias al programa, no entre los atendidos."]
  - [costo-beneficio, "Ahí el resultado se convierte a dinero, y se pueden comparar programas con objetivos distintos."]
---
## La idea
Una región quiere que los niños falten menos a la escuela. Hay tres programas evaluados y presupuesto para uno. El que más reduce las faltas es también el más caro. La pregunta útil es **cuántos días de clase se ganan con cada mil soles**.

El **análisis de costo-efectividad** (*cost-effectiveness analysis*) divide el costo entre el efecto. Hay dos formas de contar lo mismo:

- **Costo por resultado:** soles por cada día ganado. Menos es mejor.
- **Resultado por monto fijo:** días ganados por cada mil soles. Más es mejor. Es más fácil de leer en un gráfico y no se dispara cuando el efecto es casi cero.

**Siempre es una comparación.** $C_0$ y $E_0$ son el costo y el resultado de la alternativa: lo que ya se hace, o nada. Un programa nuevo que reemplaza a otro se juzga por lo que agrega.

- $C_1,\;E_1$ | **El costo y el resultado** del programa que se evalúa. |
- $C_0,\;E_0$ | **Los de la alternativa.** | $0$ si es no hacer nada

## Un ejemplo resuelto
Datos inventados, por alumno y por año, frente a no hacer nada:

| Programa | Costo | Días ganados | Soles por día | Días por mil soles |
|---|---|---|---|---|
| Mensajes a los padres | 10 | 2 | 5 | 200 |
| Desayuno escolar | 120 | 8 | 15 | 67 |
| Tutoría | 300 | 10 | 30 | 33 |

Los mensajes son los más baratos por día ganado. Eso no cierra la discusión, porque ganan solo 2 días. Ahora la pregunta es **cuánto cuesta avanzar un paso más**:
:::anota
$$\frac{\n{1}{300-120}}{\n{2}{10-8}}=\n{3}{90}$$
1 arriba | la tutoría cuesta 180 más que el desayuno
2 abajo | y gana 2 días más
3 arriba | soles por cada uno de esos días
:::
El promedio de la tutoría es 30 soles por día, pero sus dos días adicionales cuestan 90 cada uno. Quien decide tiene que ver ese número.

### Costos que se olvidan
- **El tiempo de quienes no cobran:** padres, voluntarios, docentes que usan sus horas.
- **Lo donado:** libros o locales gratis para el proyecto no son gratis si se repite en otro lugar.
- **La puesta en marcha:** diseño, capacitación y materiales que se usan varios años se reparten entre esos años.
- **Lo que se deja de gastar** se resta, si el programa reemplaza a otro.

El costo de la evaluación no entra: no hará falta para repetir el programa.

### Incertidumbre del cociente
El efecto es una estimación. Si el desayuno gana 8 días con un error estándar de 2, el intervalo va de 4.1 a 11.9 días. El costo por día va entonces de $120/11.9=10$ a $120/4.1=29$ soles. Dos programas con cocientes de 15 y 18 no se pueden ordenar con esa precisión.

## Problemas
### Costo de lo que se agrega
El programa actual cuesta 50 soles por persona y logra 6 puntos. Uno nuevo cuesta 90 y logra 8. ¿Cuántos soles cuesta cada punto adicional?
:::respuesta 20
Correcto.
:::
:::si 11.25
Ese es el costo promedio del nuevo, $90/8$. Los primeros 6 puntos ya se lograban con 50 soles.
:::
:::si 0.05
Invertiste la división: eso son puntos por sol.
:::
:::pista
$(90-50)/(8-6)$.
:::
:::solución
$40/2=20$ soles por punto, frente a $50/6=8.3$ del programa actual. Conviene solo si esos puntos valen 20 soles o más.
:::
### Efecto por monto fijo
Un programa cuesta 25 soles por alumno y sube las notas 0.1 desviaciones estándar. ¿Cuántas desviaciones estándar, **sumando a todos los alumnos**, se ganan por cada 100 soles?
:::respuesta 0.4
Correcto. Son 4 alumnos con 0.1 cada uno.
:::
:::si 2.5
Dividiste 25 entre 10. Con 100 soles se atiende a 4 alumnos.
:::
:::si 250
Ese es el costo de una desviación estándar completa.
:::
:::pista
¿A cuántos alumnos alcanzan 100 soles?
:::
:::solución
$100/25=4$ alumnos, y $4\cdot0.1=0.4$. No quiere decir que gastar 100 soles en un solo alumno lo suba 0.4.
:::
### Tiempo de los voluntarios
Un proyecto con voluntarios informa un costo de 5 soles por niño. El ministerio quiere llevarlo a todo el país. ¿Qué se corrige primero?
:::opciones
- Agregar lo que costaría pagar ese trabajo :: Correcto. A escala nacional habrá que contratar a alguien, y el costo real aparece.
- Nada, porque los voluntarios no cobraron :: No cobraron en el piloto. El recurso se usó igual.
- Quitar el costo de los materiales, para que sea comparable :: Eso aleja más el costo de lo que se va a pagar.
:::
:::pista
¿Quién hará ese trabajo en 10 000 escuelas?
:::
:::solución
La primera. Se informan los dos: lo que gastó el proyecto y lo que costaría a la sociedad.
:::

## Cuándo no vale
- **Si los programas buscan cosas distintas,** días de clase y anemia no se dividen entre lo mismo. Se necesita [[costo-beneficio|costo-beneficio]], o mostrar los resultados por separado.
- **Si el efecto no se distingue de cero,** el costo por resultado puede ser cualquier número y no se interpreta. Se dice que no hay evidencia de efecto.
- **Si un programa logra varios resultados,** cargarle todo el costo a uno lo hace parecer caro. Se aclara qué queda fuera de la cuenta.
- **Entre países o años,** se convierte todo a la misma moneda y al mismo año, y se dice en qué orden: ajustar por inflación antes o después de cambiar de moneda da números distintos.
- **Un efecto medido al terminar puede apagarse.** Cuánto dura cambia la cuenta: ve [[duracion-efecto|duración de un efecto]].

## En R
```r
d <- data.frame(programa = c("mensajes", "desayuno", "tutoria"), costo = c(10, 120, 300), dias = c(2, 8, 10))
d$soles_por_dia <- d$costo / d$dias
d$dias_por_mil <- round(1000 * d$dias / d$costo)
d$paso_siguiente <- c(NA, diff(d$costo) / diff(d$dias))     # NA, 18.3, 90
d
```

## Para el informe
:::anota
"El desayuno cuesta 15 soles por día de clase ganado, {1:entre 10 y 29 según el intervalo del efecto}. {2:Incluye el tiempo de las madres que cocinan}."
1 arriba | el cociente también tiene margen
2 abajo | qué costos se contaron
:::

## Dónde leerlo
- J-PAL, <a href="https://www.povertyactionlab.org/resource/conducting-cost-effectiveness-analysis-cea" target="_blank" rel="noreferrer">Conducting cost-effectiveness analysis</a>, en inglés, con plantillas de costos y las decisiones sobre moneda, inflación y descuento.
- Evans y Popova, 2014, <a href="https://documents1.worldbank.org/curated/en/969291468340210399/pdf/WPS7027.pdf" target="_blank" rel="noreferrer">Cost-effectiveness measurement in development</a>, Banco Mundial, en inglés. Muestra cuánto cambia el orden de los programas según qué costos se incluyen y qué tan incierto es el efecto.
