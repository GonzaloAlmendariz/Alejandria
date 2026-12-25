---
en: plausible values
simbolos: ["θ̂ₘ", B, U, M]
alias: [valores plausibles, plausible values, pisa, erce, evaluaciones de aprendizaje, puntaje de pisa, evaluación censal, timss, nivel de desempeño, error de imputación]
preguntas: ["¿Por qué PISA trae varios puntajes por estudiante?", "¿Puedo promediar los valores plausibles?", "¿Cómo calculo el error con PISA?"]
respuesta: "Son varios puntajes posibles para cada estudiante, sorteados según lo que contestó. Se calcula el resultado con cada uno y recién al final se promedia."
formula: |
  $$V=\n{1}{U}+\Bigl(1+\frac{\n{2}{1}}{M}\Bigr)\n{3}{B}$$
  1 abajo | la varianza por entrevistar a una muestra de estudiantes
  2 arriba | dividido entre cuántos valores trae cada estudiante
  3 abajo | cuánto cambia el resultado de un valor plausible a otro
  lee | la varianza de la muestra, más la que pone no conocer con exactitud lo que sabe cada uno.
figura: valores-plausibles
apuesta:
  p: "Promedias los valores plausibles de cada estudiante y con eso calculas cuántos están bajo el nivel básico. ¿Qué sale?"
  o: ["Menos de los que hay", "Los mismos", "Más de los que hay"]
  x: "Al promediar, los puntajes se juntan hacia el centro. Los extremos se vacían."
confunde:
  - [imputar-donante, "**\"Promedio los cinco valores de cada estudiante y trabajo con uno solo.\"** Es falso que dé lo mismo. El promedio general sale igual, pero la dispersión, los niveles y el error salen más chicos de lo que son. Con donantes se completa un hueco. Aquí nadie tiene el dato exacto."]
---
## Notación
Cuatro estudiantes. Por sus respuestas se espera que sepan 2, 4, 6 y 8, y cada uno puede estar 1 arriba o 1 abajo, con la misma probabilidad.

- $\theta_i$ | **Lo que sabe el estudiante $i$,** en puntos. No se observa. |
- $\mu_i$ | **Lo que se espera de él,** según sus respuestas. | $2,4,6,8$
- $v_i$ | **La duda sobre él:** la varianza alrededor de lo esperado. | 1
- $M$ | **Cuántos valores plausibles** trae cada estudiante. | 2
- $\hat\theta_m$ | **El resultado calculado con el valor plausible número $m$.** Puede ser un promedio, un porcentaje o una diferencia. |
- $\bar\theta$ | **El promedio de esos $M$ resultados.** Es lo que se publica. |
- $U$ | **La varianza de la muestra:** la de estudiantes y colegios. |
- $B$ | **La varianza entre los resultados,** dividiendo entre $M-1$. |

:::anota
$$\n{1}{2}\pm\n{2}{1}:\quad\text{un sorteo puede dar 1 y otro, 3}$$
1 abajo | lo que se espera del primer estudiante
2 arriba | la duda, porque contestó pocas preguntas
:::

## Definición y supuestos
En las evaluaciones grandes nadie contesta toda la prueba: cada estudiante recibe una parte, para que alcance el tiempo. Con esas pocas respuestas no se conoce bien lo que sabe **cada uno**. Sí se puede conocer bien lo que sabe **el grupo**.

Para cada estudiante se calcula un rango de puntajes posibles, según sus respuestas y sus características. De ahí se **sortean** varios. Esos son sus valores plausibles.

Se supone que:

- El modelo con que se sortearon es bueno e incluye las variables que vas a comparar.
- Cada valor se sorteó de forma independiente.

**No son notas.** No se entregan a la familia ni al colegio.

## Teorema
### a. Un valor plausible conserva la dispersión
:::anota
$$V(\text{valor plausible})=\n{1}{V(\mu_i)}+\n{2}{E(v_i)}=V(\theta_i)$$
1 arriba | lo que difieren los estudiantes entre sí
2 abajo | la duda promedio sobre cada uno
:::
### b. El promedio por estudiante la reduce
:::anota
$$V(\text{promedio de }M)=V(\mu_i)+\n{1}{\frac{E(v_i)}M}$$
1 arriba | queda solo una parte de la duda
:::
### c. Error del resultado
:::anota
$$V=\n{1}{U}+\n{2}{B}+\n{3}{\frac BM}$$
1 abajo | por la muestra de estudiantes
2 arriba | por no conocer con exactitud a cada uno
3 abajo | por usar solo $M$ sorteos
:::

## Demostración
**El plan.** La dispersión total tiene dos partes: la que hay entre estudiantes y la duda sobre cada uno. Un valor plausible trae las dos. Al promediar, la segunda se achica. Con el error del resultado pasa algo parecido.

### 1. Dos partes de la dispersión
Lo que sabe un estudiante elegido al azar varía por quién salió y por la duda sobre él. Un valor plausible se sortea con esas mismas dos partes, así que tiene la misma varianza. **Queda probado (a).**
:::usa entre-dentro
La varianza total es la varianza de los promedios más el promedio de las varianzas.
:::
:::cuenta En los cuatro estudiantes
Los ocho valores posibles son 1, 3, 3, 5, 5, 7, 7 y 9. Su promedio es 5 y su varianza, $48/8=6$. Entre estudiantes hay 5 y de duda, 1.
:::
### 2. Lo que se pierde al promediar
El promedio de $M$ sorteos independientes del mismo estudiante tiene varianza $v_i/M$. Lo que hay entre estudiantes no cambia. **Queda probado (b).**
:::usa var-combinacion
La varianza de un promedio de $M$ datos independientes es la de uno, dividida entre $M$.
:::
:::cuenta En los cuatro estudiantes
Con $M=2$: $5+\tfrac12=5.5$, y no 6. Bajo 3.5 puntos está el 37.5 % de los valores plausibles. Con lo esperado de cada uno sería 25 %.
:::
### 3. El error del resultado publicado
Imagina que pudieras hacer infinitos sorteos. El resultado sería $\theta_\infty$, y lo real se aparta de él con varianza $U+B$: por la muestra y por la duda. Tú hiciste solo $M$, así que $\bar\theta$ se aparta de $\theta_\infty$ con varianza $B/M$. Son dos azares independientes, y sus varianzas se suman:
:::anota
$$V=\n{1}{(U+B)}+\n{2}{\frac BM}=U+\Bigl(1+\frac1M\Bigr)B$$
1 abajo | quedaría aunque hicieras infinitos sorteos
2 arriba | se achica con más sorteos
:::
**Queda probado (c).**
:::usa var-combinacion
Las varianzas de dos azares independientes se suman.
:::
:::cuenta Con cinco resultados
Los promedios con cada valor son 399, 401, 400, 402 y 398. $B=(1+1+0+4+4)/4=2.5$. Si $U=9$, $V=9+1.2\cdot2.5=12$.
:::

## Un ejemplo resuelto
Con datos inventados, el promedio de una región sale 399, 401, 400, 402 y 398 con cada uno de los cinco valores plausibles. La varianza de la muestra, calculada con los pesos de [[replicas|réplicas]], es 9.

1. **El resultado** es el promedio de los cinco: 400.
2. **La varianza entre ellos** es $B=2.5$.
3. **El error:**
:::anota
$$\sqrt{\n{1}{9}+\n{2}{1.2}\cdot2.5}=\sqrt{12}=\n{3}{3.46}$$
1 abajo | la muestra
2 arriba | uno más un quinto
3 abajo | con la muestra sola serían 3
:::

**Para un porcentaje bajo un nivel** se hace lo mismo: el porcentaje con el valor 1, con el valor 2, y así. Al final se promedian los porcentajes.

## Problemas
### Error con diez valores
Con diez valores plausibles, la varianza entre los resultados es 5 y la varianza de la muestra es 16. ¿Cuál es el error estándar?
:::respuesta 4.64
Correcto.
:::
:::si 4
Ese es solo el de la muestra. Falta lo que cambian los valores plausibles.
:::
:::si 4.58
Sumaste $B$ una vez. Falta $B/M$, por usar solo diez sorteos.
:::
:::pista
$1+\tfrac1{10}=1.1$.
:::
:::solución
$$\sqrt{16+1.1\cdot5}=\sqrt{21.5}=4.64$$
:::
### Varianza entre resultados
Un promedio sale 500, 503 y 506 con tres valores plausibles. ¿Cuánto vale $B$?
:::respuesta 9
Correcto.
:::
:::si 6 n-menos-1
Dividiste entre 3. Se divide entre $M-1$.
:::
:::si 3
Esa es la desviación. $B$ es la varianza.
:::
:::pista
El promedio es 503.
:::
:::solución
$$\frac{(500-503)^2+0+(506-503)^2}{3-1}=\frac{18}{2}=9$$
:::
### Desviación estándar de la región
La varianza de lo esperado entre estudiantes es 6400 y la duda promedio sobre cada uno es 1600. ¿Cuál es la desviación estándar de lo que sabe el grupo?
:::respuesta 89.4
Correcto.
:::
:::si 80
Esa es la de los puntajes esperados. Falta la duda sobre cada estudiante.
:::
:::si 120
Sumaste las dos desviaciones. Se suman las varianzas y después se saca la raíz.
:::
:::pista
Suma primero las dos varianzas.
:::
:::solución
$$\sqrt{6400+1600}=\sqrt{8000}=89.4$$
:::
### Informe para un colegio
Un director pide el puntaje de cada uno de sus 30 estudiantes evaluados en una prueba con valores plausibles. ¿Qué haces?
:::opciones
- No los entregas: esos valores no son notas de cada estudiante :: Correcto. Dos sorteos del mismo estudiante pueden diferir en muchos puntos. Sirven para grupos grandes, y 30 estudiantes de un colegio tampoco lo son.
- Le das el promedio de los valores de cada uno :: Sigue siendo un puntaje con mucha duda, y sin decir cuánta.
- Le das el primero de los valores :: Es un sorteo. Con el segundo, el orden de los estudiantes cambiaría.
:::
:::pista
¿Cuántas preguntas contestó cada estudiante?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Con un solo valor plausible** el resultado es correcto en promedio y el error sale corto. Sirve para explorar o dibujar, y no para publicar.
- **Dos materias a la vez:** se usa el primer valor de una con el primero de la otra, el segundo con el segundo, y así. No se mezclan.
- **Una variable que no estaba en el modelo** sale con una relación más débil de la real.
- **El número de valores y la forma de las réplicas cambian** entre pruebas y entre años. Se copian de su manual.

## En R
```r
r <- c(399, 401, 400, 402, 398); U <- 9; M <- length(r)
c(resultado = mean(r), error = round(sqrt(U + (1 + 1 / M) * var(r)), 2))   # 400.00 3.46
# con la base: una estimación por cada valor plausible, con svrepdesign(),
# y mitools::MIcombine() junta los resultados
```

## Para el informe
:::anota
"Promedio de {1:400 puntos (error estándar 3.5)}. El error incluye {2:la muestra y la medición}."
1 arriba | del grupo, nunca de un estudiante
2 abajo | las dos partes de la fórmula
:::

## Dónde leerlo
- <a href="https://largescaleassessmentsineducation.springeropen.com/articles/10.1186/s40536-024-00213-y" target="_blank" rel="noreferrer">Jewsbury, Jia y Gonzalez (2024)</a>, abierto y en inglés. Reúne los errores más comunes al usarlos.

## Explícalo sin mirar
1. Por qué cada estudiante trae varios puntajes.
1. Qué se daña al promediarlos por estudiante.
1. De dónde salen las tres partes del error.
1. Por qué no se entregan como notas.
:::modelo Qué se daña al promediarlos por estudiante.
Al promediar, cada estudiante se acerca al centro. El promedio del grupo sale bien. La dispersión sale menor, y con ella los porcentajes en los niveles más bajos y más altos. También desaparece la parte del error que viene de no conocer a cada estudiante.
- El promedio general no cambia.
- La desviación y los niveles sí.
- El error sale más chico de lo que es.
falta | Decir que un valor plausible es más exacto que el promedio para un estudiante. No lo es: sirve para describir al grupo.
:::
