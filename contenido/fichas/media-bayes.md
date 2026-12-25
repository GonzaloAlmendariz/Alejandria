---
en: normal-normal model, precision weighting
simbolos: ["1/v", "μ₀"]
alias: [modelo normal normal, estimación bayesiana de un promedio, precisión, media posterior, actualización de una media, normal-normal, precision]
preguntas: ["¿Cómo combino lo que ya sabía de un promedio con mi encuesta?", "¿Qué probabilidad hay de que el efecto pase de 10 soles?"]
respuesta: "El promedio final mezcla lo que sabías con lo que mediste. Cada parte pesa según su precisión, que es uno entre su varianza."
formula: |
  $$\mu_1=\frac{\n{1}{\mu_0/v_0}+\n{2}{\bar y/v}}{\n{3}{1/v_0+1/v}}$$
  1 arriba | lo que sabías, por su precisión
  2 arriba | lo que mediste, por la suya
  3 abajo | las precisiones se suman
  lee | el promedio final es cada promedio por su precisión, sumados, entre la suma de precisiones.
figura: media-bayes
calculadora: media-bayes
apuesta:
  p: "Sabías que el gasto era de 120 soles, con un error de 10. Tu encuesta da 150, con un error de 20. ¿Dónde queda el resultado?"
  o: ["Más cerca de 120", "Justo en el medio, 135", "Más cerca de 150, porque es más nuevo"]
  x: "Lo anterior tiene la mitad de error, así que pesa cuatro veces más."
confunde:
  - [combinar, "**\"Es una fórmula nueva.\"** Es falso: es la misma de combinar dos estimaciones independientes. Lo que cambia es la lectura. Aquí el resultado es una distribución para el valor real, y se le pueden pedir probabilidades."]
---
## Notación
En las cuatro casas viven 1, 3, 4 y 8 personas. Antes de ir, creías que el promedio de la zona era 7.
- $\mu$ | **El promedio real,** que se quiere conocer. |
- $\mu_0,\;v_0$ | **La previa:** tu mejor apuesta y su varianza. | $7$ y $2$
- $\bar y$ | **El promedio de la muestra.** | $4$
- $v$ | **La varianza de ese promedio:** su error estándar al cuadrado. Aquí se da como conocida. | $2$
- $1/v$ | **La precisión.** Mientras menos varianza, más precisión. | $0.5$
- $\mu_1,\;v_1$ | **El resultado:** promedio y varianza después de los datos. | $5.5$ y $1$
- $w$ | **El peso de la previa,** entre 0 y 1. | $0.5$

### Símbolos de fichas anteriores
- $f(\mu)$ | **La densidad:** cuánta probabilidad hay cerca de cada valor. |
- $\propto$ | **"En proporción a".** Lo que falta es una constante. |
- $\Phi$ | **La parte de una curva normal** que queda a la izquierda. |

## Definición y supuestos
:::anota
$$\n{1}{\mu\sim N(\mu_0,\,v_0)}\qquad\n{2}{\bar y\mid\mu\sim N(\mu,\,v)}$$
1 abajo | lo que sabías
2 abajo | lo que mide la encuesta, si el real fuera $\mu$
:::

Se supone que:
1. Lo que sabías se describe bien con una curva normal.
1. El promedio de la muestra también, lo que ocurre con muestras medianas o grandes.
1. $v$ se conoce. En la práctica se usa el error estándar estimado.
1. **La información previa y la encuesta son independientes.** Si la previa salió de estos mismos datos, se cuentan dos veces.

## Teorema
### a. El resultado
:::anota
$$\mu\mid\bar y\sim N(\mu_1,v_1),\qquad\n{1}{\frac1{v_1}=\frac1{v_0}+\frac1v}$$
1 abajo | la precisión siempre sube
:::
### b. Una mezcla de dos promedios
:::anota
$$\mu_1=w\,\mu_0+(1-w)\,\bar y,\qquad w=\n{1}{\frac{v}{v_0+v}}$$
1 abajo | mucho error en la encuesta: pesa más la previa
:::
### c. El orden no importa
Actualizar con una encuesta y después con otra da lo mismo que hacerlo al revés, o con las dos juntas.

## Demostración
**El plan.** Se multiplican las dos curvas. El exponente de cada una es un cuadrado en $\mu$, y la suma de dos cuadrados se puede escribir como un solo cuadrado más algo que no depende de $\mu$. Ese cuadrado es el de otra normal, y de él se leen su centro y su varianza. Lo demás es reordenar.

### 1. Un solo cuadrado
Al multiplicar las curvas se suman sus exponentes. Sin el $-\tfrac12$:
:::anota
$$\frac{(\mu-\mu_0)^2}{v_0}+\frac{(\mu-\bar y)^2}{v}=\mu^2\n{1}{\Big(\frac1{v_0}+\frac1v\Big)}-2\mu\n{2}{\Big(\frac{\mu_0}{v_0}+\frac{\bar y}{v}\Big)}+\dots$$
1 arriba | esto es $1/v_1$
2 abajo | esto es $\mu_1/v_1$
:::

Los puntos no tienen $\mu$. Un cuadrado $(\mu-\mu_1)^2/v_1$ se abre como $\mu^2/v_1-2\mu\,\mu_1/v_1+\dots$ Los dos coinciden si $1/v_1$ y $\mu_1/v_1$ son lo que dicen las notas. La curva es una normal con ese centro y esa varianza. **Queda probado (a).**
:::usa normal
La densidad normal es $e$ elevado a menos medio por la distancia al centro, al cuadrado, entre la varianza.
:::
:::casas
$\tfrac12+\tfrac12=1$, así que $v_1=1$. El centro: $\tfrac72+\tfrac42=5.5$.
:::
### 2. Los pesos
Se divide todo entre la suma de precisiones. El peso de $\mu_0$ es
:::anota
$$\frac{1/v_0}{1/v_0+1/v}=\n{1}{\frac{v}{v_0+v}}$$
1 abajo | multiplicando arriba y abajo por $v_0v$
:::

y el de $\bar y$, lo que falta para 1. **Queda probado (b).**
:::casas
$w=2/(2+2)=0.5$: justo a la mitad entre 7 y 4.
:::
### 3. Dos encuestas
Con otra encuesta de promedio $\bar y_2$ y varianza $u$, el resultado anterior hace de previa. La precisión queda en $1/v_0+1/v+1/u$, y el centro, en la suma de los tres promedios por su precisión entre ese total. En una suma el orden no cambia nada. **Queda probado (c).**
:::usa sumatorias
Los términos de una suma se pueden cambiar de lugar.
:::
:::casas
Si otras casas dan 6 con varianza 1: $(5.5+6)/2=5.75$. Todo junto: $(3.5+2+6)/2=5.75$.
:::

## Un ejemplo resuelto
Un estudio anterior dice que las familias gastan 120 soles al mes en transporte, con un error de 10. Tu encuesta, más chica, da 150 con un error de 20.
:::anota
$$\n{1}{\frac1{100}}+\n{2}{\frac1{400}}=0.0125,\qquad\mu_1=\frac{120\cdot0.0100+150\cdot0.0025}{0.0125}=\n{3}{126}$$
1 arriba | precisión del estudio anterior
2 abajo | la de tu encuesta: cuatro veces menos
3 abajo | soles
:::

Su error es $\sqrt{1/0.0125}=8.9$, menor que el de cualquiera de los dos. El intervalo creíble de 95 % va de 108 a 144.

**La probabilidad de que el gasto pase de 110 soles** es la parte de la curva a la derecha: $(110-126)/8.9=-1.79$, y queda 0.96.

**Los dos datos están lejos:** 30 soles de diferencia, con un error de 22 para la resta. Puede ser azar. Si la diferencia fuera de 100, mezclarlos daría un promedio en el que nadie cree. Antes habría que saber por qué difieren.

## Problemas
### Promedio combinado
Creías que el efecto era de 4 puntos, con varianza 1. El estudio da 10, con varianza 2. ¿Cuál es el resultado?
:::respuesta 6
Correcto.
:::
:::si 7
Promediaste los dos por igual. La previa tiene la mitad de varianza.
:::
:::si 8
Cambiaste los pesos. Pesa más el que tiene menos varianza.
:::
:::pista
Las precisiones son 1 y 0.5.
:::
:::solución
$(4\cdot1+10\cdot0.5)/1.5=6$.
:::
### Error del resultado
La previa tiene un error estándar de 3 y la encuesta, de 4. ¿Cuál es el error después?
:::respuesta 2.4
Correcto.
:::
:::si 5
Sumaste las varianzas. Lo que se suma son las precisiones.
:::
:::si 3.5
Promediaste los errores. Al juntar información el error baja de los dos.
:::
:::pista
$1/9+1/16$.
:::
:::solución
$1/9+1/16=25/144$. La varianza es $144/25=5.76$ y su raíz, 2.4.
:::
### Probabilidad de un efecto útil
Después de los datos, el efecto tiene promedio 5 y error 2. ¿Cuál es la probabilidad de que sea mayor que 3?
:::respuesta 0.84 0.005
Correcto.
:::
:::si 0.16
Esa es la de que sea menor que 3.
:::
:::pista
3 está una desviación por debajo del centro.
:::
:::solución
$1-\Phi(-1)=0.84$. Es la frase que un cliente suele querer oír, y depende de la previa que se usó.
:::
### Previa sacada de los mismos datos
Un analista calcula el promedio de su encuesta, lo pone como previa con el mismo error y actualiza con esa misma encuesta. ¿Qué obtiene?
:::opciones
- El mismo promedio, con un error falso, 30 % menor :: Correcto. Contó cada entrevista dos veces.
- Un resultado más preciso y válido :: La precisión no viene de ninguna entrevista nueva.
- Un promedio distinto :: El centro no se mueve, porque las dos partes son iguales.
:::
:::pista
¿Cuánta información nueva entró?
:::
:::solución
La varianza baja a la mitad y el error se multiplica por $1/\sqrt2=0.71$. El supuesto que falla es la independencia.
:::
### Previa cada vez más vaga
Demuestra que si $v_0$ crece sin límite, el resultado es el de la encuesta sola.
:::pista
Mira qué pasa con $1/v_0$.
:::
:::solución
$1/v_0\to0$, así que $1/v_1\to1/v$ y $w=v/(v_0+v)\to0$. Quedan $\mu_1=\bar y$ y $v_1=v$. El intervalo creíble tiene los mismos números que el de confianza. La frase que se puede decir con cada uno sigue siendo distinta.
:::

## Cuándo no vale
- **Si la previa y los datos se contradicen,** el promedio cae en un lugar que ninguno de los dos apoya. Primero se investiga la diferencia.
- **Con ingresos y gastos,** que tienen cola a la derecha, conviene el logaritmo.
- **Con pocos casos,** la varianza también es incierta y se usa una t.
- **Un estudio de otro país o de hace diez años** no vale su error publicado. Se le agrega varianza por ser distinto: [[escala]].

## En R
```r
m0 <- 120; e0 <- 10; y <- 150; e <- 20
p <- c(1 / e0^2, 1 / e^2)
m1 <- sum(c(m0, y) * p) / sum(p); e1 <- 1 / sqrt(sum(p)); c(m1, e1)      # 126 y 8.9
qnorm(c(.025, .975), m1, e1)                                             # 108.5 143.5
1 - pnorm(110, m1, e1)                                                   # 0.96
```

## Para el informe
"Se combinó el estudio de 2022 (120 soles, error de 10) con esta encuesta (150 soles, error de 20). El gasto se estima en 126 soles, con un intervalo creíble de 95 % de 108 a 144. Con esta encuesta sola sería de 150, de 111 a 189."

## Dónde leerlo
<a href="https://www.bayesrulesbook.com/chapter-5" target="_blank" rel="noreferrer">Bayes Rules!, capítulo 5</a>, de Johnson, Ott y Dogucu, en inglés: el modelo normal con normal, los pesos de cada parte y los límites de estas familias.

## Explícalo sin mirar
1. Qué es la precisión y qué se hace con ella.
1. Hacia dónde se mueve el resultado y cuánto.
1. Por qué el orden no importa.
1. Cuándo no se deben mezclar dos fuentes.
:::modelo Hacia dónde se mueve el resultado y cuánto.
El resultado queda entre lo que creía y lo que medí, más cerca del que tiene menos error. Cada uno pesa según su precisión, que es uno entre la varianza: con la mitad de error, pesa cuatro veces más. Y el error final es menor que el de los dos, porque las precisiones se suman.
- Queda entre los dos valores.
- Pesa más el que tiene menos varianza.
- La precisión final es la suma.
falta | Decir que lo más nuevo pesa más por ser nuevo.
:::
