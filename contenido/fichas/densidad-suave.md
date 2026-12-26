---
en: kernel density estimation
simbolos: ["f(x)", "f̂(x)"]
alias: [estimación de densidad, kernel density estimation, KDE, densidad de kernel, curva de densidad, histograma suave, ventana móvil de densidad]
preguntas: ["¿Qué significa la curva suave encima de un histograma?", "¿Por qué la curva cambia si muevo el ancho?"]
respuesta: "Es una curva que cuenta cuántos datos hay cerca de cada punto. Con una ventana ancha sale lisa y borra detalles. Con una angosta, tiembla."
formula: |
  $$\n{1}{\hat f(x)}=\frac{\n{2}{\text{datos a menos de }h\text{ de }x}}{\n{3}{2hn}}$$
  1 arriba | altura de la curva en $x$
  2 arriba | cuántos hay cerca
  3 abajo | ancho de la ventana por los datos
  lee | la parte de los datos que está cerca, por cada unidad de ancho.
figura: densidad-suave
apuesta:
  p: "Dos personas dibujan la curva de densidad de los mismos datos y les salen distintas. ¿Qué pasó?"
  o: ["Usaron otro ancho de ventana", "Una de las dos se equivocó", "Tenían otra muestra"]
  x: "El ancho lo elige quien dibuja. Las dos curvas pueden ser correctas y mostrar cosas distintas."
confunde:
  - [densidad, "Es la curva verdadera de la población. Aquí se estima con una muestra."]
  - [curva-suave, "Allí se suaviza la relación entre dos variables. Aquí, la forma de una sola."]
---
## Notación
Una clínica inventada tiene las edades de 200 pacientes. Hay 24 a menos de 5 años de los 30.

- $x$ | **Punto donde se calcula la altura.** | $30$
- $h$ | **Medio ancho de la ventana.** Se miran los datos entre $x-h$ y $x+h$. | $5$
- $\hat f(x)$ | **Altura estimada,** en proporción por año. | $0.012$
- $f(x)$ | **Altura verdadera en la población.** |
- $q$ | **Probabilidad de caer en la ventana.** | $0.12$
- $f''(x)$ | **Curvatura en $x$:** negativa en una cima, positiva en un valle. |

## Definición y supuestos
Se cuentan los datos cercanos y se divide para que el área total sea 1:
:::anota
$$\hat f(30)=\frac{\n{1}{24}}{\n{2}{10}\cdot\n{3}{200}}=0.012$$
1 arriba | pacientes de 25 a 35 años
2 abajo | ancho de la ventana, $2h$
3 abajo | todos los pacientes
:::
Los programas usan una ventana que da más peso a lo más cercano. La idea y los resultados son los mismos.

1. Los datos son una muestra al azar, independientes.
1. La curva verdadera es suave: no tiene saltos ni esquinas en $x$.

## Teorema
### a. Una ventana ancha aplana
En promedio, la altura estimada se aparta de la verdadera cerca de $h^2f''(x)/6$.
### b. Una ventana angosta tiembla
La varianza es cerca de $f(x)/(2hn)$.
### c. El mejor ancho baja despacio
El ancho con menor error es proporcional a $n^{-1/5}$.

## Demostración
**El plan.** El conteo es binomial. Se calcula su promedio y su varianza, y se ve que mover el ancho mejora uno y empeora la otra.

### 1. Promedio
La probabilidad de caer en la ventana es el área bajo $f$ entre $x-h$ y $x+h$. Con [[taylor]] hasta el segundo término:
:::anota
$$q\approx\n{1}{2h\,f(x)}+\n{2}{\frac{h^3}{3}f''(x)}$$
1 arriba | un rectángulo
2 abajo | lo que agrega la curvatura
:::
El promedio de $\hat f(x)$ es $q/(2h)$, que es $f(x)+h^2f''(x)/6$. **Queda probado (a).**
:::cuenta En una cima
En una cima, $f''$ es negativa y la curva sale más baja que la verdadera. Con el doble de ancho, el error es cuatro veces mayor.
:::
### 2. Varianza
Los datos en la ventana siguen una binomial, con varianza $nq(1-q)$. Al dividir entre $(2hn)^2$:
:::anota
$$\frac{\n{1}{q(1-q)}}{4h^2n}\approx\frac{\n{2}{f(x)}}{2hn}$$
1 arriba | $q$ es chico y $1-q$ casi 1
2 arriba | porque $q\approx2hf(x)$
:::
**Queda probado (b).**
:::cuenta Pacientes de 30 años
$\sqrt{0.12\cdot0.88/200}/10=0.0023$. La altura es 0.012, con error estándar de 0.0023.
:::
### 3. El equilibrio
El error total es el sesgo al cuadrado, que crece como $h^4$, más la varianza, que baja como $1/(hn)$. Con constantes $a$ y $b$, se busca el mínimo de $ah^4+b/(hn)$. Al derivar e igualar a cero:
:::anota
$$\n{1}{4ah^3}=\n{2}{\frac{b}{h^2n}}\;\Rightarrow\;h^5=\frac{b}{4an}$$
1 abajo | lo que empeora el sesgo
2 arriba | lo que mejora la varianza
:::
**Queda probado (c).**
:::cuenta Treinta y dos veces más datos
$32^{1/5}=2$. Con 32 veces más datos, la ventana solo se reduce a la mitad.
:::

## Un ejemplo resuelto
La clínica atiende a niños y a sus padres. La misma base con tres ventanas:

| Medio ancho | Qué se ve |
|--:|:--|
| 1 año | Muchos picos. La mayoría son azar |
| 5 años | Dos cimas: cerca de 7 y cerca de 36 |
| 20 años | Una sola loma, alta en los 20, donde casi no hay pacientes |

**La tercera inventa un paciente típico que no existe.** Antes de publicar la curva conviene probar la mitad y el doble del ancho. Lo que aparece en las tres se puede contar.
:::anota
$$\n{1}{h=2.5}\qquad h=5\qquad\n{2}{h=10}$$
1 arriba | la mitad
2 abajo | el doble
:::

## Problemas
### Altura en un punto
De 150 trabajadores, 30 tienen un sueldo a menos de 4 cientos de soles de 20 cientos. ¿Cuál es la altura de la curva en 20?
:::respuesta 0.025 0.0001
Correcto.
:::
:::si 0.2
Es la parte de los trabajadores. Falta dividir entre el ancho.
:::
:::si 0.05
Dividiste entre 4. La ventana va hacia los dos lados y mide 8.
:::
:::pista
$30/150$ entre $2\cdot4$.
:::
:::solución
$0.2/8=0.025$ por cada cien soles.
:::
### Ventana con más datos
Con 100 datos, el mejor medio ancho es 10. ¿Cuál es con 3200, si la forma es la misma?
:::respuesta 5 0.001
Correcto.
:::
:::si 1.77
Usaste la raíz cuadrada. Aquí baja con la raíz quinta.
:::
:::pista
$32^{1/5}=2$.
:::
:::solución
$10/2=5$.
:::
### De altura a porcentaje
Entre 30 y 35 años, la altura de la curva es casi constante y vale 0.02 por año. ¿Qué porcentaje de la gente tiene esa edad, más o menos?
:::respuesta 10 0.01 %
Correcto. La altura sola no es un porcentaje. El área, sí.
:::
:::si 2
Es el porcentaje por cada año. Son cinco.
:::
:::pista
Alto por ancho.
:::
:::solución
$0.02\cdot5=0.10$.
:::
### Curva con edades negativas
La curva de edades de un jardín infantil muestra algo de altura en $-1$ año. ¿Por qué?
:::opciones
- La ventana de los niños de 0 y 1 años pasa del borde :: Correcto. Cerca de un límite, la curva se sale y queda baja por dentro.
- Hay errores en la base :: Puede no haber ninguno. Lo hace el método.
- Falta usar una ventana más ancha :: Se saldría todavía más.
:::
:::pista
¿Qué hace la ventana de un niño de 0 años?
:::
:::solución
Se corta en el borde y se corrige, o se usa un histograma que empiece en cero. Pasa igual con ingresos y con porcentajes.
:::
### Área total
Demuestra que el área bajo la curva estimada es 1.
:::pista
Piensa en lo que aporta cada dato.
:::
:::solución
Cada dato suma $1/(2hn)$ a la altura de todos los puntos que están a menos de $h$ de él. Es un rectángulo de ancho $2h$ y alto $1/(2hn)$, con área $1/n$. Son $n$ datos, así que el área total es $n\cdot1/n=1$.
:::

## Cuándo no vale
- **Los valores se amontonan.** Mucha gente dice 1000 o 1500 soles. La curva borra esos montones y ahí conviene un histograma fino.
- **Hay un límite natural,** como cero.
- **Son pocos datos.** Con 15, se dibujan los puntos.
- **Son categorías con números,** como 1 a 5. Una curva entre 3 y 4 no significa nada.

## En R
```r
set.seed(6); edad <- c(rnorm(90, 7, 3), rnorm(110, 36, 7))
altura <- function(x, h) mean(abs(edad - x) < h) / (2 * h)
round(sapply(c(1, 5, 20), function(h) altura(20, h)), 3)   # 0.005, 0.005 y 0.021: con h = 20 parece que hay gente de 20 años
cimas <- function(h) { y <- density(edad, bw = h)$y; sum(diff(sign(diff(y))) < 0) }
sapply(c(0.5, 3, 15), cimas)                               # 16, 2 y 1
32^(1 / 5)                                                 # 2
```

## Para el informe
"La curva muestra dos grupos de edad: niños de unos 7 años y adultos de unos 36. Los dos grupos se ven también con una ventana de la mitad y del doble."

## Dónde leerlo
El <a href="https://www.stat.cmu.edu/~larry/=sml/densityestimation.pdf" target="_blank" rel="noreferrer">capítulo de Larry Wasserman</a> demuestra el equilibrio entre sesgo y varianza, y compara formas de elegir el ancho. En inglés.

## Explícalo sin mirar
1. Cómo se calcula la altura en un punto.
1. Qué se pierde con una ventana ancha y con una angosta.
1. Por qué puede haber altura donde no hay nadie.
:::modelo Qué se pierde con una ventana ancha y con una angosta.
Con una ventana ancha entran datos que están lejos del punto. La curva sale lisa, rebaja las cimas y puede juntar dos grupos en uno. Con una angosta entran pocos datos, y basta que falte uno para que la altura cambie. La curva muestra picos que no se repetirían en otra muestra.
- Ancha: borra detalles verdaderos.
- Angosta: inventa detalles.
- Con más datos se puede angostar un poco.
falta | Que se prueban varios anchos antes de contar lo que se ve.
:::
