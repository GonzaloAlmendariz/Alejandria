---
en: ridge regression, lasso, shrinkage, regularization
simbolos: ["λ", "b/(1+λ/S)"]
alias: [ridge, lasso, regresión ridge, regresión penalizada, regularización, contracción, encogimiento, shrinkage, elastic net]
preguntas: ["Tengo 80 variables y 200 casos. ¿Qué hago?", "¿Por qué convendría achicar los coeficientes a propósito?"]
respuesta: "Ridge y lasso achican los coeficientes hacia cero a propósito. Cada uno queda con un poco de sesgo y varía mucho menos, y las predicciones en datos nuevos mejoran."
formula: |
  $$\n{1}{\sum(y_i-\hat y_i)^2}+\lambda\cdot\n{2}{\sum b_j^2}\ \text{ o }\ \n{3}{\sum|b_j|}$$
  1 abajo | que se ajuste a los datos
  2 arriba | ridge: castiga los coeficientes grandes
  3 abajo | lasso: además lleva algunos a cero
  lee | se busca lo menor de la suma de errores al cuadrado, más lambda por la suma de los coeficientes al cuadrado o de sus valores absolutos.
figura: contraccion
apuesta:
  p: "Un coeficiente se estima sin sesgo, con mucho ruido. ¿Se puede mejorar al multiplicarlo por un número menor que 1?"
  o: ["Sí, siempre hay un número que baja el error", "No, porque se agrega sesgo", "Solo si la muestra es chica"]
  x: "Achicar un poco casi no agrega sesgo y quita varianza. Siempre hay un punto que conviene."
confunde:
  - [colinealidad, "Ridge resuelve la inestabilidad de dos variables muy parecidas: reparte el efecto entre ambas. A cambio, ya no estima el efecto de cada una."]
  - [areas, "Es la misma idea que acercar el dato de un distrito chico al del resto: se acepta un poco de sesgo para bajar mucho la varianza."]
---
## Notación
En las cuatro casas se quita el promedio a las dos variables. Personas: −2, 0, −1 y 3. Gasto: −3, −1, 1 y 3.
- $b$ | **El coeficiente usual,** el de mínimos cuadrados. | $1$
- $S$ | **La suma de los cuadrados** de la variable centrada. | $14$
- $\lambda$ | **La penalización.** Se lee "lambda". Con cero no hay cambio. | $14$
- $b_R$ | **El coeficiente de ridge.** | $0.5$
- $b_L$ | **El coeficiente de lasso.** | $0.5$
- $c$ | **El factor** por el que se multiplica un coeficiente. |

### Símbolos de fichas anteriores
- $\beta$ | **El coeficiente real.** |
- $v$ | **La varianza de $b$** de una muestra a otra. |
- $|b|$ | **El valor absoluto:** el número sin su signo. | $1$

## Definición y supuestos
Las fórmulas exactas valen cuando las variables no tienen correlación entre sí. Con correlación hay que calcularlas en la computadora, y la idea es la misma.

1. **Las variables van en la misma escala,** en desviaciones estándar. Si no, el castigo depende de las unidades: el ingreso en soles casi no se castigaría y en miles de soles sí.
1. **El intercepto no se castiga.**
1. **$\lambda$ se elige con [[validacion-cruzada|validación cruzada]],** no a mano.

El objetivo es **predecir**. Para informar el efecto de una variable, estos coeficientes no sirven: están achicados a propósito.

## Teorema
### a. Ridge
:::anota
$$b_R=b\cdot\n{1}{\frac{S}{S+\lambda}}$$
1 arriba | la misma proporción para todos
:::
### b. Lasso
:::anota
$$b_L=\text{signo}(b)\cdot\max\Bigl(|b|-\n{1}{\frac{\lambda}{2S}},\;\n{2}{0}\Bigr)$$
1 abajo | la misma cantidad para todos
2 arriba | si no alcanza, sale del modelo
:::
### c. Siempre conviene achicar algo
:::anota
$$E(cb-\beta)^2\ \text{es menor en}\ c=\n{1}{\frac{\beta^2}{\beta^2+v}}$$
1 abajo | menor que 1 siempre que haya ruido
:::

## Demostración
**El plan.** Con una variable, lo que se busca es el punto más bajo de una parábola, y se deriva. En lasso el valor absoluto tiene un quiebre en cero y hay que mirar cada lado. Para (c), el error se separa en varianza y sesgo: una baja y el otro sube cuando $c$ se achica.

### 1. Ridge
Los errores al cuadrado son una parábola con el fondo en $b$. Se le suma el castigo:
:::anota
$$\n{1}{S\,(\beta-b)^2}+\n{2}{\lambda\beta^2}$$
1 abajo | lo que se pierde al alejarse de $b$
2 arriba | lo que cuesta ser grande
:::

La derivada es $2S(\beta-b)+2\lambda\beta$. Al igualarla a cero, $\beta(S+\lambda)=Sb$. **Queda probado (a).**
:::usa minimo
En el punto más bajo de una parábola, la derivada es cero.
:::
:::casas
$14/(14+14)=0.5$. Con $\lambda=28$ sería $14/42=0.33$: nunca llega a cero.
:::
### 2. Lasso
Supón $b$ positivo. Para $\beta$ positivo, la derivada es $2S(\beta-b)+\lambda$, que vale cero en:
:::anota
$$\beta=b-\n{1}{\frac{\lambda}{2S}}$$
1 abajo | un descuento fijo
:::

Si ese número es negativo, no hay un punto bajo a la derecha del cero. A la izquierda tampoco: ahí el castigo empuja hacia el cero y los datos también. El mínimo queda justo en el quiebre, en cero. Con $b$ negativo es igual, con el signo cambiado. **Queda probado (b).**
:::usa minimo
Si la función baja hasta un punto y sube después, el mínimo está ahí, aunque haya un quiebre.
:::
:::casas
Con $\lambda=14$, $1-14/28=0.5$. Con $\lambda=28$, $1-1=0$: la variable sale.
:::
### 3. Varianza contra sesgo
Si $b$ no tiene sesgo y su varianza es $v$, al multiplicarlo por $c$ quedan:
:::anota
$$E(cb-\beta)^2=\n{1}{c^2v}+\n{2}{(1-c)^2\beta^2}$$
1 abajo | la varianza baja
2 arriba | el sesgo sube, al cuadrado
:::

La derivada en $c$ es $2cv-2(1-c)\beta^2$, y vale cero en $c=\beta^2/(\beta^2+v)$. **Queda probado (c).** Cerca de $c=1$ el sesgo casi no crece y la varianza ya baja: el primer achique es gratis.
:::usa minimo
La derivada es cero en el punto más bajo.
:::
:::cuenta Con un coeficiente ruidoso
$\beta=2$ y $v=4$: conviene $c=4/8=0.5$. El error pasa de 4 a $1+1=2$, la mitad.
:::

## Un ejemplo resuelto
Cinco variables sin correlación entre sí, con $S=100$ cada una. Se castiga con $\lambda=100$:

| Variable | Usual | Ridge | Lasso |
|:--|--:|--:|--:|
| Educación | 2.00 | 1.00 | 1.50 |
| Edad | 0.80 | 0.40 | 0.30 |
| Personas | 0.30 | 0.15 | 0 |
| Distancia | −0.20 | −0.10 | 0 |
| Mes de entrevista | 0.05 | 0.03 | 0 |

Ridge divide todo entre 2 y deja las cinco. Lasso resta 0.5 y se queda con dos.

| | Ridge | Lasso |
|:--|:--|:--|
| Conviene si | muchas variables aportan un poco | pocas aportan casi todo |
| Con dos variables casi iguales | reparte entre ambas | se queda con una, casi al azar |
| Modelo final | con todas | corto |

La **red elástica** mezcla los dos castigos.

## Problemas
### Coeficiente con ridge
Un coeficiente vale 4, con $S=50$. ¿Cuánto vale con ridge y $\lambda=30$?
:::respuesta 2.5
Correcto.
:::
:::si 1.5
Multiplicaste por $\lambda/(S+\lambda)$. Va $S$ arriba.
:::
:::si 3.7
Ese es el de lasso.
:::
:::pista
$4\cdot50/80$.
:::
:::solución
$4\cdot\dfrac{50}{50+30}=2.5$.
:::
### Coeficiente con lasso
Un coeficiente vale 4, con $S=50$. ¿Cuánto vale con lasso y $\lambda=30$?
:::respuesta 3.7
Correcto.
:::
:::si 3.4
El descuento es $\lambda/(2S)$. Falta el 2.
:::
:::si 2.5
Ese es el de ridge.
:::
:::pista
El descuento es $30/100$.
:::
:::solución
$4-\dfrac{30}{2\cdot50}=3.7$. Un coeficiente de 0.2 habría quedado en cero.
:::
### Mejor factor
Un coeficiente real es 2 y su estimación tiene varianza 1. ¿Por qué número conviene multiplicarla?
:::respuesta 0.8
Correcto.
:::
:::si 0.67
$\beta$ va al cuadrado.
:::
:::si 1
Sin achicar, el error es 1. Con 0.8 baja a 0.8.
:::
:::pista
$\beta^2/(\beta^2+v)$.
:::
:::solución
$4/(4+1)=0.8$. En la práctica $\beta$ no se conoce, y por eso se busca $\lambda$ probando con datos apartados.
:::
### Variables que lasso dejó fuera
Lasso elige 6 de 40 variables para predecir la deserción escolar. El ingreso del hogar no quedó. ¿Qué se puede decir?
:::opciones
- Que con las otras seis, el ingreso no mejoró la predicción :: Correcto. Puede importar mucho y estar representado por otra variable parecida.
- Que el ingreso no influye en la deserción :: Lasso no prueba efectos. Entre dos variables parecidas se queda con una.
- Que las seis elegidas son las causas :: Sirven para predecir. Con otra muestra podrían salir otras.
:::
:::pista
¿Qué hace lasso con dos variables casi iguales?
:::
:::solución
Lasso responde "con qué predigo", no "qué causa". Los valores p usuales calculados después de la elección tampoco valen.
:::
### Ganancia en el mejor punto
Demuestra que, con el mejor $c$, el error es $c\cdot v$. ¿Puede ser mayor que el original?
:::pista
Reemplaza $1-c=v/(\beta^2+v)$.
:::
:::solución
$c^2v+(1-c)^2\beta^2=\dfrac{\beta^4v+v^2\beta^2}{(\beta^2+v)^2}=\dfrac{\beta^2v\,(\beta^2+v)}{(\beta^2+v)^2}=c\,v$.

Como $c$ es menor que 1, el error nunca es mayor que $v$. La ganancia es grande cuando el ruido es grande frente a $\beta$.
:::

## Cuándo no vale
- **Para medir un efecto.** El coeficiente está achicado, y su intervalo usual es falso. Hay métodos que usan lasso solo para elegir controles, con dos pasos.
- **Sin poner las variables en la misma escala,** el resultado depende de las unidades. `glmnet` lo hace solo.
- **Con pocas variables y muchos casos** da casi lo mismo que la regresión usual.
- **En una encuesta por conglomerados,** la validación cruzada separa conglomerados enteros, no personas.
- **Si quieres un intervalo de cada coeficiente,** conviene achicarlos con una previa: [[regresion-bayes|regresión con previas]].

## En R
```r
x <- c(-2, 0, -1, 3); y <- c(-3, -1, 1, 3); S <- sum(x^2); b <- sum(x * y) / S
c(b, b * S / (S + 14), max(b - 14 / (2 * S), 0))      # 1 0.5 0.5
optimize(function(k) sum((y - k * x)^2) + 14 * abs(k), c(-5, 5))$minimum   # 0.5
# con el paquete glmnet: cv.glmnet(X, y, alpha = 1) es lasso; alpha = 0, ridge
```

## Para el informe
"Se eligieron las variables con lasso, con la penalización de menor error en validación cruzada de 10 grupos. El modelo sirve para predecir. Sus coeficientes no se interpretan como efectos."

## Dónde leerlo
<a href="https://online.stat.psu.edu/stat508/Lesson06.html" target="_blank" rel="noreferrer">Curso STAT 508</a>, de la Universidad Estatal de Pensilvania, lección 6, en inglés: ridge y lasso, con la elección de la penalización.

## Explícalo sin mirar
1. Por qué un estimador con sesgo puede ser mejor.
1. En qué se diferencian los achiques de ridge y lasso.
1. Por qué lasso deja variables en cero y ridge no.
1. Por qué no se usan para informar un efecto.
:::modelo Por qué un estimador con sesgo puede ser mejor.
Lo que importa es qué tan lejos cae la estimación del valor real, y esa distancia tiene dos partes: cuánto cambia de una muestra a otra y cuánto se corre en promedio. Un coeficiente sin sesgo y muy ruidoso suele caer lejos. Si lo achico un poco, se corre apenas y cambia bastante menos. El error total baja. Si lo achico demasiado, el sesgo gana y empeora: por eso se busca el punto medio con datos apartados.
- El error junta varianza y sesgo.
- Achicar un poco quita más varianza que el sesgo que agrega.
- Hay un punto en que deja de convenir.
falta | Decir que mientras más se achique, mejor.
:::
