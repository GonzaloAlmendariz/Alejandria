---
en: meta-analysis, inverse-variance weighting
simbolos: ["w_i", "hat(θ)", Q, "v_i"]
alias: [metaanálisis, meta-análisis, meta analysis, promedio ponderado por la varianza inversa, inverse variance, efecto fijo, efecto común, síntesis de evidencia, revisión sistemática]
preguntas: ["Hay cinco estudios del mismo programa, ¿cuál es el efecto?", "¿Puedo promediar resultados de varios estudios?"]
respuesta: "Es el promedio de los efectos de varios estudios. Cada uno pesa según su precisión: cuanto menor es su error estándar, más pesa."
formula: |
  $$\hat\theta=\frac{\sum\n{1}{w_i}\,\n{2}{y_i}}{\sum w_i},\qquad \n{1}{w_i}=\frac1{\n{3}{\text{EE}_i^2}}$$
  1 arriba | el peso de cada estudio
  2 arriba | el efecto que encontró
  3 abajo | con el doble de error, la cuarta parte de peso
  lee | la suma de cada efecto por su peso, dividida entre la suma de los pesos.
figura: metaanalisis
apuesta:
  p: "Un estudio encontró un efecto de 8 puntos, con error estándar de 2. Otro, de 4 puntos, con error estándar de 1. ¿Cuál es el mejor promedio de los dos?"
  o: ["4.8", "6", "7.2"]
  x: "El segundo es el doble de preciso y pesa cuatro veces más. El promedio queda cerca de 4."
confunde:
  - [heterogeneidad, "**\"El promedio de los estudios dice qué efecto tendrá el programa en mi región.\"** Es falso si los estudios difieren entre sí. El promedio describe al conjunto. Lo que se puede esperar en un lugar nuevo es un rango más ancho."]
  - [poder, "**\"De diez estudios, seis no fueron significativos: el programa no funciona.\"** Es falso. Con estudios chicos, muchos no llegan al corte aunque el efecto exista. Contar cuántos lo pasan no mide el efecto."]
---
## Notación
:::anota
$$\n{1}{y_i}\pm1.96\,\n{2}{\text{EE}_i}$$
1 arriba | el efecto que informó el estudio $i$
2 abajo | su error estándar
:::

- $k$ | **Cuántos estudios hay.** | $2$
- $y_i$ | **El efecto que estimó el estudio $i$.** Todos en la misma unidad. | $8$ y $4$
- $\text{EE}_i,\;v_i=\text{EE}_i^2$ | **Su error estándar y su varianza.** | $4$ y $1$
- $\theta$ | **El efecto verdadero,** el mismo en todos los estudios. |
- $p_i$ | **La parte del promedio que aporta cada uno.** Suman 1. | $0.2$ y $0.8$
- $w_i,\;W$ | **El peso $1/v_i$ y la suma de los pesos.** | $0.25$, $1$ y $1.25$
- $Q$ | **Cuánto se apartan los estudios del promedio,** contado en errores estándar. | $3.2$

### Símbolos de fichas anteriores
- $E,\;V$ | **La esperanza y la varianza,** si cada estudio se repitiera muchas veces. |

## Definición y supuestos
1. Todos los estudios estiman **el mismo efecto** $\theta$. Es el modelo de **efecto común** o efecto fijo.
1. Cada $y_i$ acierta en promedio: $E(y_i)=\theta$.
1. Los estudios son independientes. No comparten personas ni grupo de control.
1. Las varianzas $v_i$ se tratan como conocidas.

El primero casi nunca se cumple en programas sociales. Sirve para entender el cálculo, y la ficha sobre [[heterogeneidad|diferencias entre estudios]] lo relaja.

## Teorema
### a. Cualquier promedio ponderado acierta
Si $\sum p_i=1$, entonces $E\bigl(\sum p_iy_i\bigr)=\theta$.
### b. El promedio más preciso
La varianza es mínima cuando cada peso es proporcional a $1/v_i$, y vale
:::anota
$$V(\hat\theta)=\frac1{\n{1}{\sum 1/v_i}}$$
1 abajo | cada estudio suma precisión, nunca la quita
:::
### c. Desacuerdo esperado
Si el efecto es el mismo en todos,
:::anota
$$E(Q)=E\Bigl[\sum\n{1}{\frac{(y_i-\hat\theta)^2}{v_i}}\Bigr]=\n{2}{k-1}$$
1 abajo | la distancia al promedio, en errores estándar, al cuadrado
2 arriba | los estudios menos uno
:::

## Demostración
**El plan.** Se compara la varianza de un promedio cualquiera con la del que usa $1/v_i$. La diferencia se escribe como una suma de cuadrados. Como no puede ser negativa, ningún otro reparto de pesos gana.

### 1. El promedio acierta
$E(\sum p_iy_i)=\sum p_iE(y_i)=\theta\sum p_i=\theta$. **Queda probado (a).**
:::cuenta Dos estudios
Con efectos de 8 y 4, el promedio simple da 6. También acierta en promedio. Lo que se busca es el que menos varía.
:::
### 2. Varianza de un promedio cualquiera
Los estudios son independientes, así que las varianzas se suman, cada una con su peso al cuadrado:
:::anota
$$V\Bigl(\sum p_iy_i\Bigr)=\sum\n{1}{p_i^2}\,v_i$$
1 arriba | multiplicar por $p$ multiplica la varianza por $p^2$
:::
:::usa covarianza b
Sin relación entre estudios, las covarianzas son cero.
:::
:::cuenta Promedio simple
Con mitad y mitad: $0.25\cdot4+0.25\cdot1=1.25$. El error estándar es 1.12, peor que el del segundo estudio solo.
:::
### 3. Comparación con los pesos de la fórmula
Llama $p_i^*=\dfrac{1}{v_iW}$ a los pesos propuestos. Se desarrolla el cuadrado de la diferencia:
:::anota
$$\sum v_i(p_i-p_i^*)^2=\n{1}{\sum p_i^2v_i}-\n{2}{\frac2W}+\n{3}{\frac1W}$$
1 arriba | la varianza de tu promedio
2 abajo | porque $v_ip_i^*=1/W$ y los $p_i$ suman 1
3 arriba | porque la suma de $1/v_i$ es $W$
:::
Al despejar, la varianza de tu promedio es
:::anota
$$\sum p_i^2v_i=\n{1}{\frac1W}+\n{2}{\sum v_i(p_i-p_i^*)^2}$$
1 abajo | no depende de tus pesos
2 arriba | cero solo si usas los de la fórmula
:::
**Queda probado (b).**
:::cuenta Los mismos dos estudios
$W=1/4+1=1.25$ y $1/W=0.8$. Con mitad y mitad, el sobrante es $4(0.5-0.2)^2+1(0.5-0.8)^2=0.45$, y $0.8+0.45=1.25$, como en el paso 2.
:::
### 4. Desacuerdo esperado
Se escribe cada distancia al promedio con la distancia a $\theta$. El mismo desarrollo de siempre da $Q=\sum w_i(y_i-\theta)^2-W(\hat\theta-\theta)^2$. Se toma la esperanza de cada parte:
:::anota
$$E(Q)=\sum\n{1}{w_iv_i}-\n{2}{W\cdot\frac1W}=k-1$$
1 abajo | cada una vale 1, y hay $k$
2 arriba | por (b)
:::
**Queda probado (c).**
:::cuenta ¿Se contradicen?
$\hat\theta=(0.25\cdot8+1\cdot4)/1.25=4.8$. $Q=0.25\cdot3.2^2+1\cdot0.8^2=3.2$. Se esperaba 1. Con dos estudios, una diferencia así ocurre por azar 7 de cada 100 veces.
:::

## Un ejemplo resuelto
Cuatro evaluaciones de tutorías, en puntos de una misma prueba. Datos inventados.

| Estudio | Efecto | Error estándar | Peso $1/\text{EE}^2$ | Parte |
|---|---|---|---|---|
| A | 12 | 4 | 0.063 | 4 % |
| B | 5 | 2 | 0.250 | 18 % |
| C | 3 | 1 | 1.000 | 70 % |
| D | 9 | 3 | 0.111 | 8 % |

:::anota
$$\frac{0.75+1.25+3+1}{\n{1}{1.424}}=\n{2}{4.2}\quad\text{EE}=\sqrt{\frac1{1.424}}=0.84$$
1 abajo | la suma de los pesos
2 arriba | el promedio simple habría dado 7.25
:::
El intervalo va de 2.6 a 5.9 puntos. El estudio C manda, porque es el más grande. Si C se hizo en otro contexto o tiene un problema de diseño, el resultado entero lo hereda.

## Problemas
### Promedio de dos estudios
Un estudio da 10 puntos con error estándar de 1. Otro da 4 con error estándar de 2. ¿Cuál es el promedio ponderado?
:::respuesta 8.8
Correcto.
:::
:::si 7
Ese es el promedio simple.
:::
:::si 8
Ponderaste con $1/\text{EE}$. Falta elevar al cuadrado.
:::
:::si 5.2
Los pesos están al revés: el de menor error pesa más.
:::
:::pista
Pesos 1 y 0.25.
:::
:::solución
$(1\cdot10+0.25\cdot4)/1.25=11/1.25=8.8$.
:::
### Error estándar del promedio
Cuatro estudios iguales tienen cada uno error estándar de 3. ¿Cuál es el error estándar del promedio?
:::respuesta 1.5
Correcto. Equivale a un solo estudio con cuatro veces más gente.
:::
:::si 0.75 raiz-del-tamano
Dividiste entre 4. El error se divide entre la raíz de 4.
:::
:::si 3
Promediar cuatro estudios reduce el error.
:::
:::pista
$1/\sqrt{4\cdot\frac19}$.
:::
:::solución
$W=4/9$, $V=9/4=2.25$ y la raíz es 1.5.
:::
### Peso de un estudio
Hay tres estudios con errores estándar de 1, 2 y 2. ¿Qué parte del promedio, en porcentaje, viene del primero?
:::respuesta 67 0.5 %
Correcto.
:::
:::si 50
Usaste $1/\text{EE}$. El peso es $1/\text{EE}^2$.
:::
:::si 33.3
Eso sería con pesos iguales.
:::
:::pista
Pesos 1, 0.25 y 0.25.
:::
:::solución
$1/1.5=0.67$.
:::
### Conteo de resultados significativos
Diez estudios iguales de un programa: 4 significativos y 6 no. Los diez dieron efectos positivos, entre 2 y 8 puntos. ¿Qué conclusión corresponde?
:::opciones
- Hay que calcular el promedio ponderado y su intervalo :: Correcto. Diez resultados del mismo lado son bastante evidencia, aunque cada estudio por separado sea chico.
- El programa no funciona, porque la mayoría no fue significativa :: No significativo no quiere decir sin efecto. Con un efecto de 5 y error estándar de 3, solo 4 de cada 10 estudios pasarían el corte.
- El programa funciona en 4 de los 10 lugares :: Los diez pueden tener el mismo efecto y caer a distinto lado del corte por azar.
:::
:::pista
¿Cuántos estudios con error estándar de 3 detectarían un efecto de 5?
:::
:::solución
La primera.
:::
### Estudios con el mismo grupo de control
Un estudio comparó tres versiones de un programa con un solo grupo de control y aporta tres efectos. Explica por qué no conviene tratarlos como tres estudios.
:::pista
¿Qué pasa con los tres si al control le fue mal por azar?
:::
:::solución
Si el control salió bajo por azar, los tres efectos salen altos a la vez. No son independientes, y tratarlos así hace parecer más preciso el promedio. Se combinan en uno, se elige uno con una regla fijada antes o se usa un modelo que incluya esa relación.
:::

## Cuándo no vale
- **Si los estudios miden cosas distintas,** el promedio no significa nada. Antes de promediar se revisa que el programa, la población y el resultado sean comparables.
- **Si los estudios son malos,** el promedio de resultados sesgados es un resultado sesgado, y con un intervalo angosto que da falsa confianza.
- **Si solo se publicaron los que salieron bien,** el promedio exagera. Ve [[sesgo-publicacion|sesgo de publicación]].
- **Si $Q$ es mucho mayor que $k-1$,** los efectos difieren de verdad y este error estándar es demasiado chico.
- **Si un estudio trae varios resultados,** no cuentan como estudios distintos: [[efectos-repetidos]].

## En R
```r
y <- c(12, 5, 3, 9); ee <- c(4, 2, 1, 3)
w <- 1 / ee^2
theta <- sum(w * y) / sum(w); e <- sqrt(1 / sum(w))
round(c(efecto = theta, EE = e, desde = theta - 1.96 * e, hasta = theta + 1.96 * e), 2)
Q <- sum(w * (y - theta)^2); round(c(Q = Q, esperado = length(y) - 1), 2)
# library(metafor); rma(yi = y, sei = ee, method = "EE")
```

## Para el informe
:::anota
"Cuatro evaluaciones con grupo de comparación dan un efecto promedio de 4.2 puntos (intervalo de 95 %: 2.6 a 5.9). {1:Un solo estudio aporta el 70 % del peso}, {2:y los cuatro no coinciden del todo}."
1 arriba | de quién depende el resultado
2 abajo | la advertencia va junto al número
:::

## Dónde leerlo
- Manual Cochrane, <a href="https://www.cochrane.org/handbook/current/chapter-10" target="_blank" rel="noreferrer">capítulo 10</a>, en inglés. Es la referencia sobre cuándo y cómo combinar estudios. Está escrito para salud, y las reglas valen para programas sociales.

## Explícalo sin mirar
1. Por qué no se usa el promedio simple.
1. Qué le pasa al peso de un estudio si su error estándar se duplica.
1. Qué quiere decir que $Q$ sea mucho mayor que $k-1$.
1. Por qué contar estudios significativos lleva a error.
