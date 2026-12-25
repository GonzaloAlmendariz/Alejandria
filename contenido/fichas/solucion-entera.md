---
en: integer programming
simbolos: []
alias: [programación entera, integer programming, variables de sí o no, redondeo de una solución, costo fijo, branch and bound, ramificación y acotamiento]
preguntas: ["El plan óptimo sale 1.5 camionetas. ¿Qué hago?", "¿Puedo redondear la solución?"]
respuesta: "Es un plan en que las cantidades van completas. Redondear puede pasarse de los límites o perder el mejor plan, así que se busca entre los enteros."
confunde:
  - [reparto-lineal, "Allí se admiten fracciones y basta con mirar las esquinas. Aquí el mejor plan puede estar en otro lugar."]
  - [presupuesto-limitado, "Es un caso con un solo límite, el dinero, y proyectos que entran o no entran."]
---
## La idea
No se compra camión y medio. Lo primero que se piensa es redondear, y a veces sirve: 412.6 cuadernos son 412. **Con cantidades pequeñas, redondear falla de dos maneras:** el plan ya no entra en el presupuesto, o entra y hay uno mejor lejos de ahí.

**El plan con fracciones no se tira.** Da un techo: ningún plan entero lo supera.
:::anota
$$\n{1}{\text{mejor plan entero}}\;\le\;\n{2}{\text{mejor plan con fracciones}}$$
1 abajo | lo que se busca
2 arriba | se calcula rápido
:::
Si un plan entero queda muy cerca del techo, no vale la pena seguir buscando.

**Las variables de sí o no** sirven para lo que aparece de golpe. Si $z$ vale 1 cuando se abre un local y 0 cuando no, su alquiler es $5000z$.

## Un ejemplo resuelto
Una red de salud inventada tiene 240 mil soles y 6 técnicos.

| | Cuesta (miles) | Técnicos | Comunidades |
|:--|--:|--:|--:|
| Camión | 60 | 1 | 5 |
| Brigada a pie | 40 | 2 | 4 |

Con fracciones, el mejor plan es 3 camiones y 1.5 brigadas: 21 comunidades.

| Plan | Cuesta | Técnicos | Comunidades |
|:--|--:|--:|--:|
| Redondear hacia arriba: 3 y 2 | **260** | **7** | no se puede |
| Redondear hacia abajo: 3 y 1 | 220 | 5 | 19 |
| **4 camiones y ninguna brigada** | 240 | 4 | **20** |

:::anota
$$\n{1}{19}<\n{2}{20}<\n{3}{21}$$
1 abajo | al redondear
2 arriba | el mejor plan entero
3 abajo | el techo
:::
El mejor plan no está junto al de fracciones: **no tiene ninguna brigada.**

## Problemas
### Techo de un plan
El mejor plan con fracciones llega a 47.8 visitas. Cada actividad hace un número entero de visitas. ¿A cuántas puede llegar, como mucho, un plan entero?
:::respuesta 47 0.001 visitas
Correcto.
:::
:::si 48
Pasaría el techo de 47.8, y eso no es posible.
:::
:::pista
No puede superar 47.8.
:::
:::solución
El mayor entero que no pasa de 47.8 es 47. Si ya tienes un plan de 47, es el mejor.
:::
### Buses para un evento
Hay que llevar a 186 personas en buses de 45 asientos. ¿Cuántos buses se contratan?
:::respuesta 5 0.001 buses
Correcto. El último va con 6 personas. Tal vez convenga una camioneta.
:::
:::si 4
Quedarían 6 personas sin asiento.
:::
:::pista
$186/45=4.13$.
:::
:::solución
Se redondea hacia arriba, porque nadie puede quedarse.
:::
### Local que se abre o no
Un local puede atender hasta 100 personas, pero solo si se abre. Con $x$ personas atendidas y $z$ igual a 1 si se abre y 0 si no, ¿qué límite lo dice?
:::opciones
- $x\le100z$ :: Correcto. Si $z=0$, no atiende a nadie. Si $z=1$, hasta 100.
- $x\le100+z$ :: Con el local cerrado permitiría atender a 100.
- $x\ge100z$ :: Obligaría a atender a 100 o más si se abre.
:::
:::pista
Prueba con $z=0$.
:::
:::solución
Así el programa solo cuenta atenciones donde también cuenta el alquiler.
:::

## Cuándo no vale
- **Las cantidades son grandes.** Redondear cambia muy poco y ahorra trabajo.
- **Hay muchas variables de sí o no.** Con 30 hay más de mil millones de combinaciones. El programa descarta grupos enteros, pero puede tardar.
- **El precio de un recurso ya no se lee igual.** Los de [[precio-sombra]] son para planes con fracciones.

## En R
```r
library(lpSolve)
usa <- rbind(dinero = c(60, 40), tecnicos = c(1, 2)); hay <- c(240, 6)
a <- lp("max", c(5, 4), usa, "<=", hay); b <- lp("max", c(5, 4), usa, "<=", hay, all.int = TRUE)
a$solution; a$objval                           # 3 y 1.5; llega a 21
b$solution; b$objval                           # 4 y 0; llega a 20
```

## Para el informe
"El mejor plan con unidades completas compra 4 camiones y llega a 20 comunidades. Ningún plan con este presupuesto puede llegar a más de 21."

## Dónde leerlo
El <a href="https://ocw.mit.edu/courses/15-066j-system-optimization-and-analysis-for-manufacturing-summer-2003/fb8539fd7971923e21b2a034fb1a104e_lec9_integer_linear_prog.pdf" target="_blank" rel="noreferrer">material de un curso del MIT</a> muestra cuándo falla el redondeo y cómo se descartan grupos de planes con el techo. En inglés.
