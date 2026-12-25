---
en: risk difference, risk ratio, odds ratio
simbolos: ["RD", "RR", "OR"]
alias: [comparación de dos proporciones, diferencia de proporciones, diferencia de riesgos, riesgo relativo, razón de riesgos, razón de momios, razón de probabilidades, odds ratio, momios, número necesario a tratar, NNT]
preguntas: ["¿Subió 10 puntos o subió 50 %?", "¿Qué quiere decir un odds ratio de 2?", "¿A cuántas personas hay que atender para lograr un caso más?"]
respuesta: "Dos porcentajes se comparan con su diferencia en puntos, con su razón o con la razón de sus momios. Son tres medidas distintas de lo mismo y dan números distintos."
formula: |
  $$\n{1}{p_1-p_2}\qquad\n{2}{\frac{p_1}{p_2}}\qquad\n{3}{\frac{p_1/(1-p_1)}{p_2/(1-p_2)}}$$
  1 abajo | la diferencia, en puntos
  2 arriba | el riesgo relativo: cuántas veces
  3 abajo | la razón de momios, la de la regresión logística
  lee | la resta de las dos proporciones; su cociente; y el cociente de sus momios.
figura: dos-proporciones
calculadora: dos-proporciones
apuesta:
  p: "El 90 % de un grupo y el 60 % del otro terminan un curso. El riesgo relativo es 1.5. ¿Cuánto vale la razón de momios?"
  o: ["6", "1.5", "3"]
  x: "Los momios son 9 a 1 y 1.5 a 1. Con porcentajes altos, la razón de momios se aleja mucho del riesgo relativo."
confunde:
  - [si-no, "**\"Una razón de momios de 2 quiere decir el doble de probable.\"** Es falso si el resultado es común. Con 50 % de partida, unos momios del doble llevan a 67 %, que no es el doble. La regresión logística da razones de momios."]
  - [emd, "La diferencia en puntos es la medida que se usa para calcular la muestra."]
---
## Notación
En las cuatro casas, C y D tienen el programa y las dos gastan más de 5 soles. A y B no lo tienen y ninguna pasa de 5. Con tan pocos casos las razones no se pueden calcular, así que las cuentas van con el ejemplo: 60 de 200 con programa y 40 de 200 sin él.
- $p_1,\;p_2$ | **Las proporciones** con programa y sin él. | $0.30$ y $0.20$
- $\text{RD}$ | **La diferencia de riesgos,** en puntos. | $10$ puntos
- $\text{RR}$ | **El riesgo relativo:** cuántas veces una proporción es la otra. | $1.5$
- $\text{OR}$ | **La razón de momios.** | $1.71$
- $\frac p{1-p}$ | **El momio:** cuántos síes hay por cada no. | $0.43$ y $0.25$
- $a,\,b,\,c,\,d$ | **Los conteos:** síes y noes del primer grupo, síes y noes del segundo. | $60,140,40,160$

### Símbolos de fichas anteriores
- $n_1,\;n_2$ | **Los casos de cada grupo.** | $200$ y $200$
- $\ln$ | **El logaritmo natural.** Convierte una razón en una resta. |
- $\hat p$ | **La proporción de la muestra.** |

## Definición y supuestos
Las tres medidas comparan los mismos dos números. Cada una responde algo distinto:

| Medida | Responde | Sin diferencia vale |
|:--|:--|--:|
| Diferencia | cuántos casos más por cada 100 personas | 0 |
| Riesgo relativo | cuántas veces más frecuente es | 1 |
| Razón de momios | cuántas veces mayor es el momio | 1 |

**Número de personas por cada caso adicional.** Es 1 entre la diferencia. Con 10 puntos, hay que atender a 10 personas para lograr un caso que sin el programa no se daba.

Se supone que los dos grupos son independientes y que cada uno tiene al menos unos 10 síes y 10 noes. Con menos, va la [[fisher|prueba exacta]].

## Teorema
### a. Error de la diferencia
:::anota
$$V(\hat p_1-\hat p_2)=\n{1}{\frac{p_1(1-p_1)}{n_1}}+\n{2}{\frac{p_2(1-p_2)}{n_2}}$$
1 arriba | la varianza de una proporción
2 abajo | más la de la otra
:::
### b. Error del riesgo relativo
:::anota
$$V(\ln\text{RR})\approx\n{1}{\frac{1-p_1}{n_1p_1}}+\n{2}{\frac{1-p_2}{n_2p_2}}$$
1 arriba | mandan los síes: con pocos, el error es grande
2 abajo | igual en el otro grupo
:::
### c. Relación entre las dos razones
:::anota
$$\text{OR}=\text{RR}\cdot\n{1}{\frac{1-p_2}{1-p_1}}$$
1 abajo | cerca de 1 solo si los dos porcentajes son bajos
:::

## Demostración
**El plan.** La diferencia es una resta de promedios de unos y ceros, y ya se sabe su error. Un cociente es más difícil: se pasa a logaritmos, donde es una resta, y el método delta da el error de cada logaritmo. La relación (c) sale de escribir los momios y reordenar.

### 1. La diferencia
Cada proporción es un promedio de unos y ceros, con varianza $p(1-p)/n$. Los grupos son independientes y las varianzas se suman. **Queda probado (a).**
:::usa dos-medias a
La varianza de la diferencia es la suma de las dos.
:::
:::cuenta En el ejemplo
$0.21/200+0.16/200=0.00185$. El error es 0.043: 4.3 puntos.
:::
### 2. El logaritmo de una proporción
La derivada de $\ln p$ es $1/p$. El método delta multiplica la varianza por su cuadrado:
:::anota
$$V(\ln\hat p)\approx\n{1}{\frac1{p^2}}\cdot\n{2}{\frac{p(1-p)}n}=\frac{1-p}{np}$$
1 abajo | la derivada, al cuadrado
2 arriba | la varianza de la proporción
:::

Como $\ln\text{RR}=\ln\hat p_1-\ln\hat p_2$, se suman las dos. **Queda probado (b).**
:::usa delta
Para una función de una estimación, el error se multiplica por la pendiente.
:::
:::cuenta En el ejemplo
$0.7/60+0.8/40=0.0317$. El error de $\ln\text{RR}$ es 0.178.
:::
### 3. De una razón a la otra
:::anota
$$\frac{p_1/(1-p_1)}{p_2/(1-p_2)}=\n{1}{\frac{p_1}{p_2}}\cdot\n{2}{\frac{1-p_2}{1-p_1}}$$
1 arriba | el riesgo relativo
2 abajo | cociente de los que dijeron que no
:::

**Queda probado (c).** Si $p_1$ es mayor que $p_2$, el segundo factor pasa de 1 y la razón de momios queda más lejos de 1 que el riesgo relativo.
:::cuenta En el ejemplo
$1.5\cdot0.80/0.70=1.71$.
:::

## Un ejemplo resuelto
Con una campaña, 60 de 200 hogares instalaron un filtro de agua. Sin ella, 40 de 200.

| Medida | Resultado | Intervalo al 95 % |
|:--|--:|:--|
| Diferencia | 10 puntos | 1.6 a 18.4 |
| Riesgo relativo | 1.50 | 1.06 a 2.13 |
| Razón de momios | 1.71 | 1.08 a 2.72 |

El intervalo de una razón se arma en logaritmos y se vuelve:
:::anota
$$1.5\cdot e^{\pm\n{1}{1.96}\cdot\n{2}{0.178}}$$
1 abajo | los errores estándar de siempre
2 arriba | el error de $\ln\text{RR}$
:::

**La misma razón, tres historias.** En los tres casos, el riesgo relativo es 1.5:

| Sin programa | Con programa | Diferencia | Razón de momios |
|--:|--:|--:|--:|
| 2 % | 3 % | 1 punto | 1.52 |
| 20 % | 30 % | 10 puntos | 1.71 |
| 60 % | 90 % | 30 puntos | 6.00 |

Por eso se informan los dos porcentajes y la diferencia. La razón sola esconde si se habla de 1 persona de cada 100 o de 30.

## Problemas
### Riesgo relativo
La anemia afecta al 12 % en una zona y al 8 % en otra. ¿Cuál es el riesgo relativo de la primera frente a la segunda?
:::respuesta 1.5
Correcto.
:::
:::si 4
Esa es la diferencia en puntos.
:::
:::si 0.67
Dividiste al revés: esa es la segunda frente a la primera.
:::
:::pista
Una proporción entre la otra.
:::
:::solución
$12/8=1.5$. Se lee "1.5 veces" o "50 % más", y la diferencia es de 4 puntos.
:::
### Razón de momios
Termina el curso el 80 % de un grupo y el 50 % del otro. ¿Cuál es la razón de momios?
:::respuesta 4
Correcto.
:::
:::si 1.6
Ese es el riesgo relativo.
:::
:::si 30
Esa es la diferencia en puntos.
:::
:::pista
80 a 20 y 50 a 50.
:::
:::solución
Los momios son $0.8/0.2=4$ y $0.5/0.5=1$. La razón es 4, y nadie tiene cuatro veces más probabilidad de terminar: pasa de 50 % a 80 %.
:::
### Personas por cada caso adicional
Una vacuna baja la enfermedad de 5 % a 3 %. ¿A cuántas personas hay que vacunar para evitar un caso?
:::respuesta 50
Correcto.
:::
:::si 2
Ese es el número de casos evitados por cada 100 personas.
:::
:::si 1.67
Ese es el cociente de los dos riesgos.
:::
:::pista
1 entre la diferencia, en tanto por uno.
:::
:::solución
$1/0.02=50$ personas.
:::
### Lectura de una razón de momios
Un estudio dice: "con el programa, la razón de momios de asistir al control fue 4". El titular dice: "el programa cuadruplica la asistencia". Sin programa asistía el 50 %. ¿Es correcto?
:::opciones
- No: pasó de 50 % a 80 %, que es 1.6 veces :: Correcto. Con un resultado común, la razón de momios exagera si se lee como riesgo relativo.
- Sí, porque 4 es cuatro veces :: Son cuatro veces los momios, no la probabilidad. Cuatro veces 50 % sería 200 %.
- No, porque una razón de momios no puede pasar de 1 :: Puede tomar cualquier valor positivo.
:::
:::pista
Momio de 1 sin programa. ¿Qué probabilidad tiene un momio de 4?
:::
:::solución
El momio pasa de 1 a 4, y la probabilidad, de 0.5 a $4/5=0.8$. El informe debería decir "de 50 % a 80 %".
:::
### Cambio de pregunta
Demuestra que, si en lugar de contar síes se cuentan noes, la razón de momios se invierte. Muestra con 20 % y 30 % que el riesgo relativo no lo hace.
:::pista
El momio del no es uno entre el momio del sí.
:::
:::solución
El momio del no es $(1-p)/p$, el inverso. El cociente de dos inversos es el inverso del cociente: $\text{OR}_{\text{no}}=1/\text{OR}$.

Con 30 % y 20 %, el riesgo relativo del sí es 1.5. El del no es $70/80=0.875$, y $1/1.5=0.667$. No coinciden. Por eso, con riesgo relativo, hay que decir siempre cuál de los dos resultados se cuenta.
:::

## Cuándo no vale
- **"Subió 50 %" es ambiguo** cuando se habla de porcentajes. De 20 % a 30 % son 10 puntos, o 50 % más.
- **Con encuestas de diseño complejo,** los errores salen del diseño: `svyglm` o `svychisq`.
- **En estudios de casos y controles,** donde se elige cuántos enfermos hay, la diferencia y el riesgo relativo no se pueden calcular. La razón de momios sí.
- **Si algún conteo es cero,** las razones no tienen intervalo. Se usa la prueba exacta o se informa la diferencia.
- **Si la pregunta es cuál opción elegir,** la respuesta útil es [[comparar-bayes|la probabilidad de que una sea mejor]] y cuánto se pierde al equivocarse.

## En R
```r
x <- c(60, 40); n <- c(200, 200); p <- x / n
p[1] - p[2] + c(-1, 1) * 1.96 * sqrt(sum(p * (1 - p) / n))              # 0.016 0.184
exp(log(p[1] / p[2]) + c(-1, 1) * 1.96 * sqrt(sum((1 - p) / x)))        # 1.06 2.13
or <- (60 * 160) / (140 * 40)
exp(log(or) + c(-1, 1) * 1.96 * sqrt(1/60 + 1/140 + 1/40 + 1/160))      # 1.08 2.72
prop.test(x, n, correct = FALSE)$p.value                                # 0.021
```

## Para el informe
"Instaló el filtro el 30 % de los hogares con campaña y el 20 % sin ella: 10 puntos más (IC 95 %: 2 a 18). Es un hogar más por cada diez visitados."

## Dónde leerlo
<a href="https://www.cochrane.org/handbook/current/chapter-06" target="_blank" rel="noreferrer">Manual Cochrane</a>, capítulo 6, sección 6.4, en inglés: las medidas para resultados de sí o no, cómo se malinterpretan y cuál elegir.

## Explícalo sin mirar
1. Qué responde cada una de las tres medidas.
1. Cuándo se parecen la razón de momios y el riesgo relativo.
1. Por qué el intervalo de una razón se calcula en logaritmos.
1. Por qué conviene dar siempre los dos porcentajes.
:::modelo Cuándo se parecen la razón de momios y el riesgo relativo.
Se parecen cuando el resultado es raro en los dos grupos. Si solo 2 o 3 de cada 100 lo tienen, casi todos dicen que no, y dividir entre los noes es casi lo mismo que dividir entre todos. Cuando el resultado es común, los noes son bastante menos que el total, el momio crece más rápido que la probabilidad y la razón de momios se aleja de 1.
- Depende de qué tan común es el resultado.
- El momio divide entre los noes y la probabilidad, entre todos.
- La razón de momios siempre queda más lejos de 1.
falta | Decir que se parecen cuando la muestra es grande.
:::
