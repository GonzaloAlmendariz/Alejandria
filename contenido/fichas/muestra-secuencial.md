---
en: sequential sampling, item-by-item inspection
simbolos: []
alias: [muestreo secuencial, revisión de una en una, inspección secuencial, prueba secuencial de Wald, sequential sampling, SPRT]
preguntas: ["¿Puedo ir revisando y parar cuando esté claro?", "¿Cuándo dejo de revisar expedientes?"]
respuesta: "Se revisa de una en una y se comparan los defectos con dos rectas. Bajo la primera se acepta, sobre la segunda se rechaza y entre ellas se sigue."
formula: |
  $$\n{1}{s\,n-h_1}\qquad\n{2}{s\,n+h_2}$$
  1 abajo | con menos defectos se acepta
  2 abajo | con más se rechaza
  lee | con ene unidades revisadas, se acepta si los defectos no pasan de la primera recta y se rechaza si llegan a la segunda.
figura: muestra-secuencial
confunde:
  - [mirar-antes, "**\"Puedo mirar después de cada unidad y parar cuando me convenga.\"** Es falso. Aquí se mira cada vez porque las rectas ya cuentan con eso. En la otra ficha está qué pasa cuando se mira sin haberlo previsto."]
---
## La idea
Una persona revisa expedientes. Lleva 30 y no hay ningún error. ¿Para qué seguir hasta 80? O lleva 6 y ya van tres. ¿Para qué seguir?

**La revisión de una en una usa todo lo que se sabe en cada momento.** Se anotan en un papel las unidades revisadas y los defectos, y se dibujan dos rectas paralelas:

- **Por debajo de la recta de abajo:** se acepta.
- **Por encima de la de arriba:** se rechaza.
- **En medio:** se revisa otra.

Las rectas salen de lo mismo que cualquier plan: qué calidad es buena, cuál es mala y qué riesgos se aceptan. La pendiente $s$ queda entre las dos calidades. Las distancias $h_1$ y $h_2$ crecen cuando se quieren riesgos menores.

**Es la que menos unidades pide en promedio.** Un ejemplo del manual del NIST: donde un plan simple revisa 52 unidades y tolera 2, el de una en una puede aceptar con 24 si no sale ninguna mala.

## Un ejemplo resuelto
Son datos inventados. Un lote de expedientes es bueno con 2 % de errores y malo con 10 %. Los riesgos son 5 % de rechazar uno bueno y 10 % de aceptar uno malo. Salen estas rectas:
:::anota
$$\n{1}{0.05\,n-1.33}\qquad\n{2}{0.05\,n+1.71}$$
1 abajo | aceptar
2 abajo | rechazar
:::

| Errores hasta ahora | Se acepta desde | Se rechaza hasta |
|--:|--:|--:|
| 0 | 27 expedientes | |
| 1 | 47 | |
| 2 | 67 | 5 |
| 3 | 87 | 25 |

**Sin ningún error, se acepta al llegar a 27.** Con dos errores en los primeros cinco, se rechaza ahí mismo. Con dos errores en 40, se sigue.

**De dónde sale el 27.** Con cero errores hace falta que $0.05n-1.33$ llegue a cero: $1.33/0.05=26.6$.

## Problemas
### Aceptar sin errores
Las rectas son $0.04n-1.2$ para aceptar y $0.04n+1.5$ para rechazar. No ha salido ningún defecto. ¿En qué unidad se acepta?
:::respuesta 30
Correcto.
:::
:::si 25
Dividiste 1 entre 0.04. La recta de aceptar empieza en 1.2.
:::
:::si 38
Usaste la recta de rechazar.
:::
:::pista
$0.04n-1.2=0$.
:::
:::solución
$$\frac{1.2}{0.04}=30$$
:::
### Defectos para rechazar
Con la recta de rechazar $0.05n+1.71$, se llevan 40 unidades revisadas. ¿Con cuántos defectos, como mínimo, se rechaza?
:::respuesta 4
Correcto. La recta marca 3.71, y los defectos son enteros.
:::
:::si 3
Con 3 todavía está por debajo de 3.71.
:::
:::si 2
Ese es el valor de $0.05\cdot40$. Falta sumar 1.71.
:::
:::pista
$0.05\cdot40+1.71$.
:::
:::solución
$$2+1.71=3.71$$
Se necesita el entero que sigue, 4.
:::
### Parar cuando conviene
Un equipo dice que revisará 80 expedientes. En el 25 lleva solo uno malo, y propone parar "porque ya se ve que está bien". No había rectas. ¿Qué se hace?
:::opciones
- Seguir hasta 80, y usar rectas la próxima vez :: Correcto. El plan de 80 se calculó para decidir con las 80.
- Parar, porque 1 de 25 es 4 % :: Con 25 ese 4 % puede venir de lotes muy distintos. Y si fueran tres malos, no habrían propuesto parar.
- Parar y anotar que la muestra era de 25 :: Eso oculta que se paró al ver un resultado que gustó.
:::
:::pista
¿Habrían parado si salían tres malos?
:::
:::solución
La primera. Parar según el resultado solo vale con una regla escrita antes.
:::

## Cuándo no vale
- **La revisión se hace por grupos.** Si llegan 50 a la vez del laboratorio, se usa un plan por etapas.
- **El orden no es al azar.** Los expedientes archivados por fecha pueden traer los malos juntos. Se sortea el orden.
- **La calidad está justo en medio.** Se puede seguir muchísimo sin decidir. Se pone un tope antes de empezar.
- **Presupuesto fijo.** El costo de cada lote no se conoce de antemano.

## En R
```r
rectas <- function(p1, p2, a = 0.05, b = 0.10) {
  k <- log(p2 * (1 - p1) / (p1 * (1 - p2)))
  c(h1 = log((1 - a) / b), h2 = log((1 - b) / a), s = log((1 - p1) / (1 - p2))) / k
}
r <- rectas(0.02, 0.10); round(r, 2)                            # 1.33 1.71 0.05
ceiling((0:3 + r["h1"]) / r["s"])                               # 27 47 67 87
floor((2:3 - r["h2"]) / r["s"])                                 # 5 25
```

## Para el informe
:::anota
"Los expedientes se revisaron {1:de uno en uno, en orden sorteado, con reglas de aceptación y rechazo fijadas antes}. {2:Se decidió con 34 en promedio}. {3:El tope era 120, y se llegó a él en una oficina}."
1 arriba | por qué se podía parar
2 abajo | lo que se ahorró
3 abajo | el caso sin decisión
:::

## Dónde leerlo
- <a href="https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc26.htm" target="_blank" rel="noreferrer">Manual de estadística del NIST, planes secuenciales</a>, abierto. Las fórmulas de las rectas y el ejemplo de las 24 unidades.
