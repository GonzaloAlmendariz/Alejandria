---
en: sample size
simbolos: [n, "n₀", MOE, e]
alias: [tamaño de muestra, margen de error, número de encuestas, cantidad de casos, error máximo, precisión, margin of error, "385"]
preguntas: ["¿Cuánta gente tengo que encuestar?", "¿A cuántas personas tengo que entrevistar?", "¿Cuántas encuestas necesito para un margen de 5 puntos?", "¿Qué margen de error pongo en la ficha técnica?"]
respuesta: "La que haga que unas dos veces el error estándar sea el margen que aceptas. Para la mitad del margen, el cuádruple."
formula: 'n_0=\frac{z^2\,p(1-p)}{e^2}'
figura: margen
calculadora: cuanta-gente
confunde:
  - [intervalo, "El margen de error es la mitad del ancho del intervalo."]
  - [fpc, "La fórmula supone una población enorme. Si es chica, ajusta con la corrección."]
---
## La idea
Empieza por el final: ¿qué margen $e$ necesitas para decidir? El margen es $z$ veces el error estándar. Para una proporción $p$ en una población enorme:
$$e=z\sqrt{\frac{p(1-p)}{n_0}}$$
Eleva al cuadrado y despeja $n_0$. Sale la fórmula de arriba.

Falta $p$, que es justo lo que quieres averiguar. Usa lo que sepas de estudios anteriores. Si no sabes nada, usa 0.5: es el valor que pide más gente, porque $p(1-p)$ es máximo ahí. Con $e=0.05$ y 95 % sale $384.16$, y de ahí el famoso 385.

Para un promedio, en vez de $p(1-p)$ va la varianza que esperas:
$$n_0=\Bigl(\frac{z\,S}e\Bigr)^2$$
Como $e$ está al cuadrado y abajo, pedir la mitad del margen cuesta cuatro veces más.

## Un ejemplo resuelto
Una municipalidad quiere saber qué parte de sus 5000 comercios tiene licencia, con ±4 puntos y 95 % de confianza. Cree que son cerca del 70 %.
$$n_0=\frac{1.96^2\cdot0.7\cdot0.3}{0.04^2}=504.2$$
Son 505 en una población enorme. Con la corrección, $504.2/(1+504.2/5000)=458.1$, o sea **459 comercios**. Si espera que solo respondan 3 de cada 4, tiene que salir a buscar a $459/0.75=612$.

## Problemas
### Cuatro puntos
¿Cuántas personas hacen falta para un margen de 4 puntos con 95 % de confianza, si no sabes nada de la proporción y la población es enorme?
:::respuesta 601 1
Correcto: 600.25, y se redondea hacia arriba.
:::
:::si 385
Esa es para 5 puntos.
:::
:::si 151
Usaste 8 puntos, el ancho completo. El margen va a cada lado.
:::
:::pista
Usa p = 0.5 y e = 0.04.
:::
:::solución
$1.96^2\cdot0.25/0.0016=600.25$, que se redondea a 601.
:::
### Para un promedio
Quieres el gasto promedio con ±2 soles y 95 % de confianza. Un estudio previo dio una desviación estándar de 12. ¿Cuántos hogares?
:::respuesta 139 1
Correcto.
:::
:::si 36
Falta el 1.96.
:::
:::si 11.76
Falta elevar al cuadrado.
:::
:::pista
$n_0=(zS/e)^2$.
:::
:::solución
$(1.96\cdot12/2)^2=11.76^2=138.3$, que se redondea a 139.
:::
### Los que no responden
Necesitas 400 encuestas completas y esperas que responda el 80 %. ¿A cuántas personas tienes que sortear?
:::respuesta 500
Correcto: 400/0.8.
:::
:::si 480
Agregaste el 20 % de 400. Pero el 80 % de 480 es 384.
:::
:::si 320
Eso es lo que obtendrías si sortearas 400.
:::
:::pista
¿Qué número, multiplicado por 0.8, da 400?
:::
:::solución
$400/0.8=500$. Esto repone la cantidad, pero no arregla el sesgo si quienes no responden son distintos.
:::

## Cuándo no vale
- **Si sorteas manzanas o escuelas,** multiplica por el [[deff|efecto de diseño]]. Suele estar entre 1.5 y 3, y a veces más.
- **Si vas a dar resultados por grupo,** cada grupo necesita su propia muestra. Un margen de 5 puntos para el total puede ser de 12 en una región.
- **Si buscas detectar el efecto de un programa,** la pregunta es otra: [[poder|la potencia]].

## En R
```r
e <- 0.04; p <- 0.5
ceiling(qnorm(0.975)^2 * p * (1 - p) / e^2)   # 601
```

## Para el informe
"Margen de error de ±4 puntos para proporciones cercanas al 50 %, con 95 % de confianza y muestra aleatoria simple de 601 casos."

## Dónde leerlo
@lohr(2.7) recorre los pasos para elegir el tamaño de una muestra.
