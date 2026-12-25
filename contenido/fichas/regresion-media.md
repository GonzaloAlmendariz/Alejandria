---
en: regression to the mean
simbolos: [ρ, m, "ρ_k"]
alias: [regresión a la media, regresión al promedio, regression to the mean, regression toward the mean, RTM]
preguntas: ["Elegimos a los peores y después mejoraron, ¿fue el programa?", "¿Cuánto mejoraría el grupo elegido sin hacer nada?"]
respuesta: "Un grupo elegido por tener valores extremos sale más cerca del promedio en la siguiente medición, aunque no se haga nada."
formula: |
  $$\text{cambio esperado}=(1-\n{1}{\rho})\,(\n{2}{\mu}-\n{3}{m})$$
  1 arriba | cuánto se parecen las dos mediciones
  2 abajo | el promedio de todos
  3 arriba | el promedio inicial de los elegidos
  lee | uno menos la correlación, por lo que le falta al grupo elegido para llegar al promedio de todos.
figura: regresion-media
apuesta:
  p: "El promedio de todos los colegios es 500. Eliges los de menor nota, que promedian 350. La correlación entre un año y otro es 0.7. Sin hacer nada, ¿en cuánto saldrán el próximo año?"
  o: [Cerca de 395, Cerca de 350, Cerca de 500]
  x: "Recuperan el 30 % de los 150 puntos que les faltaban. Una parte de su mala nota fue un mal día, y esa parte no se repite."
confunde:
  - [linea-base, "**\"Si el grupo peor mejoró después del programa, el programa sirvió.\"** Es falso. Con una medición que varía de una vez a otra, el grupo peor mejora aunque no reciba nada."]
  - [recta, "La recta que predice la segunda medición con la primera tiene pendiente menor que 1. Es el mismo resultado, visto con todos los casos y no solo con los elegidos."]
---
## Notación
A cada persona, colegio o distrito se le mide lo mismo dos veces:
:::anota
$$\n{1}{X_1}=\n{2}{T}+\n{3}{e_1}\qquad X_2=T+\n{4}{e_2}$$
1 arriba | lo que se midió la primera vez
2 abajo | lo que es propio de ese caso y se mantiene
3 arriba | lo que ese día subió o bajó
4 abajo | otro día, otra variación
:::

- $X_1,\;X_2$ | **Las dos mediciones** del mismo caso. |
- $T$ | **El nivel habitual** del caso. No se ve: solo se ven las mediciones. | $4$ u $8$
- $e_1,\;e_2$ | **La variación de cada ocasión.** En promedio es cero. | $-2$ o $2$
- $\sigma_T^2,\;\sigma_e^2$ | **Cuánto varía el nivel habitual entre casos,** y cuánto varía cada ocasión. | $4$ y $4$
- $x$ | **Un valor concreto de la primera medición.** | $2$, $6$ o $10$
- $m$ | **El promedio inicial de los elegidos.** | $2$
- $k$ | **Cuántas mediciones se promedian** antes de elegir. |
- $\rho_k$ | **La correlación cuando se elige con ese promedio.** |

### Símbolos de fichas anteriores
- $\mu$ | **El promedio de toda la población.** | $6$
- $\rho$ | **La correlación entre $X_1$ y $X_2$.** | $0.5$

## Definición y supuestos
1. El nivel habitual $T$ no cambia entre las dos mediciones, y no se hizo nada.
1. $e_1$ y $e_2$ tienen promedio cero, la misma varianza, y no guardan relación entre sí ni con $T$.
1. El promedio de $T$ según $X_1$ sigue una recta. Ocurre siempre que los datos tienen forma de campana.
1. Se elige mirando **solo** $X_1$.

## Teorema
### a. La correlación
:::anota
$$\rho=\frac{\n{1}{\sigma_T^2}}{\n{1}{\sigma_T^2}+\n{2}{\sigma_e^2}}$$
1 arriba | las diferencias que se mantienen
2 abajo | las que cambian de una vez a otra
:::
### b. Predicción de la segunda medición
:::anota
$$E[X_2\mid X_1=x]=\mu+\n{1}{\rho}\,(x-\mu)$$
1 abajo | de la distancia al promedio, solo queda esta parte
:::
### c. Cambio esperado de los elegidos
:::anota
$$E[X_2-X_1\mid\text{elegidos}]=(1-\rho)(\mu-\n{1}{m})$$
1 abajo | si está debajo de $\mu$, el cambio es una subida
:::
### d. Selección con varias mediciones
Si se elige con el promedio de $k$ mediciones, en (c) va $\rho_k$ en lugar de $\rho$:
:::anota
$$\rho_k=\frac{\sigma_T^2}{\sigma_T^2+\n{1}{\sigma_e^2/k}}$$
1 abajo | al promediar, la variación de cada ocasión se achica
:::

## Demostración
**El plan.** La primera medición mezcla lo habitual con lo de ese día. Se averigua qué parte de una distancia al promedio es habitual, y esa es la única parte que vuelve a aparecer. La otra, en promedio, no se repite.

### 1. Lo que tienen en común las dos mediciones
$X_1$ y $X_2$ comparten solo $T$, así que su covarianza es la varianza de $T$. Cada una tiene varianza $\sigma_T^2+\sigma_e^2$:
:::anota
$$\rho=\frac{\n{1}{\text{Cov}(X_1,X_2)}}{\n{2}{\sqrt{V(X_1)V(X_2)}}}=\frac{\sigma_T^2}{\sigma_T^2+\sigma_e^2}$$
1 arriba | solo queda lo que comparten
2 abajo | dos varianzas iguales: la raíz las devuelve
:::
**Queda probado (a).**
:::usa covarianza b
Las variaciones de cada ocasión no guardan relación con nada, y sus covarianzas son cero.
:::
:::cuenta Cuatro casas
Dos casas gastan habitualmente 4 y dos gastan 8. En la primera visita, una de cada par sale 2 más abajo y la otra 2 más arriba: 2, 6, 6 y 10. Entonces $\sigma_T^2=4$, $\sigma_e^2=4$ y $\rho=4/8=0.5$.
:::
### 2. La recta que predice
La mejor recta para anticipar $T$ con $X_1$ tiene pendiente $\text{Cov}(T,X_1)/V(X_1)$. Como $\text{Cov}(T,X_1)=\sigma_T^2$, la pendiente es $\rho$, y pasa por los promedios:
:::anota
$$E[T\mid X_1=x]=\n{1}{\mu}+\n{2}{\rho}(x-\mu)$$
1 arriba | los dos promedios son iguales
2 abajo | la pendiente
:::
:::usa recta a
El supuesto 3 permite pasar de la mejor recta al promedio condicional.
:::
### 3. La segunda medición
$X_2=T+e_2$, y $e_2$ no sabe nada de la primera vez. Su promedio es cero también entre los elegidos, así que $E[X_2\mid X_1=x]=E[T\mid X_1=x]$. **Queda probado (b).**
:::cuenta La casa que salió en 2
Solo una casa habitual de 4 puede salir en 2. En la siguiente visita saldrá en 2 o en 6, con promedio 4. La fórmula da $6+0.5(2-6)=4$.
:::
### 4. El grupo elegido
Resta $x$ a los dos lados de (b): el cambio esperado de un caso es $(1-\rho)(\mu-x)$. Al promediar entre los elegidos, $x$ se convierte en su promedio $m$. **Queda probado (c).**
:::cuenta La más baja y la más alta
La de 2 sube en promedio $0.5(6-2)=2$. La de 10 baja en promedio $0.5(6-10)=-2$. Las de 6 no cambian. Nadie hizo nada en ninguna.
:::
### 5. Varias mediciones
El promedio de $k$ mediciones es $T$ más el promedio de $k$ variaciones sin relación, cuya varianza es $\sigma_e^2/k$. La recta del paso 2 tiene ahora pendiente $\sigma_T^2/(\sigma_T^2+\sigma_e^2/k)$. **Queda probado (d).**
:::cuenta Con dos visitas
$\rho_2=4/(4+2)=0.67$. El cambio esperado de un grupo elegido baja del 50 % al 33 % de su distancia al promedio.
:::

## Un ejemplo resuelto
En una región, las notas de los colegios promedian 500, con desviación estándar de 100. La correlación de un año al siguiente es 0.7. Un programa atiende a los colegios que sacaron menos de 400, que promedian 348. Un año después promedian 398 y el informe dice "subieron 50 puntos".

:::anota
$$(1-\n{1}{0.7})\,(500-\n{2}{348})=\n{3}{45.6}$$
1 arriba | la correlación
2 abajo | el promedio inicial de los atendidos
3 arriba | lo que habrían subido solos
:::
De los 50 puntos, unos 46 se esperaban sin programa. Quedan 4, que caben en el azar de la muestra.

La salida es comparar con colegios que también sacaron menos de 400 y no fueron atendidos. Ellos suben lo mismo por esta razón, y la resta lo quita.

## Problemas
### Subida esperada sin programa
El promedio regional de anemia es 40 %. Se eligen los distritos más altos, que promedian 60 %. La correlación entre dos mediciones es 0.8. ¿Cuántos puntos se espera que baje su promedio sin hacer nada? Escribe la bajada en positivo.
:::respuesta 4
Correcto. Una bajada de 4 puntos no prueba nada en estos distritos.
:::
:::si 16
Multiplicaste por la correlación. Esa es la parte que se mantiene. La que se pierde es $1-0.8$.
:::
:::si 20
Eso sería volver por completo al promedio, con correlación cero.
:::
:::pista
$(1-0.8)$ por la distancia al promedio.
:::
:::solución
$0.2\cdot(60-40)=4$ puntos. Se espera que salgan en 56 %.
:::
### Efecto que queda
En una prueba con promedio general de 100, los alumnos elegidos promediaban 70. Tras el curso promedian 88. La correlación entre las dos pruebas es 0.6. ¿Cuántos puntos quedan después de descontar la regresión a la media?
:::respuesta 6
Correcto. Dos tercios de la mejora se esperaban sin curso.
:::
:::si 18
Esa es toda la mejora. Falta descontar lo que habrían subido sin curso.
:::
:::si 0
Descontaste $0.6\cdot30=18$. La parte que se recupera es $1-0.6$.
:::
:::pista
Primero, $(1-0.6)(100-70)$.
:::
:::solución
Sin curso subirían $0.4\cdot30=12$. Subieron $88-70=18$. Quedan $18-12=6$. Es una aproximación: depende de que la correlación de 0.6 sea la correcta para estos alumnos.
:::
### Selección con dos mediciones
En una población, $\sigma_T^2=9$ y $\sigma_e^2=6$. ¿Cuánto vale la correlación $\rho_2$ si se elige con el promedio de dos mediciones?
:::respuesta 0.75
Correcto. Con una sola sería 0.6.
:::
:::si 0.6
Esa es la de una sola medición.
:::
:::si 0.43
Multiplicaste la variación por 2. Al promediar se divide.
:::
:::pista
La variación de cada ocasión pasa de 6 a $6/2$.
:::
:::solución
$9/(9+3)=0.75$. El grupo elegido recuperaría solo el 25 % de su distancia al promedio, en vez del 40 %.
:::
### Grupo de comparación adecuado
Un programa atendió a los hogares con menor gasto en la encuesta de enero. ¿Con quiénes conviene comparar su cambio hasta diciembre?
:::opciones
- Con hogares de gasto igual de bajo en enero que no fueron atendidos :: Correcto. Los dos grupos fueron elegidos por la misma medición y recuperan lo mismo.
- Con todos los demás hogares :: Los demás tienen gastos altos en enero, y su promedio tiende a bajar. La resta sumaría los dos movimientos.
- Con los mismos hogares en enero :: Ese es el antes y después, que confunde la recuperación con el efecto.
:::
:::pista
¿Qué otro grupo recuperaría la misma cantidad sin programa?
:::
:::solución
La primera. Aun así, los atendidos pueden diferir en otras cosas. Si se sorteó entre los de gasto bajo, esa duda desaparece.
:::
### Premios y castigos
Un jefe nota que después de felicitar a un encuestador por un gran día, al día siguiente rinde menos, y que después de llamarle la atención por un mal día, rinde más. Concluye que conviene llamar la atención. Explica qué puede estar pasando.
:::pista
¿Qué pasaría al día siguiente si no dijera nada?
:::
:::solución
Un gran día y un mal día son valores extremos. El siguiente tiende a parecerse al promedio de cada persona, con felicitación o sin ella. Para saber si la llamada de atención sirve hay que comparar días igual de malos, con llamada y sin ella.
:::

## Cuándo no vale
- **Si se eligió por otra razón,** como la pobreza del distrito o el orden de inscripción, el efecto es menor o no existe. Depende de cuánto se relaciona esa razón con la medición de ese día.
- **Si el nivel habitual cambia,** por ejemplo por una sequía, ese cambio se suma al de la fórmula.
- **Si la medición inicial se repite antes de empezar,** se usa la segunda como punto de partida: ya no tiene el valor extremo con el que se eligió.
- **Con el corte de un puntaje** se puede usar [[rd|regresión discontinua]]: a cada lado del corte la recuperación es casi igual.
- **En todo el grupo, y no solo en los elegidos,** se ve como una correlación negativa entre inicio y cambio: [[cambio-inicial]].

## En R
```r
set.seed(3)
habitual <- rnorm(5000, 500, sqrt(0.7) * 100)
antes   <- habitual + rnorm(5000, 0, sqrt(0.3) * 100)
despues <- habitual + rnorm(5000, 0, sqrt(0.3) * 100)     # nadie recibió nada
elegidos <- antes < 400
c(antes = mean(antes[elegidos]), despues = mean(despues[elegidos]))
(1 - cor(antes, despues)) * (mean(antes) - mean(antes[elegidos]))   # lo que sube solo
```

## Para el informe
:::anota
"Los colegios atendidos subieron 50 puntos. {1:Los no atendidos con el mismo puntaje inicial} subieron 46. {2:La diferencia es de 4 puntos}."
1 arriba | el grupo que también fue elegido por su valor bajo
2 abajo | este es el resultado, no los 50
:::

## Dónde leerlo
- Barnett, van der Pols y Dobson, 2005, <a href="https://scispace.com/pdf/regression-to-the-mean-what-it-is-and-how-to-deal-with-it-2d43x2i6ei.pdf" target="_blank" rel="noreferrer">Regression to the mean: what it is and how to deal with it</a>, en inglés. Trae la fórmula para datos con forma de campana y un corte fijo, y las formas de evitarla.

## Explícalo sin mirar
1. Por qué el grupo más bajo sube aunque nadie haga nada.
1. Qué pasa si la correlación es 1, y si es 0.
1. Por qué un grupo de comparación resuelve el problema, y cuál debe ser.
1. Para qué sirve medir dos veces antes de elegir.
