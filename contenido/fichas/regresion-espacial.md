---
en: spatial regression, spatial error model, spatial lag model, spillovers
simbolos: ["ρ"]
alias: [regresión espacial, modelo de rezago espacial, modelo de error espacial, SAR, efectos espaciales, errores de Conley, econometría espacial, spatial lag]
preguntas: ["Mis datos son distritos. ¿Puedo usar una regresión común?", "¿Cómo mido si lo de un distrito afecta al vecino?"]
respuesta: "Si los residuos de distritos vecinos se parecen, los errores estándar salen chicos. Primero se busca qué variable falta. Después se corrige el error o se modela la influencia entre vecinos."
formula: |
  $$y=\n{1}{\rho\,\tilde y}+x\beta+e\;\Rightarrow\;\text{efecto total}=\frac{\beta}{\n{2}{1-\rho}}$$
  1 arriba | lo que llega de los vecinos
  2 abajo | el efecto va y vuelve
  lee | el resultado depende de ro por el promedio de los vecinos, más el efecto propio. El efecto total es beta entre uno menos ro.
confunde:
  - [agrupados, "Es el mismo problema: casos que se parecen y se cuentan como independientes. Ahí los grupos no se tocan. Aquí cada distrito se parece a sus propios vecinos."]
---
## La idea
Una regresión común supone que los errores de dos distritos no se relacionan. En un mapa casi nunca es cierto.

**Primero se mira.** Se hace la regresión, se guardan los residuos y se calcula su [[moran|índice de Moran]]. Si es cercano a cero, no hay nada que corregir.

**Si no, hay tres salidas,** en este orden:

**1. Buscar lo que falta.** Los residuos parecidos suelen señalar una variable que no se puso: altura, clima, la región. Agregarla puede resolverlo todo.

**2. Corregir el error estándar.** El coeficiente se queda igual y cambia su margen. Se agrupan los distritos por provincia, o se usan errores que admiten relación hasta cierta distancia, llamados de Conley.

**3. Modelar la influencia.** Solo si hay una razón para creer que lo que pasa en un distrito cambia al de al lado, como un contagio, un precio o una política que se copia. Ahí entra $\rho$.

**Con $\rho$, el coeficiente no es el efecto.** Si un distrito mejora, mejoran sus vecinos, y eso le vuelve a él. Cuando $x$ sube uno en todos los distritos, el efecto total es $\beta/(1-\rho)$.

## Un ejemplo resuelto
En 200 distritos inventados se explica la matrícula en secundaria con el gasto municipal.

| Modelo | Coeficiente | Error estándar | $z$ | Moran de los residuos |
|:--|--:|--:|--:|--:|
| Regresión común | 0.80 | 0.20 | 4.0 | 0.45 |
| Con altura y región | 0.50 | 0.18 | 2.8 | 0.12 |
| Igual, con error por provincia | 0.50 | 0.26 | 1.9 | |

El efecto pasó de "clarísimo" a dudoso. La mayor parte del cambio vino de la primera salida: los distritos altos gastan menos y también matriculan menos.

**No hay fila con $\rho$** porque nadie propuso cómo el gasto de un distrito matricularía a los alumnos del vecino. Sin esa razón, el modelo atribuye a "influencia" lo que falta medir.

## Problemas
### Efecto total con vecinos
Un modelo da $\beta=3$ y $\rho=0.25$. Si $x$ sube uno en todos los distritos, ¿cuánto sube $y$ en total?
:::respuesta 4
Correcto.
:::
:::si 3
Ese es el primer golpe. Falta lo que vuelve por los vecinos.
:::
:::si 3.75
Contaste una sola vuelta, $3\cdot1.25$. El efecto sigue yendo y viniendo, cada vez más chico.
:::
:::pista
$3/(1-0.25)$.
:::
:::solución
$3/0.75=4$.
:::
### Residuos con patrón
Los residuos de una regresión tienen un índice de Moran de 0.4. ¿Qué se prueba primero?
:::opciones
- Agregar variables que cambien por zona, como altura o clima :: Correcto. Es lo que más veces lo explica, y corrige también el coeficiente.
- Un modelo con influencia entre vecinos :: Supone un mecanismo. Sin una razón, disfraza una variable que falta.
- Quitar los distritos de los bordes :: No cambia que los demás se parezcan.
:::
:::pista
¿Qué comparten dos distritos cercanos?
:::
:::solución
Después se vuelve a calcular el índice. Si queda algo, se corrige el error estándar.
:::
### Programa que llega al distrito vecino
Un programa se da en 50 distritos y la gente de al lado también lo aprovecha. ¿Qué pasa al comparar con los vecinos sin programa?
:::opciones
- El efecto sale menor que el real :: Correcto. El grupo de comparación también mejoró un poco.
- El efecto sale mayor :: Pasaría si el programa le quitara algo al vecino.
- No cambia nada si se sortearon los distritos :: El sorteo no impide que el beneficio cruce el límite.
:::
:::pista
¿Los vecinos quedaron sin nada?
:::
:::solución
Se deja una franja sin usar alrededor de cada distrito, o se mide el derrame a propósito: [[derrames]].
:::

## Cuándo no vale
- **Con datos de una encuesta,** pocas veces hay suficientes puntos en cada zona. Lo habitual es el error por conglomerado.
- **Un $\rho$ distinto de cero no prueba contagio.** También sale si vecinos parecidos responden a lo mismo.
- **Los efectos por zona** pueden llevarse la variable que interesa, si esta cambia poco dentro de cada una.
- **Los coeficientes son de distritos,** no de personas: [[falacia-ecologica|falacia ecológica]].

## En R
```r
total <- function(b, r) b / (1 - r); total(3, .25)                       # 4
sum(3 * .25^(0:20))                                                      # 4: ida y vuelta, muchas veces
```
Con un mapa: `spdep::lm.morantest(modelo, pesos)` revisa los residuos, `fixest::feols(..., vcov = conley(50))` corrige el error hasta 50 km, y `spatialreg::lagsarlm()` estima $\rho$.

## Para el informe
"Los residuos de distritos vecinos se parecían, así que se agregaron la altura y la región, y los errores estándar se agruparon por provincia. Con esos ajustes el coeficiente baja de 0.80 a 0.50 y deja de ser concluyente."

## Dónde leerlo
<a href="https://r-spatial.org/book/16-SpatialRegression.html" target="_blank" rel="noreferrer">Spatial Data Science, capítulo 16</a>, de Pebesma y Bivand, en inglés: modelos con zonas vecinas y el riesgo de que absorban la variable de interés.
