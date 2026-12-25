---
en: double machine learning, partially linear model
simbolos: []
alias: [doble aprendizaje automático, controles con aprendizaje automático, double machine learning, DML, debiased machine learning, machine learning causal, ajuste cruzado, cross-fitting]
preguntas: ["Tengo cien variables, ¿cuáles pongo como control?", "¿La inteligencia artificial puede encontrar el efecto?"]
respuesta: "Un algoritmo predice el resultado y otro, quién participa. El efecto se mide con lo que ninguno pudo predecir. No corrige lo que no se midió."
formula: |
  $$\hat\tau=\frac{\sum\n{1}{\tilde D}\cdot\n{2}{\tilde Y}}{\sum\tilde D^2}$$
  1 arriba | participación que nadie pudo predecir
  2 arriba | resultado que nadie pudo predecir
  lee | la suma de los productos de lo que sobra de cada uno, entre la suma de los cuadrados de lo que sobra de la participación.
figura: aprendizaje-controles
confunde:
  - [doble-robustez, "Comparten la idea de usar dos modelos. Allí basta con que uno esté bien. Aquí los dos los aprende un algoritmo, y se cuida que no se evalúen con los mismos datos."]
  - [no-medido, "**\"Con cien variables y un buen algoritmo, ya no queda sesgo.\"** Es falso. Si falta la motivación, ningún algoritmo la inventa. La otra ficha dice cuánto podría cambiar el resultado por algo que faltó."]
---
## La idea
Quieres saber si un crédito sube las ventas de un negocio. Lo piden más los negocios grandes, los antiguos y los de ciertas zonas, y nada de eso sigue una línea recta. ¿Qué controles pones, y con qué forma? Elegirlos a mano deja mucho espacio para acomodar el resultado.

El **doble aprendizaje automático** (*double machine learning*) deja esa parte a un algoritmo:

1. **Predice el resultado** de cada negocio con las variables de control. Lo que sobra es $\tilde Y$.
2. **Predice la participación** con las mismas variables. Lo que sobra es $\tilde D$: qué tanto participó por encima de lo esperable.
3. **Relaciona los dos sobrantes** con una [[recta|regresión]] simple. Esa pendiente es el efecto.

**Nadie se predice con sus propios datos.** La base se parte en cinco. Cada parte se predice con un modelo que aprendió de las otras cuatro. Si no, el algoritmo memoriza y el sobrante queda casi en cero. Se llama ajuste cruzado.

**Cuándo conviene.** Cuando hay muchas variables, o cuando su relación con el resultado es curva. En una simulación de 2024 con 1000 casos y relaciones curvas, la regresión usual seguía equivocada y los algoritmos flexibles quedaron a 1 o 3 % del efecto verdadero. Si las relaciones son rectas y las variables pocas, la [[residuos|regresión con controles]] da lo mismo y se explica mejor.

## Un ejemplo resuelto
Cuatro negocios, después de quitar lo que se podía predecir. Cifras inventadas, en miles de soles.

| Negocio | Sobra de participación | Sobra de ventas | Producto | Cuadrado |
|:--|--:|--:|--:|--:|
| 1 | 0.6 | 3 | 1.8 | 0.36 |
| 2 | −0.6 | −1 | 0.6 | 0.36 |
| 3 | 0.2 | 1 | 0.2 | 0.04 |
| 4 | −0.2 | 1 | −0.2 | 0.04 |
| Suma | | | 2.4 | 0.8 |

:::anota
$$\hat\tau=\frac{\n{1}{2.4}}{\n{2}{0.8}}=3$$
1 arriba | suma de los productos
2 abajo | suma de los cuadrados
:::
El crédito agrega 3000 soles de ventas. El negocio 1 pidió crédito cuando el modelo le daba 40 %, por eso sobra 0.6. El 2 no lo pidió aunque le daba 60 %.

## Problemas
### Efecto con lo que sobra
En cuatro alumnos sobran 0.5, −0.5, 0.5 y −0.5 de participación. De nota sobran 4, 0, 2 y −1, en el mismo orden. ¿Cuánto vale el efecto?
:::respuesta 3.5
Correcto.
:::
:::si 0.875
Dividiste entre los cuatro alumnos. Se divide entre la suma de los cuadrados de la participación, que es 1.
:::
:::si 5
Sumaste las notas que sobran. Cada una va multiplicada por su participación.
:::
:::pista
Los productos son 2, 0, 1 y 0.5.
:::
:::solución
$(2+0+1+0.5)/(4\cdot0.25)=3.5$.
:::
### Modelos que se entrenan
Partes la base en 5 y necesitas predecir el resultado y la participación. ¿Cuántos modelos entrenas?
:::respuesta 10
Correcto. Son dos por cada parte.
:::
:::si 5
Esos son los de una sola predicción. Hacen falta dos.
:::
:::si 2
Con dos, cada negocio se predeciría con un modelo que ya lo vio.
:::
:::pista
Dos modelos por cada parte que se deja afuera.
:::
:::solución
$5\cdot2=10$. Suele repetirse con otras particiones y quedarse con la mediana.
:::
### Qué se le da al algoritmo
Mides el efecto de un curso en el sueldo. Tienes la edad, la educación, la zona y las horas trabajadas después del curso. ¿Qué le das?
:::opciones
- Todo menos las horas trabajadas después :: Correcto. El curso pudo cambiar esas horas. Controlarlas quita parte del efecto.
- Todo, y que el algoritmo elija :: Las horas predicen muy bien el sueldo, así que las usaría. No sabe que son consecuencia del curso.
- Solo la edad :: La educación y la zona también pueden influir en quién toma el curso.
:::
:::pista
¿Alguna variable pudo cambiar por el curso?
:::
:::solución
La primera. Qué se controla lo decide quien conoce el programa: ve [[malos|controles que estorban]].
:::

## Cuándo no vale
- **Falta algo importante.** El método supone que se midió todo lo que influye a la vez en participar y en el resultado. Es el mismo supuesto de siempre.
- **Pocos casos.** Con menos de unos cientos, el algoritmo aprende poco.
- **Participación que se predice casi perfecta.** Si no sobra nada, no hay con qué medir.
- **El resultado cambia con cada partición.** Se repite muchas veces y se informa la mediana. Si aun así baila, se dice.

## Para el informe
:::anota
"Ajustamos por {1:las 40 variables medidas antes del crédito}, con un método que no exige elegir su forma. El crédito agrega 3000 soles. {2:El resultado supone que no falta ninguna causa importante}. {3:Con una regresión común sale 2700}."
1 arriba | todas anteriores al programa
2 abajo | el supuesto, a la vista
3 abajo | para que se vea que no depende del algoritmo
:::

## Dónde leerlo
- Fuhr, Berens y Papies, 2024, <a href="https://arxiv.org/pdf/2403.14385" target="_blank" rel="noreferrer">Estimating causal effects with double machine learning</a>, en inglés. Compara algoritmos y dice qué revisar. De ahí sale la simulación citada.
