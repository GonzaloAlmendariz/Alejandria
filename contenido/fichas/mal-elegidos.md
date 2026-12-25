---
en: big data paradox, data defect correlation
simbolos: ["ρ", f]
alias: [big data, muestra no probabilística, muestra voluntaria, encuesta abierta, encuesta por internet, encuesta en redes, meng, opt-in, conveniencia, data defect correlation, representatividad, paradoja de los datos grandes]
preguntas: ["¿Diez mil respuestas en redes valen más que mil sorteadas?", "¿Una muestra muy grande compensa que no sea aleatoria?"]
respuesta: "Una muestra enorme de voluntarios puede valer menos que veinte personas sorteadas. Lo que importa es cuánto se relaciona participar con lo que preguntas."
formula: |
  $$\n{1}{\bar y_{\mathcal R}-\bar y_{\mathcal U}}=\n{2}{\rho}\cdot\n{3}{\sqrt{\frac{1-f}f}}\cdot\n{4}{\sigma}$$
  1 arriba | el error: quienes participan, menos todos
  2 abajo | cuánto va participar con opinar
  3 arriba | cuántos faltan por cada uno que participó, en raíz
  4 abajo | qué tan distinta es la gente
  lee | el error es la relación entre participar y opinar, por los que faltan, por lo distinta que es la gente.
figura: mal-elegidos
calculadora: mal-elegidos
apuesta:
  p: "Una encuesta abierta en internet junta 10 000 respuestas en un país de 25 millones de adultos. Participar y opinar tienen una correlación de solo 0.005. ¿A cuántas personas sorteadas equivale?"
  o: [A unas 16, A unas 1600, A casi 10 000]
  x: "El error es $0.005\\cdot\\sqrt{2499}\\cdot50\\approx12.5$ puntos. Con 16 personas sorteadas, el error estándar es ese mismo."
confunde:
  - [error-estandar, "**\"Con diez mil respuestas, el error es mínimo.\"** Es falso si no hubo sorteo. El error depende de cuánto se relaciona participar con lo que preguntas, y crece con el tamaño de la población. Con un sorteo, ese tamaño casi no importa."]
  - [no-responde, "Es la misma covarianza, contada desde otro lado. Aquí no hubo sorteo al comienzo."]
  - [evaluar-campana, "En una campaña pasa lo mismo: quien la oyó es distinto de quien no. Esa ficha dice con quién comparar."]
---
## Notación
En las cuatro casas, solo C y D contestan por su cuenta. Gastan 6 y 8.
:::anota
$$\n{1}{\bar y}_{\n{2}{\mathcal R}}$$
1 arriba | la raya: es un promedio
2 abajo | de quiénes: $\mathcal R$, los que respondieron
:::

- $R_i$ | **Vale 1 si la persona $i$ participa.** | $0,0,1,1$
- $f=n/N$ | **Qué parte de la población participa.** | $\tfrac12$
- $\bar y_{\mathcal R}$ | **El promedio de quienes participan.** | $7$
- $\bar y_{\mathcal U}$ | **El promedio real.** | $5$
- $\sigma$ | **La desviación de $y$ en la población,** entre $N$. | $2.24$
- $\rho$ | **La correlación entre participar y responder,** en la población. | $0.89$
- $n_{\text{ef}}$ | **Cuántas personas sorteadas darían un error así.** |
- $y$ | **Lo que preguntas.** | $2,4,6,8$

### Símbolos de fichas anteriores
- $n,\;N$ | **Cuántos participan y cuántos hay en total.** | $2$ y $4$
- $S^2$ | **La varianza de $y$ en la población,** entre $N-1$. |
- $X,\;Y$ | **Dos variables cualesquiera,** en la regla de la covarianza. |

## Definición y supuestos
No se supone casi nada. $R$ y $y$ son dos columnas de números en toda la población, y una muestra cualquiera, sorteada o no, es una columna $R$. Solo hace falta que $0<n<N$ y que $y$ no sea constante.

La correlación $\rho$ se llama a veces **correlación del defecto de los datos**. En la vida real no se conoce, porque haría falta la $y$ de quienes no participaron. La fórmula sirve para saber qué tan chica tendría que ser.

## Teorema
### a. El error como producto
:::anota
$$\bar y_{\mathcal R}-\bar y_{\mathcal U}=\n{1}{\rho}\cdot\n{2}{\sqrt{\frac{1-f}f}}\cdot\sigma$$
1 arriba | esto lo controla un sorteo
2 abajo | esto baja con más respuestas, y despacio
:::

Es exacto, para cualquier muestra.
### b. Correlación bajo un sorteo
En una muestra aleatoria simple,
:::anota
$$\n{1}{E(\rho)=0},\quad\n{2}{E(\rho^2)}=\frac1{\n{3}{N-1}}$$
1 arriba | en promedio, salir sorteado no va con opinar
2 abajo | su tamaño típico, al cuadrado
3 abajo | en un país es enorme, así que $\rho$ queda casi en cero
:::

### c. Tamaño equivalente
:::anota
$$n_{\text{ef}}\approx\n{1}{\frac f{1-f}}\cdot\n{2}{\frac1{\rho^2}}$$
1 arriba | cuántos participaron por cada uno que no
2 abajo | el doble de relación divide entre cuatro
:::

## Demostración
**El plan.** Participar es una variable que vale 1 o 0. Con ella, la diferencia entre quienes contestaron y todos se escribe como una covarianza, y la covarianza, como una correlación por dos desviaciones. De ahí sale (a). Las otras dos partes comparan ese error con el de un sorteo.

### 1. Covarianza con la participación
Multiplicar por $R_i$ borra a quienes no participan. Por eso el promedio de $R_iy_i$ en la población es $\tfrac1N\sum_{\mathcal R}y_i=f\,\bar y_{\mathcal R}$.
:::anota
$$\operatorname{Cov}(R,y)=\n{1}{f\,\bar y_{\mathcal R}}-\n{2}{f\,\bar y_{\mathcal U}}=f\,\n{3}{(\bar y_{\mathcal R}-\bar y_{\mathcal U})}$$
1 arriba | el promedio del producto
2 abajo | el producto de los promedios
3 arriba | el error que buscas
:::

:::usa covarianza a
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$.
:::
:::cuenta Contestan C y D
El promedio de $R_iy_i$ es $\tfrac{0+0+6+8}4=3.5$. Le restas $\tfrac12\cdot5=2.5$ y queda 1. Es lo mismo que $\tfrac12(7-5)$.
:::
### 2. De covarianza a correlación
Una covarianza es la correlación por las dos desviaciones:
:::anota
$$\n{1}{f\,(\bar y_{\mathcal R}-\bar y_{\mathcal U})}=\rho\,\n{2}{\sqrt{f(1-f)}}\,\sigma$$
1 arriba | la covarianza del paso 1
2 abajo | la desviación de una columna de ceros y unos
:::

Divide entre $f$ y usa que $\tfrac{\sqrt{f(1-f)}}f=\sqrt{\tfrac{1-f}f}$. **Queda probado (a).**
:::cuenta En las cuatro casas
$0.894\cdot1\cdot2.236=2$, y $7-5=2$.
:::
### 3. Muestra sorteada
La esperanza del error es cero, así que la de $\rho$ también. Eleva (a) al cuadrado y promedia: a la izquierda queda la varianza que ya conoces, $(1-f)\tfrac{S^2}n$. Como $S^2=\tfrac N{N-1}\sigma^2$ y $n=fN$,
:::anota
$$E(\rho^2)\cdot\n{1}{\frac{1-f}f\,\sigma^2}=\n{1}{\frac{1-f}f\,\sigma^2}\cdot\n{2}{\frac1{N-1}}$$
1 arriba | está en los dos lados: se cancela
2 abajo | lo que queda
:::

**Queda probado (b).**
:::usa error-estandar b
La varianza del promedio con sorteo simple.
:::
:::cuenta Las seis muestras de dos casas
Los errores son $-2,-1,0,0,1$ y $2$. Divididos entre $1\cdot2.236$ y elevados al cuadrado: 0.8, 0.2, 0, 0, 0.2 y 0.8. El promedio es $\tfrac13$, igual que $\tfrac1{N-1}$.
:::
:::nota Valor de $\rho$ en un país
Con 25 millones de personas, el sorteo deja un $\rho$ de alrededor de 0.0002. Es muy difícil que una muestra de voluntarios llegue a un valor tan bajo.
:::
### 4. Igualdad de errores
¿Qué sorteo se equivoca lo mismo?
:::anota
$$\n{1}{\frac{\sigma^2}{n_{\text{ef}}}}=\n{2}{\rho^2\,\frac{1-f}f\,\sigma^2}$$
1 arriba | el error al cuadrado con $n_{\text{ef}}$ sorteados
2 abajo | el de los voluntarios, también al cuadrado
:::

Despeja $n_{\text{ef}}$. **Queda probado (c),** con la aproximación de que $n_{\text{ef}}$ es chico comparado con $N$.
:::cuenta 10 000 respuestas
Con $\sigma=50$ y un error de 12.5 puntos: $n_{\text{ef}}=50^2/12.5^2=16$ entrevistas sorteadas.
:::

## Un ejemplo resuelto
Un porcentaje cercano a 50 tiene $\sigma=50$ puntos. La población es de 25 millones. Con 10 000 respuestas y $\rho=0.005$:
:::anota
$$\n{1}{0.005}\cdot\n{2}{\sqrt{2499}}\cdot\n{3}{50}\approx12.5$$
1 arriba | una relación que nadie notaría
2 abajo | 2499 ausentes por cada respuesta
3 arriba | la desviación de un porcentaje cerca de 50
:::

| Respuestas | $\rho$ | Error | Equivalen a |
|---|---|---|---|
| 10 000 | 0.001 | 2.5 puntos | 400 |
| 10 000 | 0.005 | 12.5 puntos | 16 |
| 100 000 | 0.005 | 3.9 puntos | 161 |
| 1 000 000 | 0.005 | 1.2 puntos | 1667 |

Con 100 000 respuestas, el "margen de error" que saldría de la fórmula es de ±0.3 puntos, y el error real es de 3.9. **Al crecer la muestra, ese margen se angosta alrededor de un número equivocado.**

:::nota Elección de 2016 en Estados Unidos
Meng (2018) estudió las encuestas de la elección de 2016 en Estados Unidos. Unos 2.3 millones de respuestas valían, para el voto por Trump, lo que unas 400 personas sorteadas. Bastaba un $\rho$ de −0.005.
:::

## Problemas
### Encuesta en una universidad
De 20 000 alumnos contestan 5000 una encuesta en línea. La correlación entre contestar y estar satisfecho es 0.05, y $\sigma=50$ puntos. ¿De cuántos puntos es el error?
:::respuesta 4.33 0.03 puntos
Correcto. Contestó la cuarta parte de la universidad y aun así el error pasa de 4 puntos.
:::
:::si 5 finita
Usaste $\sqrt{1/f}$. Va $\sqrt{(1-f)/f}$.
:::
:::si 2.5
Falta el factor de la fracción que participó.
:::
:::pista
$f=0.25$ y $\sqrt{0.75/0.25}=1.732$.
:::
:::solución
:::anota
$$\n{1}{0.05}\cdot\n{2}{\sqrt{\tfrac{0.75}{0.25}}}\cdot50=4.33$$
1 arriba | la relación entre contestar y estar satisfecho
2 abajo | tres ausentes por cada uno que contestó
:::
:::
### Tamaño equivalente
En esa misma encuesta, ¿a cuántos alumnos sorteados equivalen las 5000 respuestas?
:::respuesta 133 1
Correcto.
:::
:::si 6.67
Falta elevar $\rho$ al cuadrado: va $1/0.0025$ y no $1/0.05$.
:::
:::pista
Usa la parte que contestó y la que no contestó. La correlación entra al cuadrado.
:::
:::pista
$\tfrac13\cdot\dfrac1{0.05^2}$.
:::
:::solución
$400/3\approx133$. Sería mejor sortear 300 e insistir hasta que contesten.
:::
### El doble de respuestas
Una campaña duplica las respuestas de 10 000 a 20 000, en 25 millones. $\rho$ no cambia. ¿Por cuánto se multiplica el error?
:::respuesta 0.707 0.005
Correcto. Y para bajarlo a la mitad hay que cuadruplicar.
:::
:::si 0.5 raiz-del-tamano
El error va con la raíz.
:::
:::pista
Con $f$ muy chica, el error va con $\sqrt{1/f}$.
:::
:::solución
$\sqrt{1/2}\approx0.71$. Eso, si quienes llegan con la campaña no son todavía más distintos.
:::
### Más respuestas o menos relación
Tienes dinero para subir de 10 000 a 40 000 respuestas voluntarias o para bajar $\rho$ de 0.004 a 0.001, ponderando por variables que explican quién participa. ¿Qué eliges?
:::opciones
- Bajar $\rho$ :: Correcto. El error se divide entre 4. Con más respuestas, solo entre 2.
- Subir a 40 000 :: Solo divide el error entre 2, por la raíz.
- Da igual :: Uno entra directo en el producto y el otro entra con raíz.
:::
:::pista
¿Qué factor de (a) cambia en cada caso?
:::
:::solución
La primera.
:::
### Participación de 95 %
Muestra con (a) qué pasa con el error si participa el 95 % de la población. ¿Es seguro que sea chico?
:::pista
Calcula $\sqrt{(1-f)/f}$.
:::
:::solución
Con $f=0.95$ el factor es 0.23. Aun con $\rho=0.10$ y $\sigma=50$, el error es 1.1 puntos. Es chico, y no es cero: hasta un censo falla si quienes faltan son distintos. La mayor $\rho$ posible también se reduce cuando faltan pocos.
:::

## Cuándo no vale
- **No sirve para corregir,** porque $\rho$ no se conoce. Sirve para calcular cuánto error produciría cada valor posible.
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
:::anota
"Los participantes {1:se inscribieron por su cuenta}. Los resultados describen a quienes respondieron, y no se informa margen de error {2:porque no hubo selección aleatoria}."
1 arriba | dice cómo llegaron
2 abajo | la fórmula del margen supone un sorteo
:::

## Dónde leerlo
- @lohr(15.2) compara el error de una muestra elegida sin sorteo con el de una sorteada.
- Meng (2018), <a href="https://par.nsf.gov/servlets/purl/10207573" target="_blank" rel="noreferrer">sobre las muestras grandes y la elección de 2016</a>, en inglés.

## Explícalo sin mirar
1. Los tres factores del error, y cuál controla un sorteo.
1. Por qué aquí sí importa el tamaño de la población.
1. Por qué un margen de ±0.3 puede ser una mala señal.
1. Qué harías con cien mil respuestas que ya tienes.
