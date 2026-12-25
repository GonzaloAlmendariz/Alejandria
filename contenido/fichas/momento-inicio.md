---
en: optimal timing, first-year rate of return
simbolos: ["b", "I"]
alias: [momento óptimo de inversión, first-year rate of return, FYRR, rentabilidad inmediata, cuándo empezar un proyecto, postergar una obra, esperar para invertir]
preguntas: ["¿Conviene hacer la obra ahora o esperar?", "¿Cuándo es el mejor momento para empezar?"]
respuesta: "Se compara lo que rinde la obra en su primer año con la tasa de descuento. Si rinde menos, conviene esperar aunque el proyecto sea bueno."
formula: |
  $$\text{rinde}=\frac{\n{1}{b}}{\n{2}{I}}$$
  1 arriba | beneficio neto del primer año
  2 abajo | lo que se invierte
  lee | lo que rinde el primer año es su beneficio dividido entre la inversión.
figura: momento-inicio
confunde:
  - [costo-beneficio, "**\"Si la ganancia total es positiva, se empieza ya.\"** Es falso. Puede ser todavía mayor si se empieza en tres años."]
  - [valor-presente, "De ahí sale la tasa con que se compara: 8 % en los proyectos públicos del Perú."]
---
## La idea
Una carretera para un pueblo que crece será muy útil en diez años. Hoy pasan pocos autos. **Que un proyecto convenga no dice que convenga hoy.**

Esperar un año tiene dos efectos:

- **Se pierde** el beneficio de ese año, $b$.
- **Se gana** lo que rinde el dinero $I$ en otra cosa mientras tanto: la tasa de descuento por la inversión.

Si $b/I$ es menor que la tasa, esperar gana. Se repite la cuenta para el año siguiente, y se empieza el primer año en que el rendimiento la pasa.

**Vale cuando el beneficio depende del año del calendario** y va creciendo, como el tráfico. Si depende de cuántos años tiene la obra, retrasarla solo aleja todo y nunca conviene.

## Un ejemplo resuelto
Datos inventados. Una carretera cuesta 10 millones y el primer año daría 0.6 en ahorros:
:::anota
$$\frac{\n{1}{0.6}}{\n{2}{10}}=\n{3}{0.06}$$
1 arriba | millones, el primer año
2 abajo | millones que se invierten
3 arriba | 6 %, menos que 8 %
:::
Esperar un año deja de ganar 0.6 y ahorra 0.8, el 8 % de 10 millones. Conviene esperar.

Si los ahorros crecen 5 % por año, pasan de 0.8 en seis años. Ese es el momento.

## Problemas
### Rendimiento del primer año
Una obra cuesta 20 millones y da 1 millón el primer año. ¿Cuánto por ciento rinde?
:::respuesta 5
Correcto. Es menos que 8: conviene esperar.
:::
:::si 20
Dividiste la inversión entre el beneficio. Son los años que tardaría en recuperarse.
:::
:::si 95
Es lo que falta recuperar después del primer año.
:::
:::pista
1 entre 20.
:::
:::solución
$1/20=0.05$.
:::
### Ganancia por esperar
Un proyecto cuesta 50 millones, daría 3 el primer año y la tasa es 8 %. ¿Cuántos millones se ganan por esperar un año, en dinero de ese año?
:::respuesta 1
Correcto.
:::
:::si 4
Falta restar el beneficio que se pierde.
:::
:::si 3
Es lo que se pierde por esperar.
:::
:::pista
8 % de 50, menos 3.
:::
:::solución
$0.08\cdot50-3=1$.
:::
### Puente por caerse
Un puente rinde 6 % el primer año. Los ingenieros dicen que puede caer en la próxima crecida. ¿Se espera?
:::opciones
- No: el beneficio del primer año debe incluir lo que se evita si cae :: Correcto. Con ese riesgo dentro, el rendimiento pasa de la tasa.
- Sí, porque 6 es menor que 8 :: La cuenta deja fuera lo más importante.
- Sí, si se avisa a los vecinos :: Avisar ayuda y no reemplaza el puente.
:::
:::pista
¿Está completo ese 6 %?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el costo de construir sube más rápido que la tasa,** esperar pierde su ventaja.
- **Si el dinero se pierde al no gastarlo,** como el presupuesto de un año, no hay nada que ahorrar.
- **Si al esperar se aprende algo,** por ejemplo cómo resulta un piloto, hay una razón más para hacerlo.

## Para el informe
:::anota
"La carretera conviene, {1:pero hoy rinde 6 % y la tasa es 8 %}. {2:Se recomienda empezar en seis años, o antes si el tráfico crece más de 5 % por año}."
1 arriba | por qué no ahora
2 abajo | cuándo, y qué lo adelantaría
:::

## Dónde leerlo
- Guía de transporte de Australia, <a href="https://www.atap.gov.au/tools-techniques/cost-benefit-analysis/11-step-10-discount-benefits-and-costs-calculate-summary-results" target="_blank" rel="noreferrer">cost-benefit analysis, step 10</a>, en inglés. La fórmula y la regla para elegir el año.
- Universidad de Leeds y Banco Mundial, <a href="https://its.leeds.ac.uk/projects/WBToolkit/Note1.htm" target="_blank" rel="noreferrer">When and how to use NPV, IRR and modified IRR</a>, en inglés. Un ejemplo donde esperar conviene y otro donde no.
