---
en: meta-regression
simbolos: []
alias: [metarregresión, meta-regresión, meta-regression, moderadores, por qué difieren los estudios, subgrupos de estudios, comparar grupos de estudios]
preguntas: ["¿Funciona mejor cuando dura más horas?", "Unos estudios dan mucho y otros poco. ¿De qué depende?"]
respuesta: "Es una regresión en la que cada caso es un estudio. Muestra si el efecto cambia con algo, como la duración. Con pocos estudios, casi cualquier cosa parece explicar."
confunde:
  - [heterogeneidad, "Allí se mide cuánto cambian los efectos. Aquí se busca con qué."]
  - [falacia-ecologica, "**\"Los estudios con más mujeres dan más efecto, así que a ellas les sirve más.\"** Es falso. Eso compara estudios, no personas."]
---
## La idea
Si los efectos cambian entre estudios, lo útil es saber de qué dependen: las horas, quién aplica el programa, la edad.

**Con dos grupos de estudios,** se compara el promedio de cada uno con una resta y su error. **Con una cantidad,** se ajusta una recta: el efecto de cada estudio contra, por ejemplo, las horas, pesando por su precisión.

**Cuánto explica.** Se compara la variación entre lugares sin el dato y con él:
:::anota
$$R^2=1-\frac{\n{1}{\tau^2_{\text{con}}}}{\n{2}{\tau^2_{\text{sin}}}}$$
1 arriba | lo que sigue sin explicarse
2 abajo | lo que había al inicio
:::

**Dos razones para desconfiar:**
- **Hay pocos casos.** Una guía habitual es no intentarlo con menos de diez estudios, y probar un solo dato por cada diez.
- **Nadie sorteó las horas.** Los programas largos también suelen ser más caros, con mejores docentes y en ciudades. Es una comparación entre estudios, como cualquier dato observado.

## Un ejemplo resuelto
Cinco estudios inventados, cada uno con error estándar de 1 punto. Son pocos a propósito, para seguir la cuenta.

| Horas por semana | 1 | 2 | 3 | 4 | 5 |
|:--|--:|--:|--:|--:|--:|
| Efecto | 1 | 6 | 4 | 9 | 10 |

El promedio es 6 y los efectos varían con varianza 13.5. Se descuenta 1, del error de cada estudio: $\tau^2=12.5$.

La recta sube 2.1 puntos por hora. Lo que queda fuera de ella varía 3.3, y sin el error, $\tau^2=2.3$.
:::anota
$$R^2=1-\frac{\n{1}{2.3}}{12.5}=82\,\%$$
1 arriba | variación que las horas no explican
:::

**Suena a que ya se sabe la causa.** Pero con cinco puntos, un dato inventado también puede explicar mucho por suerte. Se informa como una pista para el próximo estudio, en el que sí se sorteen las horas.

## Problemas
### Variación que explica un dato
La varianza entre lugares es 0.09. Al agregar quién aplica el programa baja a 0.06. ¿Qué porcentaje explica ese dato?
:::respuesta 33.3 0.1 %
Correcto.
:::
:::si 66.7
Eso es lo que sigue sin explicarse.
:::
:::pista
$1-0.06/0.09$.
:::
:::solución
Un tercio. El resto depende de otras cosas que no se midieron.
:::
### Diferencia entre dos grupos de estudios
Los programas con docentes dan en promedio 0.40 desviaciones, con error de 0.06. Los que usan voluntarios, 0.25 con error de 0.08. ¿A cuántos errores estándar de cero está la diferencia?
:::respuesta 1.5 0.01
Correcto. No llega a 1.96.
:::
:::si 1.07
Los errores se juntan con la raíz de la suma de cuadrados.
:::
:::pista
$\sqrt{0.06^2+0.08^2}=0.10$.
:::
:::solución
$0.15/0.10=1.5$. No alcanza que un grupo sea significativo y el otro no: hay que comparar los dos.
:::
### Lectura de una pendiente
En 25 estudios, el efecto es mayor donde los participantes eran más pobres. ¿Qué se puede afirmar?
:::opciones
- Que los estudios con población más pobre dan más efecto, y las razones pueden ser varias :: Correcto. Pueden ser países, años o programas distintos.
- Que a las personas más pobres les sirve más :: Habría que verlo dentro de cada estudio, comparando a sus participantes.
- Que conviene dirigir el programa solo a los más pobres :: Es posible, y este dato no basta para decidirlo.
:::
:::pista
¿Quién es el caso en esta regresión?
:::
:::solución
Lo que vale entre estudios puede no valer entre personas. Lo mejor es pedir a los autores el efecto por nivel de pobreza dentro de cada estudio.
:::

## Cuándo no vale
- **Probar muchos datos hasta que uno resulte.** Con 20 intentos, alguno sale por azar. La lista se escribe antes.
- **Un $R^2$ de 100 %** con pocos estudios quiere decir que la variación que queda se confunde con el azar, no que se explicó todo.
- **Si todos los estudios duran casi lo mismo,** no se puede saber qué hace la duración.

## En R
```r
library(metafor)
horas <- 1:5; y <- c(1, 6, 4, 9, 10)
sin <- rma(y, rep(1, 5), method = "HE"); con <- rma(y, rep(1, 5), mods = ~ horas, method = "HE")
c(sin$tau2, con$tau2)                        # 12.5 y 2.3
coef(con)[2]; 1 - con$tau2 / sin$tau2        # 2.1 por hora y 0.82
```

## Para el informe
"Los programas con más horas dieron efectos mayores: 2.1 puntos más por hora. La comparación es entre cinco estudios que también se diferencian en otras cosas, y no prueba que agregar horas aumente el efecto."

## Dónde leerlo
La <a href="https://doing-meta.guide/metareg" target="_blank" rel="noreferrer">guía de Harrer y otros</a> explica el modelo y dedica una sección a sus trampas. En inglés.
