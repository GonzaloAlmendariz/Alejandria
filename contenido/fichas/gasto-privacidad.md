---
en: privacy budget, parallel composition
simbolos: []
alias: [presupuesto de privacidad, privacy budget, reparto de épsilon, composición en paralelo, cuántas tablas publicar]
preguntas: ["¿Cuántas tablas puedo publicar con privacidad diferencial?", "¿Cómo reparto el épsilon entre tablas?"]
respuesta: "Es la pérdida total que se acepta. Cada tabla gasta una parte, así que publicar más tablas obliga a poner más azar en cada una."
confunde:
  - [muchas, "También allí un límite se reparte entre muchas pruebas. Aquí lo que se reparte es la protección."]
  - [privacidad-diferencial, "Allí está la garantía de un resultado. Aquí se administra la de un informe completo."]
---
## La idea
Cada resultado publicado revela un poco. Con [[privacidad-diferencial]], esas pérdidas se suman, y el total se fija antes de empezar. **Lo que gasta una tabla ya no lo puede usar otra.**

Si se reparte en partes iguales, el error de cada tabla crece con la cantidad de tablas:
:::anota
$$\frac{\sqrt2}{\n{1}{\varepsilon/m}}=\n{2}{m}\cdot\frac{\sqrt2}{\varepsilon}$$
1 abajo | lo que le toca a cada una
2 arriba | cantidad de tablas
:::

**Hay una excepción que ahorra mucho.** Si cada persona aparece en un solo grupo, como un distrito, los 25 distritos de una tabla cuentan como un solo gasto. Quitar a una persona cambia una celda y no las demás.

**Por qué no se puede volver a preguntar gratis.** Si el sistema da un azar nuevo cada vez, quien pregunta 100 veces promedia y el azar se borra. Con el gasto en cuenta, el sistema deja de responder cuando se acaba.

## Un ejemplo resuelto
Una oficina inventada fija un total de 1 y quiere publicar cuatro tablas sobre las mismas personas.

| Reparto | $\varepsilon$ de cada tabla | Desviación del azar |
|:--|--:|--:|
| Una sola tabla | 1 | 1.4 |
| Cuatro iguales | 0.25 | 5.7 |
| Una importante | 0.7 | 2.0 |
| Las otras tres | 0.1 | 14.1 |

:::anota
$$\frac{\sqrt2}{\n{1}{0.25}}=5.7$$
1 abajo | un cuarto del total
:::
Hay que elegir: cuatro tablas regulares, o una buena y tres casi inútiles. **La pregunta deja de ser cuánto se puede publicar y pasa a ser qué hace falta.**

## Problemas
### Cinco tablas
Se acepta una pérdida total de 2 y se publican cinco tablas iguales sobre las mismas personas. ¿Cuál es la desviación del azar en cada conteo?
:::respuesta 3.54 0.01 personas
Correcto.
:::
:::si 0.71
Usaste el total en una sola tabla. Hay que dividirlo entre cinco.
:::
:::pista
A cada tabla le toca 0.4.
:::
:::solución
$1.414/0.4=3.54$.
:::
### Una tabla por distritos
Una tabla cuenta casos en 25 distritos con $\varepsilon=0.5$ por celda. Cada persona vive en uno solo. ¿Cuál es la pérdida total?
:::respuesta 0.5 0.001
Correcto. Cada persona solo afecta la celda de su distrito.
:::
:::si 12.5
Eso sería si la misma persona estuviera en las 25 celdas.
:::
:::pista
¿Cuántas celdas cambian si se quita a una persona?
:::
:::solución
Solo una. La pérdida es la de esa celda.
:::
### El cliente pide otra tabla
El gasto fijado se acabó y el cliente pide un cruce más. ¿Qué opción mantiene la protección prometida?
:::opciones
- Calcularlo con las tablas ya publicadas, si se puede :: Correcto. Lo que se hace con cifras publicadas no gasta nada.
- Publicarlo con el mismo épsilon que las otras :: La pérdida total pasaría de lo prometido.
- Publicarlo sin azar, porque es uno solo :: Una cifra exacta puede deshacer la protección de las demás.
:::
:::pista
¿Qué arreglos no vuelven a mirar la base?
:::
:::solución
Si no se puede, se le explica por qué no. Conviene acordar la lista de tablas antes de publicar la primera.
:::

## Cuándo no vale
- **No se usa privacidad diferencial.** Con otros métodos no hay una suma que controlar, y tampoco una garantía.
- **La base se actualiza cada mes.** Cada publicación gasta de nuevo sobre las mismas personas. Se fija un total por año.
- **Se cuenta mal quién aparece dónde.** Una persona con tres trabajos está en tres celdas.

## En R
```r
desv <- function(eps) sqrt(2) / eps
round(desv(c(1, 0.25, 0.7, 0.1)), 1)           # 1.4, 5.7, 2 y 14.1
laplace <- function(n, eps) sample(c(-1, 1), n, TRUE) * rexp(n, eps)
set.seed(8); round(mean(130 + laplace(1e4, 0.1)))   # 130: al repetir, el azar se borra
```

## Para el informe
"Se fijó una pérdida total de privacidad de 1 para todo el informe. El 70 % se usó en la tabla principal. Los cruces secundarios tienen más error y se presentan solo como referencia."

## Dónde leerlo
El <a href="https://arxiv.org/html/2411.04710v1" target="_blank" rel="noreferrer">capítulo introductorio en arXiv</a> demuestra cómo se suman las pérdidas y qué se puede hacer sin gastar más. En inglés.
