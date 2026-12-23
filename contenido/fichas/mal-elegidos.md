---
en: big data paradox, data defect correlation
simbolos: ["ρ", f]
alias: [big data, muestra no probabilística, muestra voluntaria, encuesta abierta, encuesta por internet, encuesta en redes, meng, opt-in, conveniencia, data defect correlation, representatividad, paradoja de los datos grandes]
preguntas: ["¿Diez mil respuestas en redes valen más que mil sorteadas?", "¿Una muestra muy grande compensa que no sea aleatoria?"]
respuesta: "Una muestra enorme de voluntarios puede valer menos que veinte personas sorteadas. Lo que importa es cuánto se relaciona participar con lo que preguntas."
formula: '\bar y_{\mathcal R}-\bar y_{\mathcal U}=\rho\cdot\sqrt{\frac{1-f}f}\cdot\sigma'
figura: mal-elegidos
calculadora: mal-elegidos
apuesta:
  p: "Una encuesta abierta en internet junta 10 000 respuestas en un país de 25 millones de adultos. Participar y opinar tienen una correlación de solo 0.005. ¿A cuántas personas sorteadas equivale?"
  o: [A unas 16, A unas 1600, A casi 10 000]
  x: "El error es $0.005\\cdot\\sqrt{2499}\\cdot50\\approx12.5$ puntos. Ese es el tamaño típico del error con 16 personas sorteadas."
confunde:
  - [no-responde, "Es la misma covarianza, contada desde otro lado. Aquí no hubo sorteo al comienzo."]
  - [error-estandar, "Con un sorteo, el tamaño de la población casi no importa. Sin sorteo, importa muchísimo."]
---
## Notación
En las cuatro casas, solo C y D contestan por su cuenta. Gastan 6 y 8.
- $R_i$ | **Vale 1 si la persona $i$ participa.** | $0,0,1,1$
- $f=n/N$ | **Qué parte de la población participa.** | $\tfrac12$
- $\bar y_{\mathcal R}$ | **El promedio de quienes participan.** | $7$
- $\bar y_{\mathcal U}$ | **El promedio real.** | $5$
- $\sigma$ | **La desviación de $y$ en la población,** entre $N$. | $2.24$
- $\rho$ | **La correlación entre participar y responder,** en la población. | $0.89$
- $n_{\text{ef}}$ | **Cuántas personas sorteadas darían un error así.** |

## Definición y supuestos
No se supone casi nada. $R$ y $y$ son dos columnas de números en toda la población, y una muestra cualquiera, sorteada o no, es una columna $R$. Solo hace falta que $0<n<N$ y que $y$ no sea constante.

La correlación $\rho$ se llama a veces **correlación del defecto de los datos**. En la vida real no se conoce, porque haría falta la $y$ de quienes no participaron. Sirve para saber qué tan chica tendría que ser.

## Teorema
### a. El error es un producto
$$\bar y_{\mathcal R}-\bar y_{\mathcal U}=\rho\cdot\sqrt{\frac{1-f}f}\cdot\sigma$$
Es exacto, para cualquier muestra.
### b. Lo que logra un sorteo
En una muestra aleatoria simple,
$$E(\rho)=0,\qquad E(\rho^2)=\frac1{N-1}$$
### c. Cuántas valen
$$n_{\text{ef}}\approx\frac f{1-f}\cdot\frac1{\rho^2}$$

## Demostración
### 1. La covarianza con quien participa
El promedio de $R_iy_i$ en la población es $\tfrac1N\sum_{\mathcal R}y_i=f\,\bar y_{\mathcal R}$. Entonces
$$\operatorname{Cov}(R,y)=f\,\bar y_{\mathcal R}-f\,\bar y_{\mathcal U}=f\,(\bar y_{\mathcal R}-\bar y_{\mathcal U})$$
:::usa covarianza
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$.
:::
### 2. Pasar a correlación
$R$ solo vale 0 o 1, y su desviación es $\sqrt{f(1-f)}$. Por definición, $\operatorname{Cov}(R,y)=\rho\,\sqrt{f(1-f)}\;\sigma$. Iguala, divide entre $f$ y usa que $\tfrac{\sqrt{f(1-f)}}f=\sqrt{\tfrac{1-f}f}$. **Queda probado (a).**
:::cuenta En las cuatro casas
$0.894\cdot1\cdot2.236=2$, y $7-5=2$.
:::
### 3. Con un sorteo
La esperanza del error es cero, así que la de $\rho$ también. Eleva (a) al cuadrado y promedia: a la izquierda queda la varianza que ya conoces, $(1-f)\tfrac{S^2}n$. Como $S^2=\tfrac N{N-1}\sigma^2$ y $n=fN$,
$$E(\rho^2)\cdot\frac{1-f}f\,\sigma^2=\frac{1-f}f\cdot\frac{\sigma^2}{N-1}$$
**Queda probado (b).**
:::usa error-estandar
La varianza del promedio con sorteo simple.
:::
:::nota Ahí está la magia del sorteo
Con 25 millones de personas, deja un $\rho$ típico de 0.0002. Ningún voluntariado lo consigue por casualidad.
:::
### 4. Igualar los errores
Busca el $n$ de un sorteo cuyo error típico al cuadrado, cerca de $\sigma^2/n$, sea igual a $\rho^2\tfrac{1-f}f\sigma^2$. Despeja. **Queda probado (c),** con la aproximación de que $n_{\text{ef}}$ es chico comparado con $N$.

## Un ejemplo resuelto
Un porcentaje cercano a 50 tiene $\sigma=50$ puntos. La población es de 25 millones.

| Respuestas | $\rho$ | Error | Valen por |
|---|---|---|---|
| 10 000 | 0.001 | 2.5 puntos | 400 |
| 10 000 | 0.005 | 12.5 puntos | 16 |
| 100 000 | 0.005 | 3.9 puntos | 161 |
| 1 000 000 | 0.005 | 1.2 puntos | 1667 |

Y sin embargo, el "margen de error" que saldría de la fórmula con 100 000 respuestas es de ±0.3 puntos. **Mientras más grande la muestra, más seguro estás de un número equivocado.**

:::nota Un caso real
Meng (2018) estudió las encuestas de la elección de 2016 en Estados Unidos. Unos 2.3 millones de respuestas valían, para el voto por Trump, lo que unas 400 personas sorteadas. Bastaba un $\rho$ de −0.005.
:::

## Problemas
### Una universidad
De 20 000 alumnos contestan 5000 una encuesta en línea. La correlación entre contestar y estar satisfecho es 0.05, y $\sigma=50$ puntos. ¿De cuántos puntos es el error?
:::respuesta 4.33 0.03
Correcto. La cuarta parte de la universidad, y 4 puntos de error.
:::
:::si 5
Usaste $\sqrt{1/f}$. Va $\sqrt{(1-f)/f}$.
:::
:::si 2.5
Falta el factor de la fracción que participó.
:::
:::pista
$f=0.25$ y $\sqrt{0.75/0.25}=1.732$.
:::
:::solución
$0.05\cdot1.732\cdot50=4.33$.
:::
### Cuántas valen
En esa misma encuesta, ¿a cuántos alumnos sorteados equivalen las 5000 respuestas?
:::respuesta 133 1
Correcto.
:::
:::si 6.67
Falta elevar $\rho$ al cuadrado: va $1/0.0025$ y no $1/0.05$.
:::
:::pista
$\tfrac13\cdot\dfrac1{0.05^2}$.
:::
:::solución
$400/3\approx133$. Sortear 300 y perseguirlos sería mejor.
:::
### El doble de respuestas
Una campaña duplica las respuestas de 10 000 a 20 000, en 25 millones. $\rho$ no cambia. ¿Por cuánto se multiplica el error?
:::respuesta 0.707 0.005
Correcto. Y para bajarlo a la mitad hay que cuadruplicar.
:::
:::si 0.5
El error va con la raíz.
:::
:::pista
Con $f$ muy chica, el error va con $\sqrt{1/f}$.
:::
:::solución
$\sqrt{1/2}\approx0.71$. Eso, si quienes llegan con la campaña no son todavía más distintos.
:::
### ¿Qué conviene?
Tienes dinero para subir de 10 000 a 40 000 respuestas voluntarias o para bajar $\rho$ de 0.004 a 0.001, ponderando por variables que explican quién participa. ¿Qué eliges?
:::opciones
- Bajar $\rho$ :: Correcto. El error se divide entre 4. Con más respuestas, solo entre 2.
- Subir a 40 000 :: Solo divide el error entre 2, por la raíz.
- Da igual :: Uno entra directo en el producto y el otro, con raíz.
:::
:::pista
¿Qué factor de (a) cambia en cada caso?
:::
:::solución
La primera.
:::
### El censo
Muestra con (a) qué pasa con el error si participa el 95 % de la población. ¿Es seguro que sea chico?
:::pista
Calcula $\sqrt{(1-f)/f}$.
:::
:::solución
Con $f=0.95$ el factor es 0.23. Aun con $\rho=0.10$ y $\sigma=50$, el error es 1.1 puntos. Es chico, y no es cero: hasta un censo falla si quienes faltan son distintos. La mayor $\rho$ posible también se reduce cuando faltan pocos.
:::

## Cuándo no vale
- **No sirve para corregir,** porque $\rho$ no se conoce. Sirve para dudar en la medida justa.
- **$\rho$ cambia con la pregunta.** La misma muestra puede servir para edad y fallar en política.
- **Una muestra chica y voluntaria tampoco es mejor.** El problema no es el tamaño.

## En R
```r
error <- function(rho, n, N, s = 50) rho * sqrt((N - n) / n) * s
error(0.005, c(1e4, 1e5, 1e6), 25e6)      # 12.5 3.9 1.2

n_ef <- function(rho, n, N) n / (N - n) / rho^2
n_ef(0.005, c(1e4, 1e5, 1e6), 25e6)       # 16 161 1667
```

## Para el informe
"Los participantes se inscribieron por su cuenta. Los resultados describen a quienes respondieron, y no se informa margen de error porque no hubo selección aleatoria."

## Dónde leerlo
- @lohr(15.2) compara el error de una muestra elegida sin sorteo con el de una sorteada.
- Meng (2018), <a href="https://par.nsf.gov/servlets/purl/10207573" target="_blank" rel="noreferrer">sobre las muestras grandes y la elección de 2016</a>, en inglés.

## Explícalo sin mirar
1. Los tres factores del error, y cuál controla un sorteo.
1. Por qué aquí sí importa el tamaño de la población.
1. Por qué un margen de ±0.3 puede ser una mala señal.
1. Qué harías con cien mil respuestas que ya tienes.
