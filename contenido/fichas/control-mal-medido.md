---
en: residual confounding, measurement error in covariates
simbolos: ["\\rho", "r"]
alias: [residual confounding, confusión residual, control con error de medición, controlar a medias, validez incremental, incremental validity]
preguntas: ["Controlé por nivel socioeconómico y el efecto sigue. ¿Es real?", "¿Basta con incluir la variable en la regresión?"]
respuesta: "Un control mal medido controla solo una parte. Lo que no logra quitar se queda en el coeficiente de la otra variable, que parece tener un efecto propio."
formula: |
  $$\n{1}{0.60}\;\to\;\n{2}{0.37}\;\to\;\n{3}{0}$$
  1 arriba | sin control
  2 abajo | con el control a medio medir
  3 arriba | con el control bien medido
  lee | de cero punto sesenta a cero punto treinta y siete, y a cero.
figura: control-mal-medido
confunde:
  - [omitida, "Ahí el control no está. Aquí está, y aun así queda una parte sin quitar."]
  - [error-en-x, "**\"El error de medición siempre achica los efectos.\"** Achica el de la variable mal medida. A la que está a su lado puede agrandarla."]
---
## La idea
Los niños con más libros en casa sacan mejores notas. Las familias con más recursos tienen más libros y pagan más apoyo escolar. Se controla por recursos y el efecto de los libros baja, pero no desaparece. Muchos informes concluyen: "los libros importan por sí mismos".

**Falta preguntar cómo se midieron los recursos.** Si fue con una sola pregunta, dos familias con la misma respuesta todavía tienen recursos distintos. La que tiene más, tiene también más libros. La regresión le atribuye a los libros esa diferencia que el control no vio.

Supón que los libros no hacen nada y todo viene de los recursos. Con las variables en desviaciones estándar, el coeficiente de los libros será:
:::anota
$$\frac{\rho\,(\n{1}{1-r})}{1-\rho^2r}$$
1 arriba | lo que el control no mide
:::

Aquí $\rho$ es la correlación entre libros y recursos, y $r$ la fiabilidad con que se midieron los recursos, entre 0 y 1. Todo está expresado como parte del efecto de los recursos.

**Con más casos empeora la conclusión.** El coeficiente falso no baja con la muestra, y su margen de error sí. En un estudio de simulación, con un control de fiabilidad 0.4, el efecto falso resultó significativo el 48 % de las veces con 3000 casos y el 76 % con 30 mil, en vez de 5 %.

## Un ejemplo resuelto
La correlación entre libros y recursos es 0.6. Los libros no tienen ningún efecto. Son datos inventados.

| Fiabilidad del control | Coeficiente de los libros |
|:--|--:|
| 0, no se controló | 0.60 |
| 0.5, una pregunta | 0.37 |
| 0.8, un índice bueno | 0.17 |
| 1, sin error | 0.00 |

:::anota
$$\frac{0.6\cdot\n{1}{0.5}}{1-0.36\cdot0.5}=0.37$$
1 arriba | la mitad de los recursos quedó sin medir
:::

**Con la mitad bien medida no se quita la mitad del problema.** Queda 0.37 de 0.60, más de la mitad.

**Qué se hace:** medir el control con varias preguntas, decir su fiabilidad en el informe y repetir la cuenta con fiabilidades supuestas. Si el efecto desaparece con 0.7, no hay mucho que afirmar. Un modelo con variables que no se ven, [[modelo-estructural]], hace esa corrección de una vez.

## Problemas
### Lo que queda
La correlación entre la variable y el control es 0.5, y la fiabilidad del control es 0.5. La variable no tiene efecto. ¿Qué coeficiente sale?
:::respuesta 0.286 0.006
Correcto.
:::
:::si 0
Eso saldría con un control sin error.
:::
:::si 0.5
Eso saldría sin ningún control.
:::
:::si 0.25
Falta dividir entre $1-0.25\cdot0.5$.
:::
:::pista
$0.5\cdot0.5/(1-0.125)$.
:::
:::solución
$0.25/0.875=0.286$. Parece un efecto propio, y es lo que el control dejó pasar.
:::
### Qué parte se quitó
Sin control, el coeficiente es 0.50. Con el control, 0.20. ¿Qué porcentaje del coeficiente quitó el control?
:::respuesta 60 0.5 %
Correcto.
:::
:::si 40
Ese es el porcentaje que quedó.
:::
:::si 30
Son 30 centésimas. Falta dividirlas entre 0.50.
:::
:::pista
$(0.50-0.20)/0.50$.
:::
:::solución
$0.30/0.50=60\,\%$. Si un control imperfecto quitó tanto, uno mejor puede quitar el resto.
:::
### Una muestra enorme
Con 200 mil registros, el efecto sigue siendo significativo después de controlar por "zona urbana o rural" en lugar del ingreso. ¿Qué dice eso?
:::opciones
- Poco: con tantos casos, lo que el control deja pasar también sale significativo :: Correcto. La muestra reduce el azar, no el problema del control.
- Que el efecto es real :: La significancia descarta el azar. No descarta que quede ingreso sin controlar.
- Que el ingreso no importaba :: Dentro de la zona urbana hay ingresos muy distintos.
:::
:::pista
¿Dos hogares urbanos tienen el mismo ingreso?
:::
:::solución
Zona es una medida muy gruesa del ingreso. Se busca una mejor, o se hace un análisis de sensibilidad como [[no-medido]].
:::

## Cuándo no vale
- **Con sorteo** no hace falta: el grupo no tiene relación con los recursos, estén bien o mal medidos.
- **Si la variable de interés también tiene error,** los dos problemas se mezclan y el coeficiente puede salir más alto o más bajo.
- **Si lo que decide es lo medido y no lo verdadero,** controlar por lo medido basta. Una beca que se asigna por puntaje se controla con el puntaje.
- **No todo se arregla con fiabilidad.** Un control puede estar muy bien medido y ser el equivocado: [[malos]].

## En R
```r
queda <- function(rho, r) rho * (1 - r) / (1 - rho^2 * r)
round(queda(0.6, c(0, 0.5, 0.8, 1)), 2)              # 0.60 0.37 0.17 0.00
round(queda(0.5, 0.5), 3)                            # 0.286
set.seed(4); n <- 1e5; recursos <- rnorm(n)
libros <- 0.6 * recursos + 0.8 * rnorm(n)
nota <- recursos + rnorm(n); pregunta <- recursos + rnorm(n)   # fiabilidad 0.5
round(coef(lm(nota ~ libros + pregunta))[2], 2)      # cerca de 0.37
```

## Para el informe
"El control por nivel socioeconómico usa una sola pregunta. Es posible que parte de la asociación restante se deba a diferencias económicas que esa pregunta no recoge."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4816570/" target="_blank" rel="noreferrer">Westfall y Yarkoni</a> muestran con simulaciones cuántas veces un control con error lleva a afirmar un efecto que no existe. En inglés.
