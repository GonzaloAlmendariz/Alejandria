---
en: dual-axis charts
simbolos: ["I_t"]
alias: [doble eje, dos ejes, eje secundario, gráfico de dos escalas, dual axis, segundo eje, líneas que se cruzan]
preguntas: ["¿Puedo poner dos medidas distintas en el mismo gráfico?", "¿Qué hago con soles y porcentajes juntos?"]
respuesta: "Con dos ejes verticales, quien dibuja elige dónde se cruzan las líneas. Dos series cualesquiera pueden parecer relacionadas. Es mejor hacer dos gráficos, o pasarlas a índice."
formula: |
  $$I_t=100\cdot\frac{\n{1}{x_t}}{\n{2}{x_0}}$$
  1 arriba | el valor de cada año
  2 abajo | el del primer año
  lee | el índice de un año es cien veces su valor dividido entre el del primer año.
figura: doble-eje
confunde:
  - [correlacion, "Que dos líneas suban juntas en un gráfico depende de cómo se dibujen los ejes. La correlación no: se calcula con los datos."]
---
## La idea
Se quiere mostrar en un gráfico el presupuesto, en millones de soles, y la pobreza, en porcentaje. Se pone un eje a cada lado. El problema es que **cada eje se puede estirar y mover por separado**. Con los mismos datos, las líneas se cruzan en 2022, en 2025 o nunca, según lo que elija quien dibuja.

El lector no ve esa decisión. Ve dos líneas que se juntan y entiende que una causa la otra.

**Hay estudios sobre esto.** En uno, con 15 personas, el gráfico de dos ejes encimados fue el que peor se leyó entre cuatro maneras de mostrar dos escalas.

**Qué hacer en su lugar:**

| Si interesa | Se usa |
|:--|:--|
| Cada serie por su cuenta | Dos gráficos, uno encima del otro, con los mismos años |
| Cuál creció más | Un índice: las dos empiezan en 100 |
| Si se mueven juntas | Una nube de puntos, un punto por año |
| Una sola serie | Esa línea, y la otra contada en una frase |

**El índice** pone a las dos en la misma unidad: cuánto cambiaron respecto del comienzo. Así sí comparten el eje.

## Un ejemplo resuelto
En cinco años el presupuesto pasó de 40 a 52 millones, y la pobreza, de 30 % a 27 %.
:::anota
$$100\cdot\frac{52}{40}=\n{1}{130}\qquad100\cdot\frac{27}{30}=\n{2}{90}$$
1 arriba | el presupuesto subió 30 %
2 abajo | la pobreza bajó 10 %
:::

Con un índice se lee que el presupuesto creció 30 % y que la pobreza se redujo en una décima parte. Con dos ejes a gusto, las dos líneas podían parecer iguales de empinadas.

## Problemas
### Índice de un precio
Un pasaje costaba 80 soles en 2020 y cuesta 92 en 2026. Con 2020 igual a 100, ¿cuál es el índice de 2026?
:::respuesta 115 0.1
Correcto. Subió 15 %.
:::
:::si 12
Esa es la diferencia en soles.
:::
:::si 87
Dividiste al revés: 80 entre 92.
:::
:::pista
El año base va abajo.
:::
:::solución
$100\cdot92/80=115$.
:::
### Líneas que se cruzan
Un gráfico con dos ejes muestra que la línea del desempleo cruza a la de la inflación en marzo. ¿Qué pasó en marzo?
:::opciones
- Nada que se sepa: el cruce depende de cómo se eligieron los ejes :: Correcto. Moviendo un eje, el cruce pasa a otro mes.
- El desempleo superó a la inflación :: Si estuvieran en el mismo eje, sí. Aquí cada línea se lee en el suyo.
- Una empezó a causar la otra :: Un cruce de líneas nunca dice eso.
:::
:::pista
¿Se puede mover ese cruce sin tocar los datos?
:::
:::solución
Las dos están en porcentaje, así que cabían en un solo eje. Ahí el cruce sí querría decir algo.
:::
### Presupuesto y matrícula
Un cliente pide "un solo gráfico" con el gasto por alumno y la tasa de matrícula de diez años. ¿Qué le propones?
:::opciones
- Dos gráficos juntos, con los años alineados :: Correcto. Es una sola figura, y cada serie se lee en su eje.
- Dos ejes, con una nota que lo explique :: La nota se lee después de mirar, si se lee.
- Dividir una entre la otra :: Gasto entre tasa no tiene un significado claro.
:::
:::pista
"Un solo gráfico" ¿es una sola figura o un solo eje?
:::
:::solución
Los dos paneles comparten el eje de los años. Si se quiere señalar un año, una línea vertical cruza ambos.
:::

## Cuándo no vale
- **Si los dos ejes son la misma cosa** en otra unidad, como soles y dólares al mismo cambio o grados en dos escalas, no hay engaño.
- **El índice depende del año base.** Si ese año fue raro, todo se ve raro. Se prueba con otro.
- **Un índice esconde el tamaño.** Pasar de 1 a 3 casos es un índice de 300.
- **Con valores que cruzan el cero,** como una ganancia que fue pérdida, el índice no tiene sentido.

## En R
```r
d <- data.frame(ano = 2021:2025, pres = c(40, 43, 47, 50, 52), pobreza = c(30, 30, 29, 28, 27))
d$i_pres <- 100 * d$pres / d$pres[1]; d$i_pob <- 100 * d$pobreza / d$pobreza[1]; tail(d, 1)    # 130 y 90
matplot(d$ano, d[c("i_pres", "i_pob")], type = "l", lty = 1, ylab = "2021 = 100")
```

## Para el informe
"Entre 2021 y 2025 el presupuesto creció 30 % y la pobreza bajó de 30 % a 27 %." El gráfico: dos paneles con los mismos años, cada uno con su eje.

## Dónde leerlo
<a href="https://www.datawrapper.de/blog/dualaxis" target="_blank" rel="noreferrer">Why not to use two axes</a>, de Datawrapper, en inglés: por qué confunden y cuatro alternativas. La oficina de estadística británica da <a href="https://digitalblog.ons.gov.uk/2019/07/03/dueling-with-axis-the-problems-with-dual-axis-charts" target="_blank" rel="noreferrer">el mismo consejo</a>.
