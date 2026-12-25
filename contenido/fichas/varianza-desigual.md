---
en: weighted least squares, heteroscedasticity
simbolos: ["w_i", "\\bar x_w", "\\bar y_w", "\\hat\\beta_w"]
alias: [mínimos cuadrados ponderados, weighted least squares, WLS, heterocedasticidad, heteroscedasticity, heteroscedasticidad, varianza no constante, puntos con distinta precisión, regresión con promedios de distrito, forma de abanico]
preguntas: ["Mis datos son promedios de distritos con muestras muy distintas. ¿Pesan igual?", "¿Qué hago si los residuos se abren como un abanico?"]
respuesta: "Si unos puntos son más precisos que otros, deben pesar más en la recta. Sin pesos, la recta acierta en promedio, pero su error estándar está mal."
formula: |
  $$w_i=\frac{\n{1}{1}}{\n{2}{V(y_i)}}\qquad\n{3}{\hat\beta_w}=0.4$$
  1 arriba | más peso a lo más preciso
  2 abajo | varianza de cada punto
  3 arriba | pendiente con esos pesos
  lee | el peso es uno entre la varianza; la pendiente con pesos es cero punto cuatro.
figura: varianza-desigual
calculadora: varianza-desigual
apuesta:
  p: "Un distrito tiene 300 entrevistas y otro 100. Se hace una regresión con el promedio de cada uno. ¿Cuánto debería pesar el primero?"
  o: ["El triple", "Lo mismo", "Nueve veces más"]
  x: "La varianza de un promedio baja en proporción a las entrevistas, y el peso es la varianza al revés."
confunde:
  - [pesos-regresion, "Esos pesos dicen a cuánta gente representa cada entrevista. Estos dicen cuán preciso es cada dato."]
  - [robusto, "**\"Si uso errores robustos, los pesos ya no sirven.\"** El error robusto corrige el margen de la misma recta. Los pesos cambian la recta por una más precisa."]
---
## Notación
Tres distritos. De cada uno se tiene un promedio, y no las entrevistas. Son datos inventados.

| Distrito | Horas de taller $x$ | Puntaje promedio $y$ | Entrevistas |
|:--|--:|--:|--:|
| A | 0 | 10 | 300 |
| B | 3 | 16 | 200 |
| C | 6 | 10 | 100 |

- $x_i,\;y_i$ | **Las horas y el puntaje del distrito $i$.** | $3$ y $16$ en B
- $n_i$ | **Las entrevistas del distrito $i$.** | $200$ en B
- $w_i$ | **El peso del punto $i$.** Aquí, cientos de entrevistas. | $3,\,2,\,1$
- $\bar x_w,\;\bar y_w$ | **Los promedios con pesos.** | $2$ y $12$
- $\hat\beta_w$ | **La pendiente con pesos.** | $0.4$
- $c_i$ | **Por cuánto se multiplica cada $y_i$** para sumar la pendiente. |
- $\sigma^2$ | **La varianza de un punto con peso 1.** |

### Símbolos de fichas anteriores
- $\beta$ | **La pendiente verdadera,** que no se conoce. |
- $\hat\beta$ | **La pendiente sin pesos.** | $0$
- $\bar x,\;\bar y$ | **Los promedios simples.** | $3$ y $12$
- $V(\,)$ | **La varianza.** |

## Definición y supuestos
La recta común hace mínima la suma de residuos al cuadrado, y todos cuentan igual. La recta **con pesos** hace mínima
:::anota
$$\sum\n{1}{w_i}\,(y_i-a-bx_i)^2$$
1 arriba | un error en un punto preciso cuesta más
:::
Se supone que:
1. El promedio de $y$ sigue una recta en $x$.
1. Los puntos son independientes, con varianza $V(y_i)=\sigma^2/w_i$.
1. Los pesos se conocen, al menos en proporción. Duplicarlos todos no cambia la recta.

## Teorema
### a. La pendiente con pesos
$$\hat\beta_w=\frac{\sum w_i(x_i-\bar x_w)\,y_i}{\sum w_i(x_i-\bar x_w)^2}$$
### b. Las dos rectas aciertan en promedio
$E(\hat\beta_w)=\beta$ y $E(\hat\beta)=\beta$.
### c. La de pesos varía menos
:::anota
$$V(\hat\beta_w)=\frac{\sigma^2}{\n{1}{\sum w_i(x_i-\bar x_w)^2}}$$
1 abajo | ninguna otra suma de los $y$ que acierte en promedio varía menos
:::

## Demostración
**El plan.** Multiplicar cada punto por la raíz de su peso deja a todos con la misma varianza. Después se compara con cualquier otra pendiente que acierte.

### 1. Emparejar las varianzas
Si se multiplica $y_i$ por $\sqrt{w_i}$, su varianza queda en $w_i\cdot\sigma^2/w_i=\sigma^2$, igual para todos. La suma con pesos es la suma común de esos puntos nuevos. Al igualar a cero las dos derivadas, la primera pide que la recta pase por $(\bar x_w,\bar y_w)$ y la segunda da la pendiente. **Queda probado (a).**
:::usa recta
La recta común se obtiene igual, con todos los pesos en 1.
:::
:::cuenta Los tres distritos
$\bar x_w=(3\cdot0+2\cdot3+1\cdot6)/6=2$. Arriba: $3(-2)10+2(1)16+1(4)10=12$. Abajo: $3\cdot4+2\cdot1+1\cdot16=30$. La pendiente es $12/30=0.4$.
:::
### 2. Aciertan en promedio
Las dos pendientes son sumas $\sum c_iy_i$ con $\sum c_i=0$ y $\sum c_ix_i=1$. Como $E(y_i)=\alpha+\beta x_i$, el promedio es $\alpha\cdot0+\beta\cdot1$. **Queda probado (b).**
:::cuenta Los números $c_i$
Con pesos: $-6/30,\;2/30,\;4/30$. Suman 0, y con las $x$ dan $6/30+24/30=1$. Sin pesos: $-3/18,\;0,\;3/18$, que también cumplen.
:::
### 3. La que menos varía
Cualquier otra pendiente que acierte tiene $c_i+d_i$, con $\sum d_i=0$ y $\sum d_ix_i=0$. Su varianza es
$$\sigma^2\sum\frac{(c_i+d_i)^2}{w_i}=\sigma^2\sum\frac{c_i^2}{w_i}+\sigma^2\sum\frac{d_i^2}{w_i}$$
El término cruzado es cero, porque $c_i/w_i$ es un número fijo por $(x_i-\bar x_w)$. Lo que se agrega nunca es negativo. **Queda probado (c).**
:::cuenta Cuánto se gana
Con pesos: $\sigma^2/30=0.033\,\sigma^2$. Sin pesos: $\sigma^2\,(9/3+9/1)/18^2=0.037\,\sigma^2$. La recta común varía 11 % más.
:::

## Un ejemplo resuelto
Con los tres distritos, la recta sin pesos es plana: A y C tienen 10, y B no la inclina. Con pesos, sube 0.4 puntos por hora.

:::anota
$$\frac{\n{1}{3(-2)10+2(1)16+1(4)10}}{\n{2}{3(-2)^2+2(1)^2+1(4)^2}}=\frac{12}{30}=0.4$$
1 arriba | cada distrito cuenta según sus entrevistas
2 abajo | cuánto se separan las horas, con los mismos pesos
:::

**¿Por qué cambia?** El distrito C, que bajaba la recta, tiene solo 100 entrevistas. Con pesos se le hace menos caso.

Con tres puntos no se concluye nada. El ejemplo solo muestra la cuenta. **Si con y sin pesos sale algo muy distinto,** conviene revisar si la relación es una recta: cada cuenta mira una parte distinta de los datos.

**De dónde salen los pesos:**

| Cada dato es | Su varianza | Peso |
|:--|:--|:--|
| El promedio de $n_i$ personas | $\sigma^2/n_i$ | $n_i$ |
| El total de $n_i$ personas | $n_i\sigma^2$ | $1/n_i$ |
| Una estimación con error $e_i$ | $e_i^2$ | $1/e_i^2$ |
| Un residuo que crece con $x$ | se estima | uno entre el cuadrado del tamaño previsto del residuo |

## Problemas
### Promedio con pesos
Un distrito con 400 entrevistas promedia 20 puntos. Otro con 100 promedia 30. ¿Cuál es el promedio con pesos?
:::respuesta 22 0.05
Correcto.
:::
:::si 25
Ese es el promedio simple, como si tuvieran la misma precisión.
:::
:::si 28
Los pesos están cambiados. El de 400 entrevistas es más preciso y pesa más.
:::
:::pista
$(400\cdot20+100\cdot30)/500$.
:::
:::solución
$(8000+3000)/500=22$.
:::
### Peso por error estándar
Una estimación tiene error estándar de 2 y otra de 4. ¿Cuántas veces más pesa la más precisa?
:::respuesta 4 0.02 veces
Correcto.
:::
:::si 2
El peso usa la varianza, que es el error al cuadrado.
:::
:::si 0.25
Está al revés: la de error 2 es la precisa y pesa más.
:::
:::pista
$1/2^2$ entre $1/4^2$.
:::
:::solución
$(1/4)/(1/16)=4$.
:::
### Residuos en abanico
En una regresión del gasto según el ingreso, los residuos se abren conforme sube el ingreso. La relación sí es una recta. ¿Qué está mal en la salida común?
:::opciones
- Los errores estándar :: Correcto. La fórmula común supone que todos los puntos varían igual.
- La pendiente, que sale torcida :: Acierta en promedio, aunque varía más de lo necesario.
- Nada, si la muestra es grande :: Una muestra grande no arregla la fórmula del error. Se usa el error robusto.
:::
:::pista
¿En qué parte del teorema entró la varianza de cada punto?
:::
:::solución
Lo rápido es pedir errores robustos: [[robusto]]. Los pesos sirven si además se sabe cómo cambia la varianza y se quiere más precisión.
:::
### Pesos iguales
Demuestra que con todos los pesos iguales a un número $k$, la pendiente con pesos es la común.
:::pista
Saca $k$ fuera de cada suma.
:::
:::solución
$\bar x_w=k\sum x_i/(kn)=\bar x$. En la pendiente, $k$ sale de arriba y de abajo y se cancela. Queda $\sum(x_i-\bar x)y_i/\sum(x_i-\bar x)^2$, que es la recta común. Por eso basta conocer los pesos en proporción.
:::

## Cuándo no vale
- **Con pesos de encuesta** la cuenta es la misma y el error estándar no. Se usa `svyglm`, no `lm` con pesos: [[pesos-regresion]].
- **Si los distritos difieren de verdad entre sí,** pesar por entrevistas exagera a los grandes. Cada punto tiene dos fuentes de variación, y se usa [[multinivel]] o [[metaanalisis]].
- **Con pesos estimados de pocos datos** la ganancia puede desaparecer.
- **Si la relación no es una recta,** las dos cuentas describen cosas distintas.

## En R
```r
x <- c(0, 3, 6); y <- c(10, 16, 10); n <- c(300, 200, 100)
round(coef(lm(y ~ x))[2], 2)                  # 0
round(coef(lm(y ~ x, weights = n))[2], 2)     # 0.4
w <- n / 100
1 / sum(w * (x - weighted.mean(x, w))^2)      # 0.0333
sum((x - 3)^2 / w) / sum((x - 3)^2)^2         # 0.0370
```

## Para el informe
"La regresión usa promedios de distrito, con peso proporcional al número de entrevistas de cada uno."

## Dónde leerlo
La Universidad Estatal de Pensilvania explica <a href="https://online.stat.psu.edu/stat462/node/186" target="_blank" rel="noreferrer">qué peso usar en cada caso y cómo estimarlo</a> a partir de los residuos. En inglés.

## Explícalo sin mirar
1. Por qué un promedio de 300 personas pesa el triple que uno de 100.
1. Qué está mal y qué está bien en la recta sin pesos.
1. En qué se distinguen estos pesos de los de una encuesta.
:::modelo Qué está mal y qué está bien en la recta sin pesos.
La pendiente acierta en promedio: no está inclinada hacia ningún lado. Lo que falla es el error estándar que imprime el programa, porque supone que todos los puntos tienen la misma precisión. Además, desperdicia información al tratar igual a un punto preciso y a uno impreciso.
- La pendiente no tiene sesgo.
- El error estándar común está mal.
- Se pierde precisión.
falta | Decir que la pendiente está sesgada por no usar pesos.
:::
