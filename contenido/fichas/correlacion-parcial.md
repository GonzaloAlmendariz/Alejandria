---
en: partial correlation
simbolos: ["r_{xy}", "r_{xz}", "r_{yz}", "r_{xy\\cdot z}"]
alias: [correlación parcial, partial correlation, correlación controlando por otra variable, correlación espuria, spurious correlation, relación aparente]
preguntas: ["¿La relación entre dos cosas se debe a una tercera?", "¿Cómo le quito la edad a una correlación?"]
respuesta: "Es la correlación entre dos variables después de quitarles a las dos lo que una tercera explica. Si baja a cero, la tercera basta para explicar la relación."
formula: |
  $$\frac{\n{1}{0.48}-\n{2}{0.8\cdot0.6}}{\n{3}{0.6\cdot0.8}}=0$$
  1 arriba | correlación entre las dos
  2 arriba | la que anticipa la tercera
  3 abajo | lo que a cada una le queda sin explicar
  lee | cero punto cuarenta y ocho menos cero punto ocho por cero punto seis da cero.
figura: correlacion-parcial
calculadora: correlacion-parcial
apuesta:
  p: "Entre niños de 6 a 12 años, el tamaño del zapato y el vocabulario tienen una correlación de 0.48. ¿Qué queda si se comparan niños de la misma edad?"
  o: ["Casi nada", "Lo mismo", "Una correlación más alta"]
  x: "Los mayores calzan más y saben más palabras. Con la edad fija, lo uno no dice nada de lo otro."
confunde:
  - [residuos, "Hace lo mismo con la pendiente. Aquí el resultado va de -1 a 1 y no tiene unidades."]
  - [parcial, "La derivada parcial también deja algo fijo, y es otra cuenta."]
---
## Notación
Niños de 6 a 12 años. Son datos inventados.

- $x$ | **El tamaño del zapato.** |
- $y$ | **El vocabulario.** |
- $z$ | **La edad.** |
- $r_{xy}$ | **La correlación entre zapato y vocabulario.** | $0.48$
- $r_{xz}$ | **Entre zapato y edad.** | $0.8$
- $r_{yz}$ | **Entre vocabulario y edad.** | $0.6$
- $r_{xy\cdot z}$ | **La correlación parcial:** entre $x$ y $y$, quitando $z$. | $0$

### Símbolos de fichas anteriores
- $\operatorname{Cov},\;V$ | **La covarianza y la varianza.** |
- $\tilde x,\;\tilde y$ | **Los residuos:** lo que queda de cada una al predecirla con $z$. |

## Definición y supuestos
Se predice $x$ con $z$ y se guarda el residuo. Se hace lo mismo con $y$. **La correlación parcial es la correlación entre los dos residuos.**

Se supone que:
1. $z$ se relaciona con las otras dos **en línea recta.** Si la relación es curva, no se quita toda.
1. $z$ no determina por completo a ninguna de las dos.

No se supone nada sobre qué causa qué.

## Teorema
### a. La fórmula
:::anota
$$r_{xy\cdot z}=\frac{r_{xy}-\n{1}{r_{xz}\,r_{yz}}}{\sqrt{(1-r_{xz}^2)(1-r_{yz}^2)}}$$
1 arriba | la correlación que $z$ crea por sí sola
:::
### b. Cuándo es cero
Es cero justo cuando $r_{xy}=r_{xz}\,r_{yz}$.

## Demostración
**El plan.** Se pasan las tres variables a desviaciones estándar. Así las pendientes son correlaciones, y las cuentas quedan cortas.

### 1. Los residuos
Con las variables en desviaciones estándar, la pendiente de $x$ sobre $z$ es $r_{xz}$. El residuo es $\tilde x=x-r_{xz}z$, y $\tilde y=y-r_{yz}z$.
:::usa recta
La pendiente es la covarianza entre la varianza de $z$, que ahora es 1.
:::
### 2. Cuánto varía lo que queda
$$V(\tilde x)=1-2r_{xz}\cdot r_{xz}+r_{xz}^2=1-r_{xz}^2$$
Con $\tilde y$ es igual: $1-r_{yz}^2$.
:::cuenta Zapato y vocabulario
Al zapato le queda $1-0.64=0.36$ de su varianza. Al vocabulario, $1-0.36=0.64$. Las desviaciones son 0.6 y 0.8.
:::
### 3. Qué relación tienen
$$\operatorname{Cov}(\tilde x,\tilde y)=r_{xy}-r_{yz}r_{xz}-r_{xz}r_{yz}+r_{xz}r_{yz}=r_{xy}-r_{xz}r_{yz}$$
Se divide entre las dos desviaciones. **Queda probado (a).** El divisor es positivo, así que el resultado es cero solo si lo de arriba es cero. **Queda probado (b).**
:::usa covarianza
La covarianza se reparte sobre las restas.
:::
:::cuenta Con la edad
$0.48-0.8\cdot0.6=0$. La edad basta para explicar toda la correlación.
:::

## Un ejemplo resuelto
En 80 distritos, el número de policías y el de robos tienen una correlación de 0.72. Los policías se relacionan con la población en 0.8, y los robos en 0.6. Son datos inventados.

:::anota
$$\frac{0.72-\n{1}{0.8\cdot0.6}}{\n{2}{0.6\cdot0.8}}=\frac{0.24}{0.48}=0.5$$
1 arriba | la población explica 0.48
2 abajo | lo que varía cada una con la misma población
:::

**La relación baja de 0.72 a 0.5, y no desaparece.** Entre distritos de igual población, los que tienen más policías tienen más robos.

**Eso no dice que los policías traigan robos.** Lo más probable es lo contrario: se los manda adonde hay robos. La correlación parcial descarta una explicación, la población, y deja abiertas las demás.

## Problemas
### Quitar la edad
La correlación entre dos variables es 0.6. Cada una tiene correlación de 0.6 con la edad. ¿Cuánto es la correlación parcial, quitando la edad?
:::respuesta 0.375 0.006
Correcto.
:::
:::si 0.24
Falta dividir entre lo que a cada una le queda sin explicar, $0.8\cdot0.8$.
:::
:::si 0.6
Esa es la correlación sin quitar nada.
:::
:::si 0
Sería cero si la correlación original fuera $0.6\cdot0.6=0.36$.
:::
:::pista
$(0.6-0.36)/0.64$.
:::
:::solución
$0.24/0.64=0.375$.
:::
### Cuánta anticipa la tercera
Dos variables tienen correlación de 0.9 y 0.5 con el ingreso. Si el ingreso fuera lo único que las une, ¿qué correlación tendrían entre ellas?
:::respuesta 0.45 0.005
Correcto.
:::
:::si 1.4
Se multiplican. Ninguna correlación pasa de 1.
:::
:::si 0.7
Ese es el promedio de las dos.
:::
:::pista
Mira cuándo es cero la parcial.
:::
:::solución
$0.9\cdot0.5=0.45$. Una correlación observada cerca de 0.45 no necesita otra explicación.
:::
### Sube al controlar
Dos variables tienen una correlación de 0.10. Al quitar una tercera, la parcial es 0.45. ¿Qué pudo pasar?
:::opciones
- La tercera empujaba en sentido contrario y tapaba la relación :: Correcto. El producto $r_{xz}r_{yz}$ era negativo.
- Hay un error, porque controlar siempre baja la correlación :: Puede subir, bajar o cambiar de signo.
- La muestra era chica :: Puede influir, y no hace falta para que pase.
:::
:::pista
¿Qué signo tiene que tener $r_{xz}r_{yz}$ para que la resta crezca?
:::
:::solución
Con $r_{xz}=0.5$ y $r_{yz}=-0.5$, arriba queda $0.10+0.25=0.35$ y abajo 0.75. Da 0.47.
:::
### Tercera sin relación con una
Si $r_{xz}=0$, demuestra que la correlación parcial no puede ser más débil que la original.
:::pista
Pon cero en la fórmula y mira el divisor.
:::
:::solución
Queda $r_{xy}/\sqrt{1-r_{yz}^2}$. El divisor es menor o igual que 1, así que el resultado es igual o más lejos de cero. La tercera quita ruido de $y$ sin tocar a $x$. Es lo que hace un buen control en un experimento.
:::

## Cuándo no vale
- **Si la tercera es consecuencia de las dos,** quitarla inventa una relación: [[malos]].
- **Si está en el camino entre una y otra,** se quita justo el efecto que se buscaba: [[mediacion]].
- **Si se midió con error,** quita solo una parte: [[control-mal-medido]].
- **Cero no es independencia.** Puede quedar una relación curva.

## En R
```r
parcial <- function(xy, xz, yz) (xy - xz * yz) / sqrt((1 - xz^2) * (1 - yz^2))
round(parcial(0.48, 0.8, 0.6), 2); parcial(0.72, 0.8, 0.6)   # 0 y 0.5
round(parcial(0.6, 0.6, 0.6), 3)                             # 0.375
set.seed(2); n <- 1e5; edad <- rnorm(n)
zapato <- 0.8 * edad + 0.6 * rnorm(n); palabras <- 0.6 * edad + 0.8 * rnorm(n)
round(cor(zapato, palabras), 2)                              # 0.48
round(cor(resid(lm(zapato ~ edad)), resid(lm(palabras ~ edad))), 2)   # 0
```

## Para el informe
"La correlación entre policías y robos es 0.72. Entre distritos de igual población es 0.50. La diferencia se debe a que los distritos grandes tienen más de ambos."

## Dónde leerlo
La Universidad Estatal de Pensilvania tiene un <a href="https://online.stat.psu.edu/stat505/book/export/html/667" target="_blank" rel="noreferrer">ejemplo con pruebas de inteligencia</a> que compara la correlación común y la parcial. En inglés.

## Explícalo sin mirar
1. Qué se le quita a cada variable.
1. Cuándo la parcial es cero.
1. Por qué controlar puede subir una correlación.
:::modelo Cuándo la parcial es cero.
Es cero cuando la correlación entre las dos es justo el producto de sus correlaciones con la tercera. En ese caso, la tercera sola basta para que las dos se muevan juntas. Con la tercera fija, saber una ya no ayuda a adivinar la otra, al menos en línea recta.
- La correlación es el producto de las otras dos.
- La tercera basta para explicarla.
- Solo habla de relaciones en línea recta.
falta | Concluir que no hay relación de ningún tipo.
:::
