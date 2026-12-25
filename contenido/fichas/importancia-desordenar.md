---
en: permutation feature importance
simbolos: []
alias: [importancia por permutación, permutation importance, importancia al desordenar, qué usa el modelo, variable importance, vip, caja negra, abrir la caja negra]
preguntas: ["¿Qué variables usa un modelo que no se puede leer?", "¿Cómo sé si una variable le sirve al modelo?"]
respuesta: "Se desordena una variable y se mira cuánto empeora el modelo. Si empeora mucho, dependía de ella. No dice en qué sentido ni si es una causa."
formula: |
  $$\n{1}{14}-\n{2}{10}=\n{3}{4}$$
  1 arriba | error con la variable desordenada
  2 abajo | error con los datos como son
  3 arriba | cuánto dependía de ella
  lee | catorce menos diez da cuatro.
figura: importancia-desordenar
confunde:
  - [importancia-variables, "Reparte lo que explica una regresión y siempre suma el total. Esta sirve con cualquier modelo y no suma nada fijo."]
  - [permutacion, "También baraja, pero para saber si una diferencia pudo salir por azar. Aquí se baraja para romper una variable."]
---
## La idea
Un bosque de 500 árboles no tiene coeficientes que leer. Se le puede preguntar de otra manera: **¿qué tan mal te iría sin saber la edad?**

1. Se mide el error del modelo con datos que no vio.
1. Se baraja la columna de la edad. Cada persona queda con la edad de otra.
1. Se mide otra vez. No se vuelve a ajustar nada.
1. Lo que subió el error es la importancia. Se repite con varias barajadas y se promedia.

**Lo que no dice:**
- **El sentido.** Puede subir o bajar la predicción. Para eso está [[efecto-en-modelo]].
- **Si es una causa.** Dice qué usó el modelo para adivinar.
- **Cuánto valdría un modelo sin ella.** Si se ajustara de nuevo, otra variable podría reemplazarla.

**La trampa de las variables parecidas.** Si el ingreso y el gasto dicen casi lo mismo, al barajar uno el modelo se apoya en el otro. Las dos salen con poca importancia, aunque juntas sean lo principal. Se barajan juntas.

## Un ejemplo resuelto
Un modelo predice el gasto en salud. El error al cuadrado con datos apartados es 100. Datos inventados.

| Se desordena | Error | Importancia |
|:--|--:|--:|
| Edad | 140 | 40 |
| Ingreso | 108 | 8 |
| Gasto total | 110 | 10 |
| Ingreso y gasto total, juntos | 165 | **65** |
| Día de la entrevista | 100 | 0 |

Con la lista de una en una, la edad queda primera, muy por delante. **Juntos, el ingreso y el gasto total importan más que la edad.** Por separado, cada uno tapa la ausencia del otro.

:::anota
$$\n{1}{165-100}=65\qquad\n{2}{8+10}=18$$
1 arriba | las dos a la vez
2 abajo | una por una, y sumadas
:::

## Problemas
### Importancia
El error de un modelo es 25. Con la distancia desordenada, en cuatro barajadas, da 31, 29, 33 y 31. ¿Cuánto es la importancia de la distancia?
:::respuesta 6 0.05
Correcto.
:::
:::si 31
Ese es el error promedio con la variable barajada. Falta restar 25.
:::
:::si 8
Usaste la peor barajada. Se promedian las cuatro.
:::
:::pista
El promedio de las cuatro es 31.
:::
:::solución
$31-25=6$.
:::
### En veces
El error pasa de 40 a 60 al desordenar la zona. ¿Por cuánto se multiplica?
:::respuesta 1.5 0.01
Correcto.
:::
:::si 20
Esa es la diferencia. Se pide la división.
:::
:::si 0.67
Está al revés: 40 entre 60.
:::
:::pista
$60/40$.
:::
:::solución
$1.5$. En veces se puede comparar entre modelos con distintas unidades. Un 1 quiere decir que no la usa.
:::
### Una variable sin importancia
En un modelo de deserción, "ingreso del hogar" sale con importancia cero. También están "tipo de vivienda" y "bienes del hogar". El informe dice: "el ingreso no influye en la deserción". ¿Qué está mal?
:::opciones
- Las otras dos dicen casi lo mismo que el ingreso :: Correcto. El modelo se apoya en ellas. Además, importancia no es influencia.
- Nada, el resultado es cero :: Cero para este modelo, que tiene dos reemplazos.
- Falta barajar más veces :: Con más barajadas daría lo mismo.
:::
:::pista
¿Con qué adivina el modelo cuando pierde el ingreso?
:::
:::solución
Se barajan las tres juntas y se informa "situación económica del hogar" como un grupo.
:::

## Cuándo no vale
- **Con los mismos datos del ajuste,** un modelo que memorizó da importancia a puro ruido. Se usa con datos apartados.
- **Barajar crea personas imposibles,** como un niño de 6 años con tres hijos. El modelo responde cualquier cosa ahí.
- **Si el modelo predice mal,** la importancia no dice nada útil.
- **Las importancias no suman el total** y no se convierten en "la edad explica el 40 %".

## En R
```r
set.seed(1); n <- 2000
edad <- rnorm(n); ing <- rnorm(n); gas <- ing + rnorm(n, 0, 0.2); y <- 6 * edad + 4 * ing + 4 * gas + rnorm(n, 0, 10)
b <- data.frame(y, edad, ing, gas); m <- lm(y ~ ., b[1:1000, ]); p <- b[1001:2000, ]
err <- function(d) mean((d$y - predict(m, d))^2)
baraja <- function(v) mean(replicate(30, { d <- p; d[v] <- d[sample(nrow(d)), v]; err(d) })) - err(p)
round(c(edad = baraja("edad"), ing = baraja("ing"), gas = baraja("gas"), juntas = baraja(c("ing", "gas"))))
# con cualquier modelo: vip::vi_permute() o iml::FeatureImp
```

## Para el informe
"El modelo depende sobre todo de la situación económica del hogar y de la edad. Esto describe qué usa para predecir, y no qué causa el gasto."

## Dónde leerlo
<a href="https://christophm.github.io/interpretable-ml-book/feature-importance.html" target="_blank" rel="noreferrer">Interpretable Machine Learning</a>, de Christoph Molnar, es un libro abierto. Este capítulo discute con qué datos medirla y qué hacer con las variables parecidas. En inglés.
