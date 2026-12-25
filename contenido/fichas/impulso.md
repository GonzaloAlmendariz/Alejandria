---
en: gradient boosting, XGBoost
simbolos: []
alias: [gradient boosting, boosting, xgboost, lightgbm, catboost, árboles en secuencia, árboles en fila, potenciación, tasa de aprendizaje, learning rate, modelo que gana concursos]
preguntas: ["¿Qué es XGBoost?", "¿Cómo aprende un modelo de sus propios errores?"]
respuesta: "Hace árboles muy chicos uno detrás de otro. Cada árbol predice lo que falta corregir, y se suma solo una parte de él para no pasarse."
formula: |
  $$\n{1}{25}+\n{2}{0.5}\cdot\n{3}{10}=30$$
  1 arriba | lo que se predecía hasta ahora
  2 abajo | qué parte de la corrección se acepta
  3 arriba | lo que dice el árbol nuevo
  lee | veinticinco más la mitad de diez da treinta.
figura: impulso
confunde:
  - [bosque, "**\"Más árboles nunca hacen daño.\"** Es cierto en un bosque. Aquí, demasiados árboles memorizan los datos."]
  - [recta, "Los residuos se usan para revisar una recta. Aquí se usan para seguir construyendo el modelo."]
---
## La idea
Se empieza con lo más simple: predecir el promedio para todos. Después se repite:

1. Se calcula **cuánto falta** en cada caso: lo real menos lo predicho.
1. Se ajusta un árbol muy chico a eso que falta. A veces tiene una sola pregunta.
1. Se suma a la predicción **una parte** de lo que dice el árbol.

:::anota
$$\text{nueva}=\n{1}{\text{anterior}}+\n{2}{\eta}\cdot\n{3}{\text{árbol}}$$
1 arriba | la predicción que ya había
2 abajo | la tasa: qué parte se acepta
3 arriba | lo que predice que falta
:::

La letra $\eta$, que se lee "eta", es la **tasa de aprendizaje**. Con 1 se acepta todo y se aprende rápido, también el azar. Con 0.1 o menos hacen falta más árboles y el resultado suele predecir mejor.

**Cuándo parar.** El error con los datos usados siempre baja. El error con datos apartados baja, se detiene y vuelve a subir. Se para ahí.

XGBoost, LightGBM y CatBoost son programas que hacen esto muy rápido, con otros frenos para no memorizar. Suelen ganar los concursos con tablas de datos.

## Un ejemplo resuelto
Cuatro alumnos con 1, 2, 3 y 4 horas de estudio y puntajes 10, 20, 30 y 60. La tasa es 0.5. Son datos inventados.

| Paso | Alumno 1 | Alumno 2 | Alumno 3 | Alumno 4 | Error al cuadrado, en total |
|:--|--:|--:|--:|--:|--:|
| Puntaje real | 10 | 20 | 30 | 60 | |
| Empieza con el promedio | 30 | 30 | 30 | 30 | 1400 |
| Suma el árbol 1 | 25 | 25 | 25 | 45 | 500 |
| Suma el árbol 2 | 20 | 20 | 30 | 50 | 200 |

**El primer árbol.** Lo que falta es $-20$, $-10$, $0$ y $30$. La mejor pregunta es "¿estudia 4 horas?". A los tres que no les corresponde $-10$, y al que sí, $30$. Se suma la mitad:
:::anota
$$\n{1}{30}+0.5\cdot\n{2}{(-10)}=25\qquad30+0.5\cdot30=45$$
1 arriba | el promedio del comienzo
2 abajo | lo que falta, en promedio, en ese grupo
:::

**El segundo árbol** mira lo que falta ahora: $-15$, $-5$, $5$ y $15$. Separa a los dos primeros de los otros dos.

Cada árbol es tonto. La suma ya dibuja la escalera.

## Problemas
### Un paso
La predicción para un caso es 40. El árbol nuevo dice que faltan 12, y la tasa es 0.1. ¿Cuánto es la nueva predicción?
:::respuesta 41.2 0.05
Correcto.
:::
:::si 52
Sumaste el árbol completo. Con tasa 0.1 se suma la décima parte.
:::
:::si 1.2
Esa es la corrección. Falta sumarla a la predicción anterior.
:::
:::pista
$40+0.1\cdot12$.
:::
:::solución
$40+1.2=41.2$.
:::
### Pasos hasta corregir
A un caso le faltan 100 puntos, y cada árbol acierta exactamente lo que falta. Con tasa 0.5, ¿cuánto falta después de 3 árboles?
:::respuesta 12.5 0.1
Correcto.
:::
:::si 0
Eso pasaría con tasa 1. Con 0.5 se acepta la mitad cada vez.
:::
:::si 50
Eso es después del primer árbol.
:::
:::pista
Cada paso deja la mitad de lo que faltaba.
:::
:::solución
$100\cdot0.5^3=12.5$. Con tasa 0.1 faltarían 72.9: por eso se necesitan más árboles.
:::
### Cuántos árboles
El error con datos apartados es 9.1 con 200 árboles, 8.4 con 600, 8.3 con 900 y 8.9 con 3000. Con los datos usados baja siempre. ¿Cuántos eliges?
:::opciones
- 900, o los 600 si importa la rapidez :: Correcto. Después de 900 el modelo empieza a memorizar.
- 3000, porque el error con los datos usados es el menor :: Ese error baja siempre, aunque el modelo empeore.
- 200, porque es más simple :: Pierde casi un punto frente a 900.
:::
:::pista
¿Qué error dice cómo le irá con casos nuevos?
:::
:::solución
Se elige el mínimo del error con datos apartados. La diferencia entre 600 y 900 es tan chica que puede ser azar.
:::

## Cuándo no vale
- **Con pocos cientos de casos** suele memorizar. Una regresión es más segura.
- **Tiene muchos mandos:** tasa, número de árboles, tamaño de cada uno. Elegirlos mirando los datos de prueba es una [[fuga-datos|fuga de información]].
- **Sus probabilidades pueden estar corridas.** Se revisan con [[calibrar-modelo]].
- **No se puede leer.** Si hay que dar razones a una persona, como en un crédito, pesa mucho.

## En R
```r
x <- 1:4; y <- c(10, 20, 30, 60); f <- rep(mean(y), 4)
for (paso in 1:2) {
  falta <- y - f
  suma <- sapply(1:3, function(k) sum((falta - ave(falta, x > k))^2))
  f <- f + 0.5 * ave(falta, x > which.min(suma)); print(f)
}                                                    # 25 25 25 45 y 20 20 30 50
sum((y - f)^2)                                       # 200
# xgboost::xgb.cv() elige cuántos árboles, con validación cruzada
```

## Para el informe
"Se usaron 900 árboles de tres preguntas, con tasa 0.05. El número de árboles se eligió con validación cruzada, y el error se midió después con el 20 % de los casos, que no se tocó hasta el final."

## Dónde leerlo
<a href="https://explained.ai/gradient-boosting/L2-loss.html" target="_blank" rel="noreferrer">Terence Parr y Jeremy Howard</a> lo explican paso a paso con cinco departamentos en alquiler y muchos dibujos. En inglés.
