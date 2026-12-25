---
en: random slopes model
simbolos: ["τ₀²", "τ₁²", "τ₀₁"]
alias: [pendientes aleatorias, random slopes, coeficientes aleatorios, random coefficients, efecto que varía entre escuelas, abanico de rectas, varianza que depende de x]
preguntas: ["¿El refuerzo sirve igual en todas las escuelas?", "¿Cómo se lee una pendiente aleatoria?"]
respuesta: "Se deja que cada grupo tenga su propia pendiente. El modelo informa la pendiente promedio y cuánto se apartan los grupos de ella."
formula: |
  $$y=\n{1}{(\beta_0+u_0)}+\n{2}{(\beta_1+u_1)}\,x+\n{3}{\varepsilon}$$
  1 abajo | dónde empieza la recta de esa escuela
  2 arriba | cuánto sube en esa escuela
  3 abajo | lo propio del alumno
  lee | cada escuela tiene su propia recta, alrededor de una recta promedio.
figura: pendientes-grupo
apuesta:
  p: "El refuerzo sube 3 puntos por hora en promedio. ¿Puede bajar las notas en algunas escuelas?"
  o: ["Sí, si las escuelas varían mucho", "No, el efecto es positivo", "Solo si el promedio no es significativo"]
  x: "El promedio no dice cuánto se apartan. Con una desviación de 2 entre escuelas, 7 de cada 100 tendrían un efecto negativo."
confunde:
  - [interaccion, "La interacción dice con qué variable cambia el efecto. Aquí se mide cuánto cambia entre grupos, sin saber por qué."]
  - [multinivel, "Allí solo cambia el nivel de cada grupo y las rectas son paralelas. Aquí también cambia la inclinación."]
---
## Notación
En una red inventada de escuelas, los alumnos reciben hasta 6 horas semanales de refuerzo. $y$ es la nota.

- $x$ | **Horas semanales de refuerzo.** | $0$ a $6$
- $\beta_0,\;\beta_1$ | **Nivel y pendiente promedio.** | $\beta_1=3$
- $u_0,\;u_1$ | **Cuánto se aparta una escuela** en nivel y en pendiente. |
- $\tau_0^2$ | **Varianza del nivel entre escuelas,** con cero horas. | $100$
- $\tau_1^2$ | **Varianza de la pendiente entre escuelas.** | $4$
- $\tau_{01}$ | **Covarianza entre nivel y pendiente.** Negativa: las que empiezan arriba suben menos. | $-8$
- $J$ | **Cantidad de escuelas.** | $25$
- $v$ | **Varianza de la pendiente calculada en una escuela,** por tener pocos alumnos. | $5$

### Símbolos de fichas anteriores
- $\Phi$ | **Área a la izquierda** en la curva normal. |

## Definición y supuestos
Cada escuela tiene un par de números, $u_0$ y $u_1$, que suman cero en promedio.

1. Las escuelas son una muestra al azar.
1. Lo que cada una se aparta no tiene relación con $x$.
1. En cada escuela la relación es una recta.

## Teorema
### a. Las diferencias dependen de dónde se mire
:::anota
$$V(\text{entre escuelas})=\n{1}{\tau_0^2}+\n{2}{2\tau_{01}x}+\n{3}{\tau_1^2x^2}$$
1 arriba | con cero horas
2 abajo | puede restar
3 arriba | crece al alejarse
:::
### b. El punto donde más se parecen
Las escuelas se parecen más en $x=-\tau_{01}/\tau_1^2$. A cada lado, las rectas se abren.
### c. Límite para el efecto promedio
La varianza de la pendiente promedio es cerca de $(\tau_1^2+v)/J$. Con infinitos alumnos por escuela queda en $\tau_1^2/J$.

## Demostración
**El plan.** Lo que se aparta una escuela en un punto es una suma de dos partes. Se calcula su varianza y después su punto más bajo.

### 1. Varianza en un punto
En $x$, una escuela se aparta de la recta promedio en $u_0+u_1x$. Como $x$ es un número fijo:
:::anota
$$V(u_0+u_1x)=\n{1}{V(u_0)}+\n{2}{2x\,\text{Cov}(u_0,u_1)}+\n{3}{x^2V(u_1)}$$
1 abajo | $\tau_0^2$
2 arriba | se mueven juntos
3 abajo | $x$ sale al cuadrado
:::
**Queda probado (a).**
:::usa var-combinacion
La varianza de una suma es la suma de las varianzas más dos veces la covarianza.
:::
:::cuenta Entre 0 y 6 horas
Con cero horas, la varianza es 100. Con 2 horas, $100-32+16=84$. Con 6 horas, $100-96+144=148$.
:::
### 2. El punto más bajo
Es una parábola que se abre hacia arriba. Su pendiente es cero donde
$$2\tau_{01}+2\tau_1^2x=0$$
Al despejar, $x=-\tau_{01}/\tau_1^2$. **Queda probado (b).**
:::cuenta Horas donde más se parecen
$8/4=2$ horas.
:::
### 3. Pendiente promedio
La pendiente calculada en una escuela varía por dos razones: la escuela, $\tau_1^2$, y sus alumnos, $v$. El promedio de $J$ escuelas independientes divide la suma entre $J$. Más alumnos achican $v$ y no tocan $\tau_1^2$. **Queda probado (c).**
:::cuenta Veinticinco escuelas
$\sqrt{(4+5)/25}=0.6$. Con infinitos alumnos en las mismas escuelas, $\sqrt{4/25}=0.4$.
:::

## Un ejemplo resuelto
La pendiente promedio es 3 puntos por hora, con desviación de 2 entre escuelas. Se informan dos cosas distintas.

**La pendiente promedio.** Su error es 0.6: el intervalo va de 1.8 a 4.2.

**Las pendientes de las escuelas.** 95 % de ellas está entre:
:::anota
$$\n{1}{3}\pm1.96\cdot\n{2}{2}=-0.9\;\text{ a }\;6.9$$
1 arriba | promedio
2 abajo | desviación entre escuelas
:::
La parte con pendiente negativa es $\Phi(-3/2)=6.7\,\%$.

El refuerzo sirve en promedio, y en unas pocas escuelas no sirve. **El paso siguiente es ir a ver esas escuelas,** no celebrar el promedio.

## Problemas
### Varianza con cinco horas
Con $\tau_0^2=100$, $\tau_{01}=-8$ y $\tau_1^2=4$, ¿cuánto varían las escuelas con 5 horas?
:::respuesta 120 0.001
Correcto.
:::
:::si 160
La covarianza entra dos veces.
:::
:::pista
$100-2\cdot8\cdot5+4\cdot25$.
:::
:::solución
$100-80+100=120$.
:::
### Horas donde más se parecen
Si $\tau_{01}=-6$ y $\tau_1^2=2$, ¿con cuántas horas se parecen más las escuelas?
:::respuesta 3 0.001 horas
Correcto.
:::
:::si 1.5
En la derivada, el 2 aparece en los dos términos y se cancela.
:::
:::pista
$-\tau_{01}/\tau_1^2$.
:::
:::solución
$6/2=3$.
:::
### Escuelas con efecto negativo
La pendiente promedio es 4 y la desviación entre escuelas, 2.5. ¿En qué porcentaje de escuelas el efecto es negativo, con forma normal?
:::respuesta 5.5 0.05 %
Correcto.
:::
:::si 94.5
Es la parte con efecto positivo.
:::
:::pista
$\Phi(-4/2.5)$.
:::
:::solución
$\Phi(-1.6)=0.055$.
:::
### Covarianza y punto cero
En un estudio de 11 a 16 años, $x$ es la edad en años. La covarianza sale muy negativa y el informe dice: "las escuelas que empiezan arriba crecen menos". ¿Es correcto?
:::opciones
- No se sabe, porque ahí el nivel es a los 0 años :: Correcto. El signo depende de dónde está el cero. Hay que poner el cero en 11 y mirar otra vez.
- Sí, eso significa una covarianza negativa :: Solo si el cero de $x$ es el comienzo del estudio.
- No, significa que crecen más :: El signo por sí solo no alcanza para decirlo.
:::
:::pista
¿Qué edad tiene $x=0$?
:::
:::solución
Se resta 11 a la edad. Así, el nivel es el de los 11 años y la covarianza describe lo que se quiere contar.
:::
### Cambio del punto cero
Demuestra que si el cero de $x$ se mueve a $c$, la nueva covarianza es $\tau_{01}+c\,\tau_1^2$.
:::pista
Escribe el nivel de cada escuela en el punto $c$.
:::
:::solución
El nivel nuevo de una escuela es lo que se aparta en $c$: $u_0+c\,u_1$. Su pendiente sigue siendo $u_1$. La covarianza entre $u_0+c\,u_1$ y $u_1$ es $\text{Cov}(u_0,u_1)+c\,V(u_1)=\tau_{01}+c\,\tau_1^2$. En $c=-\tau_{01}/\tau_1^2$ vale cero: es el punto donde más se parecen.
:::

## Cuándo no vale
- **Pocos grupos.** Con menos de 20 o 30, la varianza de la pendiente casi no se puede estimar, y el programa avisa que el ajuste es singular.
- **La variable no cambia dentro de los grupos.** Si todos los alumnos de una escuela tienen las mismas horas, no hay pendiente propia que calcular.
- **Se deja fuera cuando sí varía.** Entonces el error de la pendiente promedio sale demasiado chico. Si el estudio trata de ese efecto, se incluye.

## En R
```r
v <- function(x) 100 + 2 * (-8) * x + 4 * x^2
v(c(0, 2, 5, 6))                        # 100, 84, 120 y 148
round(3 + c(-1, 1) * 1.96 * 2, 1)       # -0.9 y 6.9
round(pnorm(-3 / 2), 3)                 # 0.067
# lme4::lmer(nota ~ horas + (1 + horas | escuela)) estima las dos varianzas y la correlación
```

## Para el informe
"Cada hora de refuerzo se asocia con 3 puntos más (intervalo de 95 %: 1.8 a 4.2). El efecto cambia entre escuelas: en 95 % de ellas estaría entre $-0.9$ y 6.9."

## Dónde leerlo
El <a href="https://www.bristol.ac.uk/media-library/sites/cmm/migrated/documents/randomslopeweb.pdf" target="_blank" rel="noreferrer">material de la Universidad de Bristol sobre pendientes aleatorias</a> explica la covarianza con dibujos y advierte sobre el punto cero. En inglés.

## Explícalo sin mirar
1. Qué agrega una pendiente por grupo.
1. Por qué las diferencias entre escuelas dependen de $x$.
1. Por qué más alumnos no arreglan el error del efecto promedio.
:::modelo Por qué más alumnos no arreglan el error del efecto promedio.
El efecto promedio se calcula sobre las escuelas que tocaron. Si el efecto cambia de una escuela a otra, con otras escuelas saldría otro promedio. Más alumnos en las mismas escuelas miden mejor el efecto de cada una, pero no agregan escuelas.
- El efecto varía entre escuelas.
- Se observó solo una muestra de escuelas.
- El error baja con más escuelas.
falta | Que con pocos alumnos por escuela también se gana algo al agregar alumnos.
:::
