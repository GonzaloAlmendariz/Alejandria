---
en: ratio estimation
simbolos: ["B̂"]
alias: [estimador de razón, razón, cociente, ratio, ratio estimator, estimación por razón, estimador de hajek, hajek, variable auxiliar, tasa, por hogar]
preguntas: ["¿Cómo calculo gasto por persona a partir de una muestra de hogares?", "¿Cómo uso un total que ya conozco para mejorar mi estimación?"]
respuesta: "Divide dos totales de la misma muestra. Si suben y bajan juntos, buena parte del ruido se cancela al dividir."
formula: '\hat B=\frac{\sum_{\mathcal S}w_iy_i}{\sum_{\mathcal S}w_ix_i}'
figura: razon
confunde:
  - [recta, "La razón es una recta obligada a pasar por el origen. La recta libre también usa el punto de partida."]
  - [calibracion, "Ajustar los pesos para que cuadren con un total conocido generaliza esta idea."]
---
## La idea
Dos situaciones llevan a la misma cuenta.

**Quieres un cociente.** Gasto por persona, alumnos por docente. El número de personas también cambia con la muestra, así que divides dos cantidades al azar.

**Conoces el total de otra cosa.** Quieres el agua que consume una provincia y sabes cuántos habitantes tiene. Mides en tu muestra los litros por habitante, $\hat B$, y multiplicas por la población conocida.

**Por qué funciona.** Escribe el error del cociente con $B=t_y/t_x$, el valor real:
$$\hat B-B=\frac{\bar y-B\bar x}{\bar x}$$
Arriba está el promedio de los residuos $d_i=y_i-Bx_i$, que en la población suman cero. Con una muestra simple grande, abajo hay casi $\bar x_{\mathcal U}$, y entonces
$$V(\hat B)\approx\frac1{\bar x_{\mathcal U}^2}\Bigl(1-\frac nN\Bigr)\frac{S_d^2}n$$
Ya no importa cuánto varía $y$, sino cuánto se aparta de la recta $y=Bx$. Si $y$ es casi proporcional a $x$, los residuos son chicos.

Es una aproximación, porque se reemplazó $\bar x$ por su valor real. La prueba completa usa [[delta|linealización]].

**La media ponderada es una razón:** arriba el total de $y$, abajo la suma de los pesos.

## Un ejemplo resuelto
Cuatro comunidades de 10, 20, 30 y 40 familias consumen 21, 39, 62 y 78 metros cúbicos de agua. En total, 100 familias y 200 metros. Visitas dos.

| Comunidades | Promedio simple por comunidad | Con la razón |
|---|---|---|
| A y B | 30 | 50 |
| A y C | 41.5 | 51.9 |
| A y D | 49.5 | 49.5 |
| B y C | 50.5 | 50.5 |
| B y D | 58.5 | 48.8 |
| C y D | 70 | 50 |

La segunda columna es $25\,\bar y/\bar x$, porque el promedio de familias, 25, se conoce. El valor real es 50. El error típico baja de 12.5 a 1.0, y queda un sesgo de 0.1.

## Problemas
### Por persona
En tu muestra, tres hogares gastan 60, 90 y 50 soles y tienen 4, 5 y 1 personas. ¿Cuánto gastan por persona?
:::respuesta 20
Correcto: 200 entre 10.
:::
:::si 27.67
Promediaste los tres cocientes. Así, la persona que vive sola cuenta tanto como un hogar de cinco.
:::
:::si 66.67
Ese es el gasto por hogar.
:::
:::pista
Total de soles entre total de personas.
:::
:::solución
$(60+90+50)/(4+5+1)=20$.
:::
### ¿Cuándo no ayuda?
Conoces el número de ventanas de cada casa. ¿Te sirve para mejorar la estimación del promedio de llamadas telefónicas?
:::opciones
- No, si las llamadas no crecen con las ventanas, y puede empeorarla :: Correcto. Dividir entre algo que no tiene relación agrega su ruido.
- Sí, cualquier dato conocido ayuda :: Solo si va en proporción con lo que mides.
- Sí, porque divide entre un número grande :: El tamaño no importa. Importa que suban y bajen juntos.
:::
:::pista
¿Los residuos de $y-Bx$ serían chicos?
:::
:::solución
La primera. Con una muestra grande ayuda si la correlación supera la mitad de $\text{cv}(x)/\text{cv}(y)$.
:::

## Cuándo no vale
- **Con muestras muy chicas,** el sesgo puede notarse y la fórmula del error se queda corta.
- **Si la relación no pasa por cero,** conviene [[recta|regresión]].
- **Si el total conocido es viejo o de otra población,** arrastras su error.

## En R
```r
x <- c(10, 20, 30, 40); y <- c(21, 39, 62, 78)
s <- combn(4, 2)
simple <- apply(s, 2, function(i) mean(y[i]))
razon  <- apply(s, 2, function(i) 25 * mean(y[i]) / mean(x[i]))
sqrt(c(mean((simple - 50)^2), mean((razon - 50)^2)))   # 12.55 0.96
# con una encuesta: survey::svyratio(~gasto, ~personas, d)
```

## Para el informe
"El gasto por persona se estimó como el cociente entre el gasto total y el número de personas de los hogares encuestados."

## Dónde leerlo
@lohr(4.1) desarrolla la estimación de razón y su sesgo.
