---
en: bias-variance decomposition, mean squared error
simbolos: [ECM, MSE, RMSE]
alias: [error cuadrático medio, accuracy, exactitud, sesgo y varianza, exactitud y precisión, MSE, RMSE, bias variance tradeoff, estimador sesgado, encoger, shrinkage]
preguntas: ["¿Es mejor un estimador insesgado o uno preciso?", "¿Por qué más entrevistas no arreglan una pregunta mala?"]
respuesta: "Un estimador se equivoca por sesgo y por varianza. El error total suma los dos, y solo la varianza baja con más entrevistas."
formula: |
  $$\n{1}{\text{ECM}(\hat\theta)}=\n{2}{V(\hat\theta)}+\n{3}{\operatorname{sesgo}(\hat\theta)}^2$$
  1 arriba | qué tan lejos cae del valor real, al cuadrado
  2 abajo | cuánto varía de una muestra a otra
  3 arriba | cuánto se aparta, en promedio
  lee | el error total es la varianza más el sesgo al cuadrado.
figura: triangulo-ecm
calculadora: sesgo-varianza
apuesta:
  p: "Una pregunta mal redactada infla el resultado en 5 puntos. Pasas de 600 a 2400 entrevistas. ¿Cuánto mejora tu error total?"
  o: [Unas 3 décimas de punto, Se reduce a la mitad, Se reduce a la cuarta parte]
  x: "El error estándar sí baja a la mitad, de 2.04 a 1.02. Pero casi todo es sesgo: el total pasa de 5.40 a 5.10."
confunde:
  - [error-estandar, "**\"Con más entrevistas, el error desaparece.\"** Es falso si hay sesgo. Más entrevistas reducen el error estándar, que solo mide la varianza. El sesgo queda igual."]
---
## Notación
En las cuatro casas quieres el promedio real, que es 5. Pero sorteas dos casas y te quedas con la que gasta más.
:::anota
$$\n{1}{E}(\n{2}{\hat\theta})-\n{3}{\theta}$$
1 arriba | promedia todas las muestras posibles
2 abajo | lo que calculas con una muestra; por eso lleva sombrero
3 arriba | la verdad, sin sombrero
:::

Esa resta es el sesgo.

- $\theta$ | **El valor real.** | $5$
- $\hat\theta$ | **Tu estimador.** Cambia de muestra en muestra. | $4,6,8,6,8,8$
- $E(\hat\theta)$ | **Su promedio** en todas las muestras. | $6.67$
- $\operatorname{sesgo}(\hat\theta)=E(\hat\theta)-\theta$ | **El sesgo.** Cuánto se aparta ese promedio del valor real. | $1.67$
- $V(\hat\theta)$ | **La varianza,** alrededor de su propio promedio. | $2.22$
- $\text{ECM}(\hat\theta)=E[(\hat\theta-\theta)^2]$ | **Error cuadrático medio:** la distancia al valor real, al cuadrado, en promedio. | $5$
- $b$ | **El sesgo, medido en errores estándar.** |
- $k$ | **Un factor que reduce el estimador.** Entre 0 y 1. Solo aparece en (c). |

## Definición y supuestos
Las dos medidas promedian una distancia al cuadrado. Cambia desde dónde se mide:
:::anota
$$\begin{aligned}V(\hat\theta)&=E\bigl[(\hat\theta-\n{1}{E(\hat\theta)})^2\bigr]\\[16pt]\text{ECM}(\hat\theta)&=E\bigl[(\hat\theta-\n{2}{\theta})^2\bigr]\end{aligned}$$
1 derecha | desde su propio centro
2 derecha | desde el valor real
:::

Son iguales solo si no hay sesgo.

La parte (a) no supone nada, salvo que la varianza exista. La (b) supone que el estimador sigue la curva normal, algo razonable en muestras grandes.

## Teorema
### a. Varianza más sesgo al cuadrado
:::anota
$$\text{ECM}(\hat\theta)=\n{1}{V(\hat\theta)}+\,\n{2}{\operatorname{sesgo}(\hat\theta)^2}$$
1 arriba | baja con más entrevistas
2 abajo | se queda igual, por más entrevistas que hagas
:::

### b. Cobertura del intervalo con sesgo
Con un sesgo de $b$ errores estándar, el intervalo contiene el valor real con probabilidad

:::anota
$$\n{1}{\Phi}(\n{2}{1.96-b})-\Phi(\n{3}{-1.96-b})$$
1 arriba | qué parte de la campana queda a la izquierda
2 abajo | el borde derecho, corrido por el sesgo
3 arriba | el borde izquierdo, corrido lo mismo
:::

### c. Ventaja de un sesgo pequeño
Si $\hat\theta$ es insesgado, con $\theta\ne0$ y $V>0$, existe un $k<1$ tal que $k\hat\theta$ tiene menor ECM.

## Demostración
**El plan.** El estimador cambia con cada muestra y el valor real está quieto. Entre los dos se pone el promedio del estimador, $E(\hat\theta)$, y el error se separa en azar y sesgo. Esa separación da (a) y la posición del intervalo en (b). Para (c) se reduce el estimador y se busca dónde el error es menor.

### 1. Separar en dos partes
Suma y resta $E(\hat\theta)$. No cambia nada, y separa dos cosas:
:::anota
$$\hat\theta-\theta=\n{1}{\bigl[\hat\theta-E(\hat\theta)\bigr]}+\n{2}{\bigl[E(\hat\theta)-\theta\bigr]}$$
1 arriba | lo que varía: cambia con la muestra
2 abajo | el sesgo: siempre el mismo número
:::
:::cuenta Las casas A y B
El máximo de 2 y 4 es 4, y el promedio real es 5. El error es $4-5=-1$, y en dos partes: $(4-6.67)+(6.67-5)=-2.67+1.67$.
:::
### 2. Elevar al cuadrado y promediar
:::anota
$$\text{ECM}=\n{1}{E\bigl[(\hat\theta-E\hat\theta)^2\bigr]}+\operatorname{sesgo}^2+2\operatorname{sesgo}\cdot\n{2}{E(\hat\theta-E\hat\theta)}$$
1 arriba | esto es la varianza
2 abajo | cero: los desvíos a su propio promedio se cancelan
:::

**Queda probado (a).**
:::usa esperanza a
Una constante sale de la esperanza.
:::
:::cuenta En las cuatro casas
Distancias a 5, al cuadrado: 1, 1, 9, 1, 9 y 9. Su promedio es 5, igual que $2.22+1.67^2$.
:::
### 3. Posición del intervalo
El intervalo contiene a $\theta$ si $|\hat\theta-\theta|\le1.96\,\operatorname{SE}$. Divide entre el error estándar:
:::anota
$$\n{1}{\frac{\hat\theta-\theta}{\operatorname{SE}}}=\n{2}{\frac{\hat\theta-E(\hat\theta)}{\operatorname{SE}}}+\n{3}{b}$$
1 arriba | tiene que caer entre −1.96 y 1.96
2 abajo | una campana centrada en cero, de desviación 1
3 arriba | el sesgo la corre entera
:::

La parte de la campana corrida que queda entre −1.96 y 1.96 es la de (b). **Queda probado (b).**
:::usa intervalo
Con $b=0$ da 95 %.
:::
:::cuenta 600 entrevistas
$b=5/2.04=2.45$. Hay que mirar entre $-1.96-2.45=-4.41$ y $1.96-2.45=-0.49$. Ahí cae el 31 % de la campana.
:::
### 4. Reducir el estimador hacia cero
El ECM de $k\hat\theta$ es
:::anota
$$\n{1}{k^2V}+\n{2}{(1-k)^2\theta^2}$$
1 arriba | varía menos, porque $k$ es menor que 1
2 abajo | el sesgo que agregas al encoger
:::

Es una parábola en $k$. Junta los términos y completa el cuadrado:

:::anota
$$(V+\theta^2)\n{1}{\Bigl(k-\frac{\theta^2}{V+\theta^2}\Bigr)^2}+\n{2}{\frac{V\theta^2}{V+\theta^2}}$$
1 abajo | lo único que puedes mover: hazlo cero
2 arriba | lo que queda, elijas el $k$ que elijas
:::

El menor valor está en $k=\tfrac{\theta^2}{V+\theta^2}$, que es menor que 1. **Queda probado (c).**
:::cuenta El promedio de dos casas
$\theta=5$ y $V=1.67$. El mejor factor es $k=25/26.67=0.94$, y el ECM baja de 1.67 a 1.56.
:::
:::nota Límite de este resultado
Ese $k$ depende de $\theta$, que no conoces. La idea sí se usa: las [[areas|áreas pequeñas]] y los [[multinivel|modelos multinivel]] encogen las estimaciones y reducen el error.
:::

## Un ejemplo resuelto
Un porcentaje real de 50 y una pregunta que infla 5 puntos.

| Entrevistas | Error estándar | Raíz del ECM | El intervalo contiene el valor real |
|---|---|---|---|
| 600 | 2.04 | 5.40 | 31 % |
| 1200 | 1.44 | 5.20 | 7 % |
| 2400 | 1.02 | 5.10 | 0.2 % |

El error total se lee en puntos con la raíz del ECM. Con 600 entrevistas:
:::anota
$$\sqrt{\n{1}{2.04^2}+\n{2}{5^2}}=\n{3}{5.40}$$
1 arriba | el azar: 4.2
2 abajo | la pregunta: 25, y no baja con más gente
3 arriba | casi todo es sesgo
:::

**Más entrevistas dan un intervalo que falla casi siempre:** es más angosto y sigue en el lugar equivocado.

## Problemas
### Comparación de dos encuestas
La A tiene sesgo de 1 punto y error estándar de 3. La B, sesgo de 2 y error de 2. ¿Cuál es la raíz del ECM de la mejor de las dos?
:::respuesta 2.83 0.02
Correcto: es la B, aunque su sesgo sea mayor.
:::
:::si 3.16
Esa es la A.
:::
:::si 4
Sumaste sin elevar al cuadrado.
:::
:::pista
Calcula el ECM de cada una: el sesgo al cuadrado más la varianza.
:::
:::pista
$\sqrt{1+9}$ y $\sqrt{4+4}$.
:::
:::solución
:::anota
$$\text{A: }\sqrt{1^2+3^2}=3.16\qquad\text{B: }\sqrt{\n{1}{2^2}+\n{2}{2^2}}=2.83$$
1 arriba | tiene el doble de sesgo que A
2 abajo | pero varía menos
:::
:::
### Parte del error debida al sesgo
Un estimador tiene error estándar de 2 y sesgo de 4. ¿Qué porcentaje del ECM viene del sesgo?
:::respuesta 80 %
Correcto: 16 de 20.
:::
:::si 66.7 raiz-del-tamano
Falta elevar al cuadrado antes de comparar. Son 16 contra 4.
:::
:::pista
Los porcentajes se calculan sobre cantidades al cuadrado.
:::
:::pista
$\dfrac{16}{16+4}$.
:::
:::solución
El sesgo al cuadrado es 16 y la varianza, 4. El ECM es $16+4=20$, y $16/20=0.80$, el 80 %.
:::
### Error mínimo con sesgo fijo
Un sesgo de 3 puntos no se puede corregir. Hoy el error estándar es 4. ¿Hasta cuánto puede bajar, como mínimo, la raíz del ECM si aumentas la muestra sin límite?
:::respuesta 3
Correcto. Es el mínimo posible con ese sesgo.
:::
:::si 0
Solo la varianza se va a cero.
:::
:::pista
¿Qué queda en (a) si $V=0$?
:::
:::solución
$\sqrt{0+9}=3$. Hoy es 5.
:::
### Diez resultados casi iguales
Repites una encuesta diez veces con el mismo cuestionario. Los diez resultados son casi idénticos. ¿Qué puedes decir?
:::opciones
- Que la varianza es chica :: Correcto. No dice nada sobre el sesgo. Una regla mal graduada también da siempre lo mismo.
- Que el sesgo es chico :: Para verlo hace falta un dato externo, como un registro.
- Que el error total es chico :: Falta la mitad de la cuenta.
:::
:::pista
¿Con qué se compara la varianza, y con qué el sesgo?
:::
:::solución
La primera.
:::
### El divisor de la varianza
Muestra que el estimador que divide entre $n$ en vez de $n-1$ es sesgado, y di hacia dónde. ¿Podría tener menor ECM?
:::pista
$E(s^2)=S^2$, y el otro es $\tfrac{n-1}ns^2$.
:::
:::solución
Su esperanza es $\tfrac{n-1}nS^2$, menor que $S^2$: se queda corto. Es un caso de (c), con $k=\tfrac{n-1}n$. Con datos normales, su ECM sí es menor. Aun así se usa $n-1$, porque la varianza se usa para calcular errores estándar y ahí conviene no quedarse corto.
:::

## Cuándo no vale
- **El ECM trata igual pasarse y quedarse corto.** Si uno de los dos cuesta más, por ejemplo al calcular vacunas, hace falta otra medida.
- **El sesgo casi nunca se conoce.** Se acota con datos externos, con un experimento de redacción o con [[segunda-visita|una segunda visita]].

## En R
```r
ecm <- function(se, sesgo) sqrt(se^2 + sesgo^2)
se  <- 100 * sqrt(.25 / c(600, 1200, 2400))
round(ecm(se, 5), 2)                       # 5.40 5.20 5.10
b <- 5 / se
round(pnorm(1.96 - b) - pnorm(-1.96 - b), 3)   # 0.312 0.066 0.002
```

## Para el informe
:::anota
"El margen de error {1:solo mide el azar de la selección}. No incluye {2:posibles sesgos de medición o de falta de respuesta}."
1 arriba | la parte del azar
2 abajo | la parte del sesgo
:::

## Dónde leerlo
@lohr(2.2) lo presenta con muestras y @lohr(15.2) lo usa para comparar muestras elegidas sin sorteo.

## Explícalo sin mirar
1. La diferencia entre varianza y error cuadrático medio.
1. Por qué un intervalo angosto puede fallar más que uno ancho.
1. Cuándo aceptarías un poco de sesgo.
1. Qué tendrías que conocer para medir el sesgo.
