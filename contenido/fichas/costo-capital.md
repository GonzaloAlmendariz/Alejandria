---
en: weighted average cost of capital, WACC
simbolos: ["w", "e", "d", "t"]
alias: [WACC, costo de capital, tasa de descuento de una empresa, CAPM, prima por riesgo, riesgo país, costo promedio ponderado del capital, COK]
preguntas: ["¿Qué tasa uso para evaluar el proyecto de una empresa?", "¿Cuánto debe rendir una inversión para valer la pena?"]
respuesta: "Es lo que la empresa paga por el dinero que usa: un promedio de lo que esperan los dueños y lo que cobra el banco. Un proyecto debe rendir más."
formula: |
  $$\text{tasa}=\n{1}{w}\cdot\n{2}{e}+(1-w)\cdot\n{3}{d}\cdot(1-\n{4}{t})$$
  1 abajo | parte que pusieron los dueños
  2 arriba | rendimiento que esperan
  3 abajo | interés de la deuda
  4 arriba | impuesto a la renta
  lee | la tasa es la parte propia por lo que esperan los dueños, más la parte prestada por el interés, descontado el impuesto que ahorra.
figura: costo-capital
confunde:
  - [largo-plazo, "**\"Todo proyecto se evalúa con 8 %.\"** Es falso. Esa es la tasa social del Estado peruano, para inversión pública. Una empresa usa lo que le cuesta su propio dinero."]
  - [valor-presente, "Usa una tasa para traer dinero a hoy. Esta ficha dice de dónde sale en una empresa."]
---
## La idea
Una empresa trabaja con dinero de los dueños y del banco. **Los dos cobran.** El banco, un interés. Los dueños esperan ganar más que en otra inversión parecida, porque arriesgan más.

$w$ es la parte propia, $e$ lo que esperan los dueños, $d$ el interés y $t$ el impuesto a la renta. El interés cuenta como gasto y baja el impuesto, por eso se multiplica por $1-t$.

**Lo difícil es $e$, porque nadie lo factura.** Lo usual es sumar una tasa sin riesgo y una prima por riesgo. En enero de 2026, Damodaran estimó para invertir en empresas del Perú una prima de 6.30 puntos al año. Son 4.23 de un mercado maduro y 2.07 por el país.

## Un ejemplo resuelto
Datos inventados, en dólares, salvo la prima y el impuesto. Los dueños ponen la mitad. La tasa sin riesgo es 4.5 %, así que esperan $4.5+6.3=10.8\,\%$. El banco cobra 9 % y el impuesto es 29.5 %:
:::anota
$$\n{1}{0.5}\cdot\n{2}{10.8}+0.5\cdot\n{3}{9}\cdot(1-\n{4}{0.295})=8.57$$
1 abajo | la mitad es propia
2 arriba | sin riesgo más la prima
3 abajo | lo que cobra el banco
4 arriba | impuesto a la renta
:::
Un proyecto con el riesgo de siempre debe rendir más de 8.6 % al año, en dólares.

## Problemas
### Promedio con pesos
Los dueños ponen 60 % y esperan 12 %. La deuda cuesta 5 % después del impuesto. ¿Cuál es la tasa de la empresa, en porcentaje?
:::respuesta 9.2
Correcto.
:::
:::si 8.5
Es el promedio simple. Los dueños ponen más de la mitad.
:::
:::si 7.8
Cambiaste los pesos: 60 % es de los dueños.
:::
:::pista
La deuda pesa 40 %.
:::
:::solución
$0.6\cdot12+0.4\cdot5=9.2$.
:::
### Deuda después del impuesto
El banco cobra 10 % y la empresa paga 30 % de impuesto a la renta. ¿Cuánto le cuesta la deuda, en porcentaje?
:::respuesta 7
Correcto.
:::
:::si 13
Sumaste el impuesto. El interés lo reduce.
:::
:::si 3
Es lo que ahorra en impuesto.
:::
:::pista
De cada sol de interés recupera 30 céntimos.
:::
:::solución
$10\cdot(1-0.30)=7$.
:::
### Un negocio nuevo
Una distribuidora estable tiene una tasa de 9 %. Evalúa un negocio de tecnología mucho más incierto. ¿Qué tasa usa?
:::opciones
- Una más alta, según el riesgo del negocio nuevo :: Correcto. La tasa depende del riesgo del proyecto, no de quién lo hace.
- La de 9 %, que es la suya :: Es lo que se le exige por distribuir. Así todo negocio arriesgado parece bueno.
- Una más baja, porque es nuevo :: Ser nuevo no lo vuelve seguro.
:::
:::pista
¿Qué exigiría alguien que solo invierte en tecnología?
:::
:::solución
La primera. Se busca lo que se exige a empresas de ese rubro.
:::

## Cuándo no vale
- **Soles con soles y dólares con dólares.** Una tasa en dólares no descuenta flujos en soles.
- **Una empresa familiar** no cotiza en bolsa y su riesgo se estima con otras parecidas. El resultado es un rango.
- **Se informa con dos o tres tasas,** porque medio punto puede cambiar la decisión: [[sensibilidad-supuestos|sensibilidad a los supuestos]].

## Para el informe
:::anota
"Se usó una tasa de 8.6 % en dólares, {1:con mitad de deuda y prima de riesgo de enero de 2026}. {2:Con 10 % el proyecto también conviene}."
1 arriba | de dónde sale
2 abajo | si cambia la decisión
:::

## Dónde leerlo
- Damodaran, <a href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/ctryprem.html" target="_blank" rel="noreferrer">primas de riesgo por país</a>, en inglés. La de Perú es del 5 de enero de 2026.
