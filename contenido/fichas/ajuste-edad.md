---
en: direct age standardization, age-adjusted rate
simbolos: ["Σ w_k t_k"]
alias: [estandarización directa, tasa ajustada, tasa ajustada por edad, ajuste por edad, población estándar, tasa bruta, tasas específicas, age-adjusted rate, direct standardization]
preguntas: ["¿Cómo comparo la mortalidad de dos regiones con edades distintas?", "¿Qué es una tasa ajustada por edad?"]
respuesta: "Se toma la tasa de cada edad y se promedia con los mismos pesos en todos los lugares. Así la diferencia no viene de que uno tenga más ancianos."
formula: |
  $$T^*=\sum_k\n{1}{w_k}\,\n{2}{t_k}$$
  1 arriba | la parte de cada edad en la población estándar
  2 abajo | la tasa de esa edad en el lugar
  lee | la tasa ajustada es la suma, por edades, del peso estándar por la tasa del lugar.
figura: ajuste-edad
calculadora: ajuste-edad
apuesta:
  p: "A cada edad, en la sierra muere la misma gente o menos que en la costa. ¿Puede tener la sierra una tasa de mortalidad total más alta?"
  o: ["Sí, si tiene más ancianos", "No, es imposible", "Solo por error en los datos"]
  x: "La tasa total mezcla cuánto se muere a cada edad con cuánta gente hay de cada edad."
confunde:
  - [calibracion, "**\"La tasa ajustada es la real.\"** Es falso: nadie tiene esa tasa. Es la que habría si todos los lugares tuvieran las edades de la población estándar. Solo sirve para comparar."]
  - [promedio-grupo, "Es la misma cuenta que un promedio de promedios, con pesos que elige quien compara."]
---
## Notación
Dos regiones con 100 000 personas cada una, con datos inventados. La costa es joven y la sierra, mayor.
- $k$ | **El grupo de edad.** | menos de 60 y 60 o más
- $n_k$ | **Las personas** de esa edad en el lugar. | costa: $80\,000$ y $20\,000$
- $d_k$ | **Los hechos** de esa edad: aquí, muertes. | costa: $160$ y $400$
- $t_k$ | **La tasa específica,** $d_k/n_k$. | costa: $2$ y $20$ por mil
- $w_k$ | **El peso estándar:** la parte de esa edad en la población que sirve de referencia. | $0.65$ y $0.35$
- $T$ | **La tasa bruta:** todos los hechos entre todas las personas. | costa: $5.6$ por mil
- $T^*$ | **La tasa ajustada.** | costa: $8.3$ por mil

### Símbolos de fichas anteriores
- $V$ | **La varianza,** y su raíz es el error estándar. |

## Definición y supuestos
La tasa bruta también es un promedio de las tasas de cada edad, con los pesos del propio lugar:
:::anota
$$T=\sum_k\n{1}{\frac{n_k}{n}}\,t_k\qquad\qquad T^*=\sum_k\n{2}{w_k}\,t_k$$
1 arriba | cada lugar usa sus propias edades
2 abajo | todos usan las mismas
:::

Para que la comparación tenga sentido:
1. Se conocen los hechos y las personas de cada edad, en cada lugar.
1. Los grupos de edad son los mismos.
1. La población estándar se dice. Suele ser la del país, la suma de los lugares o la de la OMS.

## Teorema
### a. Sin diferencias a cada edad
:::anota
$$t_k^A=t_k^B\ \text{en cada edad}\ \Rightarrow\ \n{1}{T^*_A=T^*_B}$$
1 arriba | con cualquier población estándar
:::
### b. Entre la menor y la mayor razón
:::anota
$$\n{1}{\min_k}\frac{t_k^A}{t_k^B}\ \le\ \frac{T^*_A}{T^*_B}\ \le\ \n{2}{\max_k}\frac{t_k^A}{t_k^B}$$
1 abajo | la edad donde A sale mejor
2 abajo | la edad donde A sale peor
:::
### c. Error estándar
:::anota
$$V(T^*)\approx\sum_kw_k^2\,\frac{\n{1}{d_k}}{\n{2}{n_k^2}}$$
1 arriba | manda la cantidad de hechos
2 abajo | personas de esa edad
:::

## Demostración
**El plan.** (a) es una sustitución. Para (b), cada tasa de A se escribe como la de B por una razón, y la razón total queda como un promedio ponderado de las razones de cada edad. Un promedio nunca sale del rango de lo que promedia. (c) usa la varianza de una suma de cuentas independientes.

### 1. Tasas iguales
$T^*_A=\sum w_kt_k^A$. Si cada $t_k^A$ es igual a $t_k^B$, las dos sumas tienen los mismos términos. **Queda probado (a).** Con la tasa bruta no funciona: cada lugar multiplica por pesos distintos.
:::cuenta Edades distintas, tasas iguales
Con tasas de 2 y 20 en los dos lugares, uno con 20 % de mayores tiene una bruta de 5.6 y otro con 50 %, de 11.
:::
### 2. Un promedio de razones
Se llama $r_k=t_k^A/t_k^B$ y se escribe $t_k^A=r_kt_k^B$:
:::anota
$$\frac{T^*_A}{T^*_B}=\frac{\sum\n{1}{w_kt_k^B}\,r_k}{\sum\n{2}{w_kt_k^B}}$$
1 arriba | el peso de cada razón, siempre positivo
2 abajo | la suma de esos mismos pesos
:::

Es un promedio ponderado de los $r_k$. Queda entre el menor y el mayor. **Queda probado (b).**

De aquí sale una regla útil: si A está mejor en todas las edades, ninguna población estándar puede invertir el resultado. Si está mejor en unas y peor en otras, el resultado depende de cuál se elija.
:::usa promedio-grupo
Un promedio ponderado con pesos positivos no se sale del rango de sus datos.
:::
:::cuenta Sierra entre costa
Las razones son $2/2=1$ y $16/20=0.8$. La razón ajustada es 0.83, entre las dos.
:::
### 3. Varianza
Los pesos son fijos. Cada $t_k=d_k/n_k$, y un conteo de hechos raros tiene una varianza parecida a su promedio, así que $V(t_k)\approx d_k/n_k^2$. Las edades son independientes: las varianzas se suman, cada una por su peso al cuadrado. **Queda probado (c).**
:::usa var-combinacion
Una constante sale de la varianza al cuadrado, y sin covarianzas las varianzas se suman.
:::
:::usa poisson
En una Poisson la varianza es igual a la media.
:::
:::cuenta En la costa
$0.65^2\cdot160/80\,000^2+0.35^2\cdot400/20\,000^2=1.33\times10^{-7}$. Su raíz es 0.36 por mil.
:::

## Un ejemplo resuelto
Muertes en un año, datos inventados:

| | Costa: personas | Muertes | Por mil | Sierra: personas | Muertes | Por mil |
|:--|--:|--:|--:|--:|--:|--:|
| Menos de 60 | 80 000 | 160 | 2 | 50 000 | 100 | 2 |
| 60 o más | 20 000 | 400 | 20 | 50 000 | 800 | 16 |
| Total | 100 000 | 560 | 5.6 | 100 000 | 900 | 9.0 |

La tasa bruta de la sierra es 1.6 veces la de la costa. Con la población de las dos juntas como estándar, 65 % y 35 %:
:::anota
$$T^*_{\text{costa}}=\n{1}{0.65}\cdot2+\n{2}{0.35}\cdot20=8.3,\qquad T^*_{\text{sierra}}=0.65\cdot2+0.35\cdot16=6.9$$
1 arriba | menores de 60 en las dos regiones
2 abajo | de 60 o más
:::

El orden se invierte. La sierra tiene más muertes porque la mitad de su gente es mayor. A la misma edad, mueren menos.

La diferencia es 1.4 por mil, con un error de $\sqrt{0.36^2+0.24^2}=0.43$. El intervalo va de 0.5 a 2.3.

## Problemas
### Tasa ajustada a mano
Un distrito tiene una tasa de anemia de 40 % en menores de 3 años y 20 % en los de 3 a 5. La población estándar es mitad y mitad. ¿Cuál es la tasa ajustada, en porcentaje?
:::respuesta 30 %
Correcto.
:::
:::si 60
Sumaste las tasas sin multiplicar cada una por su peso.
:::
:::pista
$0.5\times40+0.5\times20$.
:::
:::solución
$30\,\%$. Si en el distrito el 80 % son menores de 3, su tasa bruta sería 36 %. Los 6 puntos vienen de sus edades.
:::
### Error estándar de una tasa ajustada
Un lugar tiene 10 000 jóvenes con 40 casos y 5 000 mayores con 100 casos. Los pesos estándar son 0.7 y 0.3. ¿Cuál es el error estándar de la tasa ajustada, por mil?
:::respuesta 0.75 0.006
Correcto.
:::
:::si 1.04
Sumaste los dos errores. Se suman las varianzas y al final se saca la raíz.
:::
:::pista
$0.7^2\cdot40/10\,000^2+0.3^2\cdot100/5\,000^2$.
:::
:::solución
$1.96\times10^{-7}+3.6\times10^{-7}=5.56\times10^{-7}$. La raíz es 0.00075, o 0.75 por mil.
:::
### Cambio de población estándar
Un informe usa el censo de 2017 como población estándar y otro, la población mundial de la OMS. Las tasas ajustadas del mismo lugar no coinciden. ¿Qué pasó?
:::opciones
- Nada malo: el valor depende del estándar, y solo se comparan tasas con el mismo :: Correcto. Por eso el estándar va escrito debajo del cuadro.
- Uno de los dos se equivocó :: Con pesos distintos sale otro promedio, aunque los datos sean los mismos.
- Hay que promediar las dos :: Ese promedio no corresponde a ninguna población y no se puede comparar con nada.
:::
:::pista
¿Qué parte de la fórmula cambió?
:::
:::solución
El número solo no significa nada. Importa la comparación, y casi siempre la razón entre dos lugares cambia poco de un estándar a otro. Si cambia mucho, las tasas de cada edad no van en el mismo sentido y hay que mostrarlas.
:::
### Orden que ningún estándar cambia
En todas las edades, la tasa de A es menor que la de B. Demuestra que la tasa ajustada de A es menor con cualquier población estándar.
:::pista
Resta las dos tasas ajustadas y junta los términos de cada edad.
:::
:::solución
$T^*_B-T^*_A=\sum w_k(t_k^B-t_k^A)$. Cada paréntesis es positivo y cada peso es cero o más, con al menos uno positivo. La suma es positiva. Con la tasa bruta el argumento falla en el primer paso: los pesos de A y de B son distintos y no se pueden juntar los términos.
:::

## Cuándo no vale
- **Si las tasas se cruzan,** por ejemplo A mejor en jóvenes y peor en mayores, un solo número esconde lo importante. Van las tasas por edad.
- **Con pocos hechos.** La guía de estadísticas de salud de Estados Unidos pide al menos 25 en total. Con menos, se juntan años o se usa la [[razon-estandarizada|razón estandarizada]].
- **No sirve para planificar.** Para saber cuántas camas hacen falta se necesitan las muertes o los casos reales, no los ajustados.
- **Solo quita la edad,** o lo que se use para formar los grupos. Pobreza, altura o acceso siguen ahí.

## En R
```r
n <- cbind(costa = c(80000, 20000), sierra = c(50000, 50000))
d <- cbind(costa = c(160, 400), sierra = c(100, 800))
w <- rowSums(n) / sum(n)                                   # 0.65 0.35
1000 * colSums(d) / colSums(n)                             # brutas: 5.6 y 9.0
1000 * colSums(w * d / n)                                  # ajustadas: 8.3 y 6.9
round(1000 * sqrt(colSums(w^2 * d / n^2)), 2)              # errores: 0.36 y 0.24
```

## Para el informe
"La mortalidad bruta es mayor en la sierra (9.0 por mil) que en la costa (5.6). Ajustada por edad, con la población de las dos regiones como estándar, es menor: 6.9 contra 8.3 por mil. La diferencia ajustada es de 1.4 por mil (intervalo al 95 %: de 0.5 a 2.3)."

## Dónde leerlo
<a href="https://www.cdc.gov/nchs/data/statnt/statnt06rv.pdf" target="_blank" rel="noreferrer">Direct Standardization</a>, del centro de estadísticas de salud de Estados Unidos, en inglés: cuándo conviene, cómo elegir el estándar, el error y el mínimo de 25 hechos.

## Explícalo sin mirar
1. Por qué una tasa bruta puede engañar.
1. Qué se cambia y qué se deja igual al ajustar.
1. Cuándo el resultado no depende de la población estándar.
1. Para qué no sirve una tasa ajustada.
:::modelo Por qué una tasa bruta puede engañar.
La tasa bruta es un promedio de las tasas de cada edad, y cada lugar usa sus propias edades como pesos. Un lugar con muchos ancianos tiene más muertes aunque a cada edad se muera menos gente. Al ajustar se usan los mismos pesos para todos, y lo que queda es la diferencia a la misma edad.
- La bruta mezcla el riesgo de cada edad con cuánta gente hay de cada edad.
- Ajustar es promediar con los mismos pesos.
- La ajustada solo sirve para comparar.
falta | Decir que la tasa ajustada es la mortalidad que el lugar tiene en realidad.
:::
