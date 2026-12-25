---
en: regression dilution, attenuation bias, errors-in-variables
simbolos: ["x^*", "u", "r"]
alias: [regression dilution, dilución de la regresión, attenuation bias, errors in variables, error de medición en la variable explicativa, error clásico, variable independiente mal medida, corregir por fiabilidad]
preguntas: ["Mi variable explicativa está mal medida. ¿Qué le pasa al coeficiente?", "¿El efecto sale chico porque la pregunta es mala?"]
respuesta: "Si la variable explicativa tiene error al azar, la pendiente sale más cerca de cero de lo que es. Se multiplica por la fiabilidad. Más muestra no lo arregla."
formula: |
  $$\n{1}{5}\cdot\n{2}{0.8}=\n{3}{4}$$
  1 arriba | pendiente verdadera
  2 abajo | fiabilidad de la variable explicativa
  3 arriba | pendiente que sale
  lee | cinco por cero punto ocho, cuatro.
figura: error-en-x
calculadora: error-en-x
apuesta:
  p: "Las horas de estudio se miden con una pregunta de memoria, con mucho error al azar. ¿Cómo sale su efecto sobre la nota?"
  o: ["Más chico de lo que es", "Más grande de lo que es", "Correcto, con más margen de error"]
  x: "El error mezcla a los que estudian mucho con los que estudian poco."
confunde:
  - [fiabilidad, "Mide cuánto ruido tiene una medida y qué le pasa a una correlación. Aquí se ve qué le pasa a la pendiente."]
  - [omitida, "**\"Un control que falta también achica el efecto.\"** Puede achicarlo o agrandarlo. El error al azar en la única variable explicativa siempre lo acerca a cero."]
---
## Notación
Cuatro casas. Cada una dice hace cuántos años compró su refrigeradora, y se equivoca. Se conoce la edad verdadera por la boleta. Son datos inventados.

| Casa | Edad verdadera | Error | Edad que dijo | Consumo |
|:--|--:|--:|--:|--:|
| A | 10 | -5 | 5 | 20 |
| B | 10 | 5 | 15 | 20 |
| C | 20 | -5 | 15 | 40 |
| D | 20 | 5 | 25 | 40 |

- $y$ | **El consumo.** | $20,\,20,\,40,\,40$
- $x^*$ | **El valor verdadero.** | $10,\,10,\,20,\,20$
- $u$ | **El error al medir.** | $-5,\,5,\,-5,\,5$
- $x=x^*+u$ | **Lo que quedó en la base.** | $5,\,15,\,15,\,25$
- $r=V(x^*)/V(x)$ | **La fiabilidad de $x$.** | $25/50=0.5$

### Símbolos de fichas anteriores
- $\beta$ | **La pendiente con el valor verdadero.** | $2$
- $\hat\beta$ | **La pendiente con lo que quedó en la base.** | $1$
- $\operatorname{Cov},\;V$ | **La covarianza y la varianza.** |

## Definición y supuestos
Es un **error clásico** cuando se cumplen tres cosas:
1. El error es cero en promedio.
1. No depende del valor verdadero: se equivocan igual los de 10 años y los de 20.
1. No tiene relación con lo que se explica, ni con lo que la recta no explica.

El consumo sigue la recta $y=\alpha+\beta x^*+e$.

## Teorema
### a. Error en la variable explicativa
:::anota
$$\frac{\operatorname{Cov}(x,y)}{V(x)}=\n{1}{r}\,\beta$$
1 arriba | entre 0 y 1: siempre acerca a cero
:::
### b. Error en el resultado
Si $y$ es la mal medida, la pendiente no cambia. Aumenta su error estándar.

## Demostración
**El plan.** El error no toca la covarianza con el resultado, porque no tiene relación con él. Sí agranda la varianza de $x$, que es el divisor.

### 1. La covarianza no cambia
$$\operatorname{Cov}(x^*+u,\,y)=\operatorname{Cov}(x^*,y)+\n{1}{\operatorname{Cov}(u,y)}=\beta V(x^*)+0$$
:::usa covarianza
La covarianza se reparte sobre una suma.
:::
:::casas
Con la edad verdadera, 50. Con la que dijeron, también: $(100+0+0+100)/4=50$.
:::
### 2. La varianza crece
$V(x)=V(x^*)+V(u)$. Al dividir queda $\beta\,V(x^*)/V(x)=r\beta$. **Queda probado (a).**
:::casas
$25+25=50$. La pendiente baja de $50/25=2$ a $50/50=1$, la mitad.
:::
### 3. Si el error está en el resultado
$\operatorname{Cov}(x^*,\,y+u)=\operatorname{Cov}(x^*,y)$, y el divisor $V(x^*)$ no cambió. La pendiente es la misma, y el error se suma a los residuos. **Queda probado (b).**
:::cuenta El error al otro lado
Con el error en el consumo: 15, 25, 35 y 45. La covarianza con la edad verdadera sigue en 50, y la pendiente en 2.
:::

## Un ejemplo resuelto
Un estudio relaciona las horas semanales de lectura con el puntaje de una prueba. Sale 3 puntos por hora. Una parte de los alumnos respondió dos veces, y la fiabilidad de la pregunta es 0.6. Son datos inventados.

:::anota
$$\hat\beta=\n{1}{0.6}\,\beta\quad\Rightarrow\quad\beta=\frac{3}{0.6}=\n{2}{5}$$
1 arriba | la pregunta conserva el 60 % de la pendiente
2 abajo | puntos por hora de lectura verdadera
:::

**Con 100 mil alumnos seguiría saliendo 3.** El margen de error sería mínimo alrededor de una cifra equivocada.

**La corrección no da más certeza.** El error estándar también se divide entre 0.6, y la pendiente queda a las mismas desviaciones de cero. Si antes no era significativa, tampoco lo será.

## Problemas
### Pendiente corregida
Una regresión da una pendiente de 3 y la variable explicativa tiene fiabilidad de 0.75. ¿Cuál es la pendiente corregida?
:::respuesta 4 0.02
Correcto.
:::
:::si 2.25
Multiplicaste. Eso la achica una segunda vez. Para deshacer el efecto se divide.
:::
:::si 3
Esa es la que sale con el error adentro.
:::
:::pista
$3=0.75\cdot\beta$.
:::
:::solución
$3/0.75=4$.
:::
### De la varianza a la pendiente
La varianza de lo que quedó en la base es 50, y la del error, 10. La pendiente verdadera es 4. ¿Qué pendiente saldrá?
:::respuesta 3.2 0.02
Correcto.
:::
:::si 0.8
Esa es la parte de la varianza que es verdadera. Falta multiplicarla por 4.
:::
:::si 0.2
Esa es la parte que es error.
:::
:::pista
De los 50, ¿cuánto es variación verdadera?
:::
:::solución
$40/50=0.8$, y $0.8\cdot4=3.2$.
:::
### Error en el resultado
El ingreso se midió con mucho error al azar, y los años de estudio con mucho cuidado. Se explica el ingreso con los estudios. ¿Qué pasa con la pendiente?
:::opciones
- Acierta en promedio, con un margen mayor :: Correcto. El error se suma a lo que la recta no explica.
- Sale más cerca de cero :: Eso pasa si lo mal medido son los estudios.
- Sale más grande :: El error al azar en el resultado no la mueve en ningún sentido.
:::
:::pista
¿El divisor de la pendiente usa el ingreso o los estudios?
:::
:::solución
El divisor es la varianza de los estudios, que está bien medida. Con más muestra este problema sí se compensa.
:::
### La misma certeza
Demuestra que al dividir la pendiente y su error estándar entre $r$, el estadístico $t$ no cambia. Se toma $r$ como conocida.
:::pista
Escribe $t$ como una división.
:::
:::solución
$t=\hat\beta/\operatorname{ee}(\hat\beta)$. Con la corrección es $(\hat\beta/r)/(\operatorname{ee}(\hat\beta)/r)$, y $r$ se cancela. Si $r$ se estimó, hay que sumar su propia incertidumbre, y el margen es aún mayor.
:::

## Cuándo no vale
- **Con varias variables explicativas** el error en una puede agrandar o achicar las demás: [[control-mal-medido]].
- **Si el error depende del valor verdadero** no es clásico. Quien gana mucho suele declarar de menos, y la pendiente puede hasta crecer.
- **Con respuestas de sí o no** el error nunca es independiente: quien está en 1 solo puede equivocarse hacia 0.
- **Si se asigna el mismo valor a un grupo,** como el promedio de contaminación de su distrito, la pendiente casi no se achica.

## En R
```r
verdad <- c(10, 10, 20, 20); dijo <- verdad + c(-5, 5, -5, 5); consumo <- 2 * verdad
coef(lm(consumo ~ verdad))[2]; coef(lm(consumo ~ dijo))[2]     # 2 y 1
set.seed(1); n <- 1e5; x <- rnorm(n); y <- 5 * x + rnorm(n)
mal <- x + rnorm(n, sd = 0.5)                                  # fiabilidad 1/1.25 = 0.8
round(coef(lm(y ~ mal))[2], 1)                                 # 4
```

## Para el informe
"Las horas de lectura se midieron con una pregunta de fiabilidad 0.6. La asociación mostrada es, por ese motivo, menor que la real."

## Dónde leerlo
Las <a href="https://www3.nd.edu/%7erwilliam/stats2/l21.pdf" target="_blank" rel="noreferrer">notas de Richard Williams</a> comparan el error en cada lado de la regresión. En inglés.

## Explícalo sin mirar
1. Por qué el error en $x$ acerca la pendiente a cero.
1. Por qué el error en $y$ no lo hace.
1. Qué arregla una muestra más grande y qué no.
:::modelo Por qué el error en $x$ acerca la pendiente a cero.
La pendiente compara a quienes tienen poco con quienes tienen mucho de la variable. Con error, en el grupo de "mucho" hay gente que en verdad tenía poco, y al revés. Los dos grupos se parecen más de lo que dice la base, y por eso el resultado también. En la cuenta, la variable varía más y su relación con el resultado es la misma.
- El error mezcla los grupos.
- La variación de $x$ crece.
- La covarianza no cambia.
falta | Creer que el error al azar se compensa con más casos.
:::
