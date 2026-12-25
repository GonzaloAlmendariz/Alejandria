---
en: Cochran-Armitage trend test
simbolos: ["x_g", "\\bar x", "r"]
alias: [prueba de tendencia, Cochran-Armitage, prueba de tendencia de Cochran-Armitage, trend test, tendencia lineal en proporciones, linear trend in proportions, chi cuadrado de tendencia]
preguntas: ["El porcentaje sube con la edad, pero el chi cuadrado no sale. ¿Qué hago?", "¿Cómo pruebo que un porcentaje crece grupo a grupo?"]
respuesta: "Si los grupos tienen orden, se pregunta si el porcentaje sube o baja paso a paso. Esa pregunta más precisa encuentra tendencias que el chi cuadrado común deja pasar."
formula: |
  $$\n{1}{4.84}=\n{2}{4.78}+\n{3}{0.06}$$
  1 arriba | el chi cuadrado de toda la tabla
  2 abajo | lo que explica una recta
  3 arriba | lo que se aparta de ella
  lee | cuatro punto ocho cuatro es cuatro punto siete ocho más cero punto cero seis.
figura: tendencia-proporcion
calculadora: tendencia-proporcion
apuesta:
  p: "Apoyan 30 % de los jóvenes, 39 % de los adultos y 45 % de los mayores, con 100 en cada grupo. El chi cuadrado común no es significativo. ¿Puede serlo una prueba de tendencia?"
  o: ["Sí", "No, usa los mismos datos", "Solo con más gente"]
  x: "El chi cuadrado común reparte su fuerza en cualquier patrón. La de tendencia la junta en uno."
confunde:
  - [ji, "**\"Si el chi cuadrado no sale, no hay nada que buscar.\"** El común no sabe que los grupos tienen orden. Si la pregunta era por una subida, la prueba correcta era otra desde el principio."]
  - [dos-tendencias, "Esa ficha compara dos series en el tiempo. Aquí hay una sola tabla con grupos en orden."]
---
## Notación
Se pregunta por el apoyo a una obra a 300 personas de tres edades. Son datos inventados.

| Grupo | Puesto $x$ | Personas | Apoyan | Porcentaje |
|:--|--:|--:|--:|--:|
| Jóvenes | 0 | 100 | 30 | 30 % |
| Adultos | 1 | 100 | 39 | 39 % |
| Mayores | 2 | 100 | 45 | 45 % |

- $x_g$ | **El puesto del grupo $g$.** | $0,\,1,\,2$
- $n_g$ | **Las personas del grupo.** | $100$
- $\hat p_g$ | **El porcentaje del grupo.** | $0.30,\,0.39,\,0.45$
- $\hat p$ | **El porcentaje de todos.** | $0.38$
- $\hat b$ | **Lo que sube el porcentaje de un puesto al siguiente,** según la recta. | $0.075$
- $S_x$ | **La dispersión de los puestos,** $\sum n_g(x_g-\bar x)^2$. | $200$

### Símbolos de fichas anteriores
- $\bar x$ | **El puesto promedio.** | $1$
- $\chi^2$ | **La distancia de la tabla** a lo que se esperaría sin relación. | $4.84$
- $z$ | **Una distancia en errores estándar.** |
- $N$ | **Todas las personas.** | $300$
- $k$ | **Los grupos.** | $3$

## Definición y supuestos
La **prueba de tendencia** pregunta si la recta que mejor sigue a los porcentajes tiene pendiente distinta de cero.

Se supone que:
1. Las personas son independientes.
1. Los puestos se eligen antes de mirar los datos. Lo común es 0, 1, 2.
1. Hay bastantes casos: al menos unos 5 síes y 5 noes por grupo.

## Teorema
### a. El chi cuadrado es variación entre grupos
:::anota
$$\chi^2=\frac{\n{1}{\sum n_g(\hat p_g-\hat p)^2}}{\hat p(1-\hat p)}$$
1 arriba | cuánto se separan los grupos del total
:::
### b. Se parte en dos
$$\chi^2=\chi^2_{\text{recta}}+\chi^2_{\text{resto}}$$
con 1 y $k-2$ grados de libertad.
### c. La parte de la recta
$$\chi^2_{\text{recta}}=z^2=\frac{\hat b^2S_x}{\hat p(1-\hat p)}$$

## Demostración
**El plan.** El chi cuadrado de una tabla de sí y no es una suma de distancias al cuadrado. Una recta parte cualquier suma así en lo que explica y lo que le falta.

### 1. De la tabla a los porcentajes
En el grupo $g$, los síes se apartan de lo esperado en $n_g(\hat p_g-\hat p)$, y los noes en lo mismo con signo contrario. Al elevar al cuadrado y dividir entre $n_g\hat p$ y $n_g(1-\hat p)$, la suma de las dos casillas es
$$n_g(\hat p_g-\hat p)^2\Bigl[\frac1{\hat p}+\frac1{1-\hat p}\Bigr]=\frac{n_g(\hat p_g-\hat p)^2}{\hat p(1-\hat p)}$$
Se suma en los grupos. **Queda probado (a).**
:::cuenta Las tres edades
$100(0.08^2+0.01^2+0.07^2)=1.14$. Entre $0.38\cdot0.62=0.2356$ da 4.84.
:::
### 2. La recta parte la suma
Sea $\tilde p_g=\hat p+\hat b(x_g-\bar x)$ la altura de la recta. En una recta de mínimos cuadrados, lo que explica y el residuo no se cruzan:
:::anota
$$\sum n_g(\hat p_g-\hat p)^2=\n{1}{\hat b^2S_x}+\n{2}{\sum n_g(\hat p_g-\tilde p_g)^2}$$
1 abajo | lo que explica la recta
2 arriba | lo que se aparta de ella
:::
Se divide todo entre $\hat p(1-\hat p)$. **Queda probado (b),** y el primer término es (c) si se reconoce como $z^2$.
:::usa residuos
La variación total es la explicada más la de los residuos.
:::
:::cuenta Las tres edades
$\hat b=(0.45-0.30)/2=0.075$ y $S_x=200$. La recta explica $0.075^2\cdot200=1.125$ de 1.14.
:::
### 3. La pendiente en errores estándar
Sin relación, cada persona varía $\hat p(1-\hat p)$, y la varianza de una pendiente es eso entre $S_x$. Al dividir $\hat b$ entre su error, $z=\hat b\sqrt{S_x}/\sqrt{\hat p(1-\hat p)}$. Su cuadrado es (c). **Queda probado (c).**
:::usa recta
La varianza de una pendiente es la de cada punto entre la dispersión de la variable explicativa.
:::
:::cuenta Las tres edades
$z=0.075\cdot14.14/0.4854=2.19$, y $z^2=4.78$.
:::

## Un ejemplo resuelto
**El chi cuadrado común** da 4.84. Con 2 grados de libertad el corte es 5.99: no es significativo, $p=0.09$.

**La prueba de tendencia** da 4.78. Con 1 grado de libertad el corte es 3.84: es significativa, $p=0.03$.

:::anota
$$\n{1}{\frac{4.84}{2}}=2.42\qquad\n{2}{\frac{4.78}{1}}=4.78$$
1 arriba | la distancia, repartida en dos preguntas
2 abajo | toda en una sola
:::

Son los mismos datos. **La primera pregunta "¿son distintos en algo?". La segunda, "¿sube con la edad?".** Si la pregunta del estudio era la segunda, se hace esa, y se decide antes de ver cuál sale.

El apoyo sube 7.5 puntos por grupo de edad, con un intervalo de 0.8 a 14.2.

**El resto, 0.06,** dice cuánto se apartan los porcentajes de una recta. Aquí casi nada. Si fuera grande, la subida no sería pareja.

## Problemas
### Lo que queda fuera de la recta
En una tabla con cuatro grupos en orden, el chi cuadrado total es 14.2 y el de tendencia, 9.1. ¿Cuánto queda para lo que se aparta de la recta?
:::respuesta 5.1 0.02
Correcto. Tiene 2 grados de libertad, y su corte es 5.99.
:::
:::si 23.3
Las partes se restan del total, no se suman a él.
:::
:::si 1.56
Eso es uno entre el otro. Las dos partes suman el total.
:::
:::pista
Total menos tendencia.
:::
:::solución
$14.2-9.1=5.1$.
:::
### Pendiente por grupo
Con el mismo número de personas en tres grupos seguidos, el porcentaje es 20, 32 y 38. ¿Cuántos puntos sube la recta de un grupo al siguiente?
:::respuesta 9 0.05 puntos
Correcto.
:::
:::si 18
Esa es la subida del primero al último, que son dos pasos.
:::
:::si 12
Ese es solo el primer paso.
:::
:::pista
Con tres grupos iguales, la pendiente es la mitad de la diferencia entre los extremos.
:::
:::solución
$(38-20)/2=9$ puntos.
:::
### Sube y después baja
La participación es 25 % en jóvenes, 48 % en adultos y 27 % en mayores. ¿Qué dirá la prueba de tendencia?
:::opciones
- Casi nada, aunque los grupos sean muy distintos :: Correcto. Una recta no ve algo que sube y baja.
- Que hay una tendencia fuerte :: Los extremos casi coinciden, y la pendiente es de 1 punto.
- Lo mismo que el chi cuadrado común :: El común sí vería esa diferencia.
:::
:::pista
¿Cuánto vale la pendiente entre 25 y 27?
:::
:::solución
Lo que se gana en una recta se pierde en las otras formas. Primero se dibujan los porcentajes.
:::
### Dos grupos
Demuestra que con dos grupos la prueba de tendencia es el chi cuadrado común.
:::pista
¿Cuánto se aparta una recta de dos puntos?
:::
:::solución
Por dos puntos siempre pasa una recta, así que $\hat p_g=\tilde p_g$ en los dos y el resto es cero. Por (b), $\chi^2=\chi^2_{\text{recta}}$. Los grados de libertad también coinciden: el resto tiene $k-2=0$.
:::

## Cuándo no vale
- **Si los grupos no tienen orden,** como las regiones, no hay tendencia que probar.
- **Si se prueban varios juegos de puestos** hasta que uno salga, el valor p deja de valer.
- **Con controles o pesos** se usa una regresión con el puesto como variable. Sale casi lo mismo y admite lo demás: [[si-no]].
- **Una tendencia por edad en una sola encuesta** puede venir de la generación y no de los años: [[edad-cohorte]].

## En R
```r
si <- c(30, 39, 45); n <- c(100, 100, 100)
prop.test(si, n)$p.value                 # común: 0.089
prop.trend.test(si, n)                   # tendencia: 4.775, p = 0.029
x <- rep(0:2, n); y <- unlist(Map(function(s, m) rep(1:0, c(s, m - s)), si, n))
summary(lm(y ~ x))$coefficients[2, ]     # pendiente 0.075
```

## Para el informe
"El apoyo sube con la edad: 30 % entre los jóvenes, 39 % entre los adultos y 45 % entre los mayores (prueba de tendencia, p = 0.03)."

## Dónde leerlo
<a href="https://en.wikipedia.org/wiki/Cochran%E2%80%93Armitage_test_for_trend" target="_blank" rel="noreferrer">Wikipedia</a> trae un ejemplo donde el valor p baja de 0.07 a 0.02 al usar el orden, y explica cómo elegir los puestos. En inglés.

## Explícalo sin mirar
1. Qué no sabe el chi cuadrado común.
1. En qué dos partes se divide.
1. Qué formas no ve la prueba de tendencia.
:::modelo Qué no sabe el chi cuadrado común.
No sabe que los grupos tienen un orden. Si se cambiara de lugar a los jóvenes y a los mayores, daría el mismo número. Busca cualquier diferencia, y eso le cuesta: reparte su fuerza entre muchas formas posibles. La prueba de tendencia busca solo una subida o una bajada, y por eso la encuentra con menos datos.
- No usa el orden de los grupos.
- Busca cualquier diferencia.
- Al buscar todo, tiene menos fuerza para una subida.
falta | Decir que la prueba de tendencia siempre es mejor. Solo lo es si el cambio va en un sentido.
:::
