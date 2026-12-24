---
en: Neyman-Pearson lemma, most powerful test
simbolos: ["L(θ₁)/L(θ₀)"]
alias: [lema de neyman-pearson, neyman pearson, prueba más potente, most powerful test, región de rechazo, mejor prueba, región crítica]
preguntas: ["¿Cuál es la mejor prueba posible?", "¿Por qué se rechaza en las colas?"]
respuesta: "Entre las pruebas con las mismas falsas alarmas, detecta más la que rechaza cuando la otra hipótesis explica mucho mejor los datos."
formula: |
  $$\frac{\n{1}{L(\theta_1)}}{\n{2}{L(\theta_0)}}\ge\n{3}{k}$$
  1 arriba | qué tan bien explica los datos la otra hipótesis
  2 abajo | qué tan bien los explica la primera
  3 arriba | el corte: desde aquí rechazas
  lee | rechaza cuando la otra hipótesis explica los datos al menos $k$ veces mejor.
figura: np
confunde:
  - [poder, "**\"La mejor prueba es la que tiene menos falsas alarmas.\"** Es falso. Una prueba que nunca rechaza no tiene ninguna, y tampoco detecta nada. Primero se fijan las falsas alarmas y luego se busca la que más detecta. La otra ficha calcula cuánto detecta una prueba ya elegida."]
---
## La idea
Hay dos explicaciones, $\theta_0$ y $\theta_1$. Tienes que decidir con qué resultados rechazas la primera. Cada resultado que agregas a la zona de rechazo:
- **cuesta** su probabilidad según $\theta_0$: falsas alarmas,
- **rinde** su probabilidad según $\theta_1$: poder.

Tienes un presupuesto de falsas alarmas, por ejemplo 5 %. Conviene empezar por los resultados que más rinden por cada unidad que cuestan. Esa relación es la **razón de verosimilitud**.

Con 9 síes de 10, si la primera hipótesis es 50 % y la otra, 70 %:
:::anota
$$\frac{\n{1}{0.1211}}{\n{2}{0.00977}}\approx\n{3}{12.4}$$
1 arriba | cada cuánto sale con 70 %: lo que rinde
2 abajo | cada cuánto sale con 50 %: lo que cuesta
3 arriba | veces más creíble con 70 %
:::

**Lema de Neyman y Pearson.** Rechazar cuando $L(\theta_1)/L(\theta_0)\ge k$ da más poder que cualquier otra regla con las mismas falsas alarmas, o menos.

## Demostración
**El plan.** Hay demasiadas reglas posibles para compararlas una por una. Se toma una cualquiera y se quita lo que comparte con la del lema. En lo que queda, los resultados del lema rinden al menos $k$ por cada falsa alarma, y los de la otra, menos de $k$.

Llama $A$ a la zona del lema y $B$ a otra cualquiera, que no tenga más falsas alarmas. Quita lo que comparten. Queda:
- **Solo en $A$:** ahí cada resultado cumple $f_1\ge k\,f_0$. Al sumar, $P_1(\text{solo }A)\ge k\,P_0(\text{solo }A)$.
- **Solo en $B$:** ahí $f_1<k\,f_0$. Al sumar, $P_1(\text{solo }B)\le k\,P_0(\text{solo }B)$.

Como $B$ no tiene más falsas alarmas, $P_0(\text{solo }B)\le P_0(\text{solo }A)$. Entonces
:::anota
$$\n{1}{P_1(\text{solo }B)}\le k\,\n{2}{P_0(\text{solo }B)}\le k\,\n{3}{P_0(\text{solo }A)}\le\n{4}{P_1(\text{solo }A)}$$
1 arriba | lo que detecta $B$ por su cuenta
2 abajo | lo que le cuesta
3 arriba | lo que le cuesta a $A$, que gasta igual o más
4 abajo | lo que detecta $A$ por su cuenta
lee | con el mismo gasto en falsas alarmas, $A$ detecta igual o más.
:::
Al devolver lo que comparten, el poder de $A$ es igual o mayor. **Queda probado.**
:::usa poder ficha
El poder es la probabilidad de rechazar cuando la otra hipótesis es cierta.
:::
:::nota Relación con el reparto de la muestra
Repartir bien es gastar primero donde cada unidad rinde más. Pasa con el reparto de una muestra y con el de las falsas alarmas.
:::

## Un ejemplo resuelto
Entrevistas a 10 personas. La hipótesis es que 50 % conoce un programa. La otra, que es 70 %. ¿Con cuántos síes rechazas?

| Síes | Según 50 % | Según 70 % | Rinde por unidad |
|---|---|---|---|
| 10 | 0.001 | 0.028 | 28.9 |
| 9 | 0.010 | 0.121 | 12.4 |
| 8 | 0.044 | 0.233 | 5.3 |
| 7 | 0.117 | 0.267 | 2.3 |

La razón crece con los síes. Por eso se rechaza de arriba hacia abajo.
- **Con 8 o más:** falsas alarmas de 5.5 % y poder de 38 %.
- **Con 2 o menos:** las mismas falsas alarmas y un poder de 0.2 %.

:::anota
$$\n{1}{0.028}+\n{2}{0.121}+\n{3}{0.233}=0.38$$
1 arriba | 10 síes
2 abajo | 9 síes
3 arriba | 8 síes: la suma es el poder
:::

Con 10 personas, ni la mejor prueba detecta mucho. El lema dice cuál es la mejor, aunque su poder sea bajo.

## Problemas
### Poder con 9 o 10 síes
Con el mismo ejemplo, rechazas solo con 9 o 10 síes. ¿Cuál es el poder?
:::respuesta 0.149
Correcto. Las falsas alarmas bajan a 1.1 %.
:::
:::si 0.011
Esas son las falsas alarmas.
:::
:::pista
El poder se calcula con la segunda explicación, la de 70 %. Suma los resultados que caen en la zona de rechazo.
:::
:::pista
$0.121+0.028$.
:::
:::solución
Si la proporción es 70 %, 9 síes de 10 salen con probabilidad 0.121, y 10 de 10, con 0.028. El poder es la suma: 0.149.
:::
### Rendimiento de un resultado
Un resultado tiene probabilidad de 0.02 según la primera hipótesis y de 0.10 según la otra. ¿Cuánto rinde por unidad?
:::respuesta 5
Correcto.
:::
:::si 0.08
Es una división, no una resta.
:::
:::pista
Lo que rinde entre lo que cuesta.
:::
:::solución
:::anota
$$\frac{\n{1}{0.10}}{\n{2}{0.02}}=5$$
1 arriba | poder que ganas
2 abajo | falsas alarmas que gastas
:::
:::
### Una cola o dos colas
La otra hipótesis pasa de 70 % a "distinto de 50 %". ¿Hay una prueba que sea la mejor contra todo?
:::opciones
- No :: Correcto. Contra 70 % conviene la cola de arriba, y contra 30 %, la de abajo. Repartir en las dos colas es un acuerdo razonable.
- Sí, la de dos colas :: Pierde poder contra 70 % frente a la de una cola.
- Sí, la de una cola :: Contra 30 % casi no detecta nada.
:::
:::pista
Compara el poder contra 70 % y contra 30 %.
:::
:::solución
No hay.
:::

## Cuándo no vale
- **Compara dos valores concretos.** Se extiende a "mayor que" cuando la misma cola sirve para todos, como aquí.
- **Con resultados que se cuentan,** las falsas alarmas no caen justo en 5 %.
- **La mejor prueba de una mala muestra** sigue heredando su sesgo.

## En R
```r
k <- 0:10
razon <- dbinom(k, 10, 0.7) / dbinom(k, 10, 0.5)
round(razon, 2)                                  # crece con k
sum(dbinom(8:10, 10, 0.5))                       # 0.055
sum(dbinom(8:10, 10, 0.7))                       # 0.383
```

## Dónde leerlo
<a href="https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials" target="_blank" rel="noreferrer">MIT, curso 18.05</a>, en inglés, las clases de pruebas de hipótesis.
