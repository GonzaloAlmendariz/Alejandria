---
en: shift-share design, Bartik instrument
simbolos: ["s", "g", "z"]
alias: [exposición a un choque, choque por exposición, shift-share, bartik, instrumento bartik, efecto de una crisis por zonas, participación y cambio]
preguntas: ["Un cambio de precios afectó a todo el país, ¿cómo mido su efecto por provincia?"]
respuesta: "Un mismo choque golpea distinto según a qué se dedica cada lugar. Se multiplica el peso de cada actividad por lo que cambió, y se suma."
formula: |
  $$z=\sum_k\n{1}{s_k}\cdot\n{2}{g_k}$$
  1 arriba | cuánto pesa la actividad en el lugar
  2 abajo | cuánto cambió en todo el país
  lee | la exposición es la suma, actividad por actividad, de su peso en el lugar por su cambio en el país.
figura: exposicion-choque
confunde:
  - [iv, "Un instrumento es cualquier cosa que mueve el programa y no toca el resultado por otro lado. Esta es una manera frecuente de construir uno."]
  - [omitida, "**\"Como el choque vino de afuera, no falta controlar nada.\"** Es falso. El choque vino de afuera, pero los lugares textiles pueden ser distintos en otras cosas. La otra ficha explica qué pasa cuando una de esas cosas se queda fuera."]
---
## La idea
Cae el precio de los textiles. No hay ninguna provincia a la que no le toque, así que no hay grupo de control. Pero a una provincia donde la mitad trabaja en textiles le pega mucho más que a otra donde trabaja el 5 %.

Con eso se construye un número para cada lugar, su **exposición**:

- $s_k$: **El peso de cada actividad** en ese lugar, medido antes del choque.
- $g_k$: **El cambio de esa actividad en todo el país.**

Después se compara si a los lugares más expuestos les fue peor. En inglés se llama *shift-share* o diseño de Bartik.

**Por qué no usar lo que cambió en la provincia.** Porque ahí se mezclan el choque y lo propio de la provincia: un mal gobierno, una sequía. La exposición usa solo lo que venía de afuera.

**Qué hay que creer.** Basta una de estas dos cosas, y el informe tiene que decir cuál:

| Se apoya en | Hay que creer que | Se revisa |
|:--|:--|:--|
| Los pesos | Sin el choque, los lugares textiles habrían seguido igual que los demás | Si antes del choque iban parejos |
| Los choques | A qué actividad le tocó subir o bajar fue casi al azar | Que haya muchas actividades y ninguna domine |

## Un ejemplo resuelto
Una provincia, con cifras inventadas:

| Actividad | Peso | Cambio en el país | Aporte |
|:--|--:|--:|--:|
| Agricultura | 0.5 | 10 % | 5 |
| Textiles | 0.3 | −20 % | −6 |
| Otros | 0.2 | 0 % | 0 |

:::anota
$$z=\n{1}{0.5\cdot10}+\n{2}{0.3\cdot(-20)}=-1$$
1 arriba | la agricultura ayuda
2 abajo | los textiles quitan más
:::
Su exposición es −1 %. Se calcula igual para todas las provincias, y se ve si las de exposición más baja perdieron más empleo.

**Cuántos choques hay de verdad.** Cien provincias y tres actividades son, en el fondo, tres hechos. Con los pesos promedio en el país se calcula el número que cuenta:
:::anota
$$\frac{1}{\sum_k\n{1}{\bar s_k^{\,2}}}=\frac1{0.5^2+0.3^2+0.2^2}=2.6$$
1 abajo | peso de cada actividad en el país
:::
Si las actividades pesan en el país lo mismo que en esta provincia, son 2.6 choques. Es muy poco para tratarlos como al azar. Habría que apoyarse en los pesos.

## Problemas
### Exposición de una provincia
En una provincia, la minería pesa 0.4, la pesca 0.1 y el resto 0.5. En el país la minería sube 30 %, la pesca baja 10 % y el resto no cambia. ¿Cuál es su exposición, en porcentaje?
:::respuesta 11
Correcto.
:::
:::si 20
Sumaste los cambios sin sus pesos.
:::
:::si 13
La pesca bajó. Su aporte se resta.
:::
:::pista
Multiplica cada peso por su cambio. La pesca aporta con signo menos.
:::
:::solución
$0.4\cdot30-0.1\cdot10+0.5\cdot0=11$.
:::
### Choques que cuentan
En el país hay tres actividades, con pesos 0.5, 0.25 y 0.25. ¿A cuántos choques equivalen? Usa un decimal.
:::respuesta 2.7 0.06
Correcto.
:::
:::si 3
Es el número de actividades. Una pesa más, y eso lo reduce.
:::
:::si 0.375
Es la suma de los cuadrados. Falta dividir uno entre ella.
:::
:::pista
$0.25+0.0625+0.0625=0.375$.
:::
:::solución
$1/0.375=2.67$.
:::
### En qué se apoya
Un estudio usa cuatro actividades y 200 provincias. Dice que es sólido porque tiene 200 casos. ¿Qué le falta?
:::opciones
- Mostrar que antes del choque las provincias muy expuestas iban igual que las demás :: Correcto. Con cuatro choques no hay nada casi al azar. Todo se apoya en los pesos, y eso es lo que se revisa.
- Encuestar más provincias :: Los choques seguirían siendo cuatro.
- Usar los pesos de después del choque :: El choque ya los cambió. Se usan los de antes.
:::
:::pista
¿Cuántos choques distintos hubo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Los lugares expuestos ya iban distinto.** Las zonas textiles pueden venir perdiendo empleo hace veinte años. Se mira la historia, como en [[paralelas|tendencias paralelas]].
- **Los pesos no suman uno.** Si solo se cuentan las industrias, un lugar con poca industria sale poco expuesto por eso. Se agrega esa suma como control.
- **El error estándar usual queda chico.** Dos provincias con la misma mezcla reciben los mismos choques, aunque estén lejos. Hay fórmulas hechas para este diseño.

## Para el informe
:::anota
"{1:Ninguna provincia quedó libre de la caída de precios}. Comparamos según cuánto pesaban los textiles en cada una {2:antes de la caída}. Las más expuestas {3:venían con la misma tendencia que las demás} hasta ese año."
1 arriba | por qué no hay grupo de control
2 abajo | los pesos no pueden ser posteriores
3 abajo | la prueba que sostiene la comparación
:::

## Dónde leerlo
- Borusyak, Hull y Jaravel, 2025, <a href="https://nber.org/system/files/working_papers/w33236/w33236.pdf" target="_blank" rel="noreferrer">A practical guide to shift-share instruments</a>, en inglés. Trae una lista de revisión para cada manera de justificarlo.
