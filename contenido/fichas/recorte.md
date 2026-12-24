---
en: weight trimming
simbolos: [ECM, MSE]
alias: [recortar pesos, trimming, pesos extremos, peso máximo, tope de pesos, winsorizar pesos, weight trimming, limitar pesos]
preguntas: ["¿Puedo ponerle un tope a los pesos?", "¿Qué hago con un peso enorme?"]
respuesta: "Ponerles un tope a los pesos agrega algo de sesgo y reduce la varianza. A veces conviene, y siempre se declara."
formula: |
  $$\n{1}{\text{ECM}}=\n{2}{\text{varianza}}+\n{3}{\text{sesgo}^2}$$
  1 abajo | error cuadrático medio: todo lo que puedes fallar
  2 arriba | lo que varía tu resultado de una muestra a otra
  3 abajo | el sesgo, al cuadrado
  lee | el error cuadrático medio es la varianza más el sesgo al cuadrado.
figura: recorte
confunde:
  - [desiguales, "**\"Recortar pesos siempre empeora el resultado, porque agrega sesgo.\"** Es falso si la varianza baja más de lo que sube el sesgo al cuadrado. En la otra ficha se mide cuánto aumentan la varianza los pesos desiguales. Aquí se decide si aceptar un sesgo para reducirla."]
---
## La idea
Diez entrevistas que pesan 50 cada una pueden decidir el promedio de cien. Si una de esas diez personas tiene un valor extremo, tu resultado cambia mucho.

Un **recorte** baja los pesos más grandes a un tope y reparte lo que sobra entre los demás, para que el total no cambie. El grupo que pesaba mucho queda por debajo de su parte real, y eso es un sesgo. A cambio, el resultado depende menos de esas diez personas.

Conviene cuando la varianza baja más de lo que aumenta el sesgo al cuadrado. Con el tope de 40 del ejemplo:
:::anota
$$\n{1}{2.78-2}\;>\;\n{2}{0.5^2}$$
1 arriba | lo que baja la varianza: 0.78
2 abajo | el sesgo que aceptas, al cuadrado: 0.25
:::
El sesgo depende de cuánto se diferencia ese grupo en la población, y con solo diez personas eso se estima mal.

**Antes de recortar,** mira de dónde viene el peso. Un peso de 50 por el diseño es legítimo. Un peso de 50 porque quedó una sola persona en una celda se corrige juntando celdas.

## Un ejemplo resuelto
Mil personas en dos mitades. Entrevistaste a 90 de la primera y a 10 de la segunda, con pesos 5.56 y 50. La desviación es 10 en las dos, y los promedios se diferencian en 5.

| Tope | Parte de la segunda | Sesgo | Error estándar | Raíz del ECM |
|---|---|---|---|---|
| Sin tope | 50 % | 0 | 1.67 | 1.67 |
| 40 | 40 % | −0.5 | 1.41 | 1.50 |
| 20 | 20 % | −1.5 | 1.05 | 1.83 |

La segunda fila sale así:
:::anota
$$\text{sesgo}=(\n{1}{0.4}-\n{2}{0.5})\cdot\n{3}{5}=-0.5$$
1 arriba | lo que pesa la segunda mitad con el tope
2 abajo | su parte real en la población
3 arriba | lo que separa a las dos mitades
:::
Con tope de 40 el error total baja de 1.67 a 1.50. Con tope de 20 sube a 1.83: ya no compensa.

## Problemas
### Error cuadrático medio con tope de 40
Rehaz la fila del medio. La varianza es $S^2\bigl[\tfrac{0.6^2}{90}+\tfrac{0.4^2}{10}\bigr]$ con $S=10$. ¿Cuánto vale el error cuadrático medio?
:::respuesta 2.25
Correcto: 2 de varianza y 0.25 de sesgo al cuadrado.
:::
:::si 2
Falta el sesgo al cuadrado: $(0.4-0.5)\cdot5=-0.5$.
:::
:::si 1.5
Esa es la raíz. Aquí se pide sin raíz.
:::
:::pista
$100\,(0.004+0.016)$ y el sesgo es −0.5.
:::
:::solución
:::anota
$$100\Bigl(\n{1}{\frac{0.6^2}{90}}+\n{2}{\frac{0.4^2}{10}}\Bigr)+\n{3}{(-0.5)^2}=2.25$$
1 arriba | 90 personas para el 60 %
2 abajo | solo 10 para el 40 %: casi todo viene de aquí
3 arriba | el sesgo, 0.25
:::
Sin tope era 2.78.
:::
### Recorte con grupos muy distintos
Con las mismas entrevistas, la diferencia entre las mitades es 20 en vez de 5. ¿Conviene el tope de 40?
:::opciones
- No, el sesgo de 2 suma más de lo que baja la varianza :: Correcto. El ECM sería $2+4=6$, contra 2.78 sin tope.
- Sí, la varianza baja igual que antes :: La varianza sí baja igual. El sesgo ahora es cuatro veces mayor.
- Da igual :: El error cuadrático medio se duplica.
:::
:::pista
El sesgo es $(0.4-0.5)\cdot20$.
:::
:::solución
La primera.
:::anota
$$\n{1}{2}+\n{2}{(-0.1\cdot20)^2}=6$$
1 arriba | la varianza no cambió
2 abajo | el sesgo es cuatro veces mayor, y al cuadrado, 16
:::
Donde los grupos se distinguen mucho, los pesos hacen falta.
:::
### Error total con un tope
Sin tope en los pesos, una estimación no tiene sesgo y su varianza es 9. Con tope, la varianza baja a 4 y el sesgo es 2. ¿Cuánto vale el error cuadrático medio con tope?
:::respuesta 8
Correcto. Es menor que 9: en este caso conviene el tope.
:::
:::si 4
Esa es solo la varianza. Falta el sesgo.
:::
:::si 6
El sesgo se suma elevado al cuadrado.
:::
:::pista
Es la varianza más el sesgo al cuadrado.
:::
:::solución
$4+2^2=8$, menor que $9+0^2=9$.
:::

## Cuándo no vale
- **No elijas el tope mirando qué resultado sale.** Fija la regla antes, por ejemplo la mediana más seis veces la distancia entre cuartiles.
- **Después de recortar, los totales ya no coinciden.** Hay que volver a calibrar, y a veces repetir.
- **El tope sirve para unas variables y no para otras.** Un peso es uno solo para toda la encuesta.

## En R
```r
library(survey)
d2 <- trimWeights(d, upper = 40, strict = TRUE)
summary(weights(d2))

ecm <- function(p, D) 100 * ((1 - p)^2 / 90 + p^2 / 10) + ((p - .5) * D)^2
sqrt(ecm(c(.5, .4, .2), D = 5))    # 1.67 1.50 1.83
```

## Para el informe
:::anota
"Los pesos se limitaron a {1:un máximo de seis veces la mediana} y {2:se calibraron de nuevo}. El recorte afectó a {3:14 entrevistas}."
1 arriba | la regla, fijada antes de ver resultados
2 abajo | porque el tope cambia los totales
3 abajo | para que se vea que fueron pocas
:::

## Dónde leerlo
@lohr(8.6) cierra con las ventajas y los costos de ajustar pesos. El error cuadrático medio se demuestra en [[sesgo-varianza|Sesgo y varianza]].
