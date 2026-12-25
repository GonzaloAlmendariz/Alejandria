---
en: total survey error
simbolos: [TSE]
alias: [error total de encuesta, undercoverage, subcobertura, error no muestral, errores no muestrales, error de cobertura, error de medición, error de marco, total survey error, calidad de una encuesta, varianza del encuestador]
preguntas: ["¿Qué errores tiene una encuesta además del muestreo?", "¿En qué gasto primero para mejorar mi encuesta?"]
respuesta: "Es la suma de todo lo que separa tu número del valor real: a quién no tenías en la lista, quién salió, quién no contestó y qué entendió."
formula: |
  $$\n{1}{\bar y_{\text{final}}}-\n{2}{\theta}=\n{3}{\sum_k}\n{4}{e_k}$$
  1 arriba | el número de tu informe
  2 abajo | el valor real, que nadie ve
  3 arriba | suma paso por paso
  4 abajo | lo que se movió el número en el paso $k$
  lee | lo que te equivocas es la suma de lo que se corrió en cada paso.
figura: error-total
apuesta:
  p: "Tu encuesta tiene un margen de ±3 puntos. ¿Qué incluye ese margen?"
  o: [Solo el azar del sorteo, Todos los errores posibles, El sorteo y la falta de respuesta]
  x: "Quien no estaba en la lista, quien no abrió y quien entendió otra cosa no aparecen en la fórmula."
confunde:
  - [sesgo-varianza, "**\"El ±3 cubre todos los errores de la encuesta.\"** Es falso: solo cubre el azar del sorteo. La lista, la falta de respuesta y la pregunta agregan los suyos. La otra ficha separa el error en dos tipos, y este mapa, por el lugar donde nace."]
---
## Notación
Una encuesta estima qué parte de los adultos trabaja. El valor real es 60 %.
:::anota
$$\n{1}{\hat\theta}_{\n{2}{3}}$$
1 arriba | el sombrero avisa: salió de algunas personas, no de todas
2 abajo | el paso: el tercero, quienes contestaron
:::

- $\theta$ | **El valor real** en la población que te interesa. | $60$
- $\theta_1$ | **El valor entre quienes están en tu lista.** | $62$
- $\hat\theta_2$ | **El valor entre los sorteados,** contesten o no. | $61$
- $\hat\theta_3$ | **El valor entre quienes contestaron.** | $57$
- $\hat\theta_4$ | **Lo que contestaron,** en lugar de la verdad. | $54$
- $\hat\theta_5$ | **El resultado final,** ya ponderado. | $57$
- $e_k$ | **Cada paso:** la diferencia entre un valor y el anterior. | $2,-1,-4,-3,3$
- $m,\;\rho_e$ | **Entrevistas por encuestador** y correlación entre las respuestas que recoge uno mismo. |
- $k$ | **El número del paso,** de 1 a 5. | $3$: quién contestó

### Símbolos de fichas anteriores
- $\bar y,\;n$ | **El promedio de las respuestas y cuántas son.** |
- $\sigma^2$ | **La varianza de las respuestas** de una persona a otra. |

## Definición y supuestos
El error de una encuesta nace en cinco lugares:

1. **Cobertura.** La lista no tiene a todos.
1. **Muestreo.** Salieron unos y no otros.
1. **No respuesta.** Algunos no contestan.
1. **Medición.** La pregunta, el encuestador o la memoria cambian la respuesta.
1. **Ajuste.** Ponderar y calibrar corrige una parte, y a veces agrega error.

Hay un sexto que no cabe en la resta: que la pregunta mida otra cosa. De eso trata [[validez|la validez]].

Para (b) se supone que los errores de distintos pasos son independientes. Para (c), que cada encuestador hace $m$ entrevistas repartidas al azar, y que las respuestas que recoge tienen correlación $\rho_e$.

## Teorema
### a. Los errores se suman con signo
:::anota
$$\hat\theta_5-\theta=\n{1}{e_1}+\n{2}{e_2}+\n{3}{e_3}+\n{4}{e_4+e_5}$$
1 abajo | quién no estaba en la lista
2 arriba | a quién le tocó
3 abajo | quién no contestó
4 arriba | qué dijo, y qué hicieron los pesos
:::

### b. El error cuadrático medio
:::anota
$$\begin{aligned}\text{ECM}&=\Bigl(\n{1}{\sum_k\operatorname{sesgo}_k}\Bigr)^2\\[4pt]&\quad+\n{2}{\sum_kV(e_k)}\end{aligned}$$
1 arriba | sesgos: se suman con signo y se pueden compensar
2 abajo | varianzas: siempre suman, nunca se compensan
:::

### c. Los encuestadores son conglomerados
:::anota
$$V(\bar y)=\n{1}{\frac{\sigma^2}n}\,[1+\n{2}{(m-1)}\;\n{3}{\rho_e}]$$
1 arriba | lo que tendrías si nadie se pareciera
2 abajo | las otras entrevistas del mismo encuestador
3 arriba | cuánto se parecen entre sí
:::

## Demostración
**El plan.** Hay cinco errores y solo se ve el resultado final. Se ponen en fila, de modo que cada uno empiece donde terminó el anterior, y al sumarlos casi todo se cancela. Con esa suma, el error cuadrático medio y el efecto del encuestador salen de reglas que ya conoces.

### 1. Los pasos intermedios se cancelan
Cada paso empieza donde terminó el anterior. Mira los dos primeros:
:::anota
$$\begin{aligned}e_1+e_2&=(\n{1}{\theta_1}-\theta)+(\hat\theta_2-\n{2}{\theta_1})\\[6pt]&=\n{3}{\hat\theta_2-\theta}\end{aligned}$$
1 arriba | entra en un paso
2 arriba | y sale en el siguiente
3 abajo | quedan la última parada y la primera
:::

Con los cinco pasos quedan $\hat\theta_5$ y $\theta$. **Queda probado (a).**
:::cuenta En el ejemplo
$2-1-4-3+3=-3$, y $57-60=-3$.
:::
### 2. Sesgo y varianza de la suma
:::anota
$$\text{ECM}=\n{1}{\Bigl(E\sum_ke_k\Bigr)^2}+\n{2}{V\Bigl(\sum_ke_k\Bigr)}$$
1 arriba | el promedio de una suma es la suma de los sesgos
2 abajo | pasos independientes: es la suma de las varianzas
:::

**Queda probado (b).**
:::usa sesgo-varianza a
$\text{ECM}=V+\operatorname{sesgo}^2$.
:::
:::cuenta Dos sesgos y el azar
Con sesgos de 3 y 2 puntos y un error estándar de 1.5: $(3+2)^2+1.5^2=27.25$. La raíz es 5.22 puntos.
:::
:::nota Los sesgos se pueden compensar
Uno de 4 y otro de −4 dan cero. Si arreglas solo uno, tu resultado empeora. Por eso hay que mirar todos antes de tocar uno.
:::
### 3. Correlación dentro del encuestador
Dos respuestas recogidas por la misma persona tienen correlación $\rho_e$, por el tono, la manera de repreguntar o lo que inspira. Es la misma situación de los vecinos de una manzana, con $m$ en lugar de $b$. **Queda probado (c).**
:::usa deff b
$1+(b-1)\rho$ sale de contar las parejas que se parecen.
:::
:::cuenta 40 entrevistas por persona
Con $\rho_e=0.03$: $1+39\cdot0.03=2.17$. Las 2000 entrevistas equivalen a $2000/2.17=922$.
:::

## Un ejemplo resuelto
**Prioridad del gasto.** Una encuesta tiene, en puntos, un error estándar de 1.5, un sesgo de no respuesta de 3 y uno de medición de 2, los dos hacia arriba.

:::anota
$$\sqrt{(\n{1}{3}+\n{2}{2})^2+\n{3}{1.5^2}}=\n{4}{5.22}$$
1 arriba | falta de respuesta
2 abajo | medición: va al mismo lado, así que se suma
3 arriba | el azar del sorteo
4 abajo | la raíz del ECM, en puntos
:::

| Mejora | Raíz del ECM |
|---|---|
| Duplicar la muestra | 5.11 |
| Volver a tocar la puerta y bajar ese sesgo a 1 | 3.35 |
| Probar la pregunta y bajar ese sesgo a 0.5 | 3.81 |

Con lo que cuesta duplicar la muestra se puede hacer cualquiera de las otras dos, y a veces las dos.

## Problemas
### Entrevistas por encuestador
Veinte encuestadores hacen 60 entrevistas cada uno. La correlación entre las respuestas que recoge un mismo encuestador es 0.03. ¿Cuántas entrevistas valen las 1200?
:::respuesta 433 2
Correcto. Con cuarenta encuestadores de 30, valdrían 642.
:::
:::si 1164 vecinos
No basta con descontar un 3 %. Cada respuesta se parece a otras 59.
:::
:::pista
$1+59\cdot0.03$.
:::
:::solución
:::anota
$$\frac{\n{1}{1200}}{1+\n{2}{59}\cdot\n{3}{0.03}}=\frac{1200}{2.77}\approx433$$
1 arriba | las que hiciste
2 abajo | las otras 59 del mismo encuestador
3 abajo | cuánto se parecen
:::
:::
### Sesgos que se compensan
Los sesgos son $+4$ por no respuesta y $-3$ por medición, con error estándar de 1. Arreglas por completo la medición. ¿Cuál es ahora la raíz del ECM?
:::respuesta 4.12 0.03
Correcto. Antes era 1.41: mejoraste una parte y empeoró el total.
:::
:::si 1.41
Ese es el de antes, cuando los sesgos se compensaban.
:::
:::si 5
Los sesgos se suman con su signo, y la varianza se suma al cuadrado.
:::
:::pista
Sin la medición queda un solo sesgo. Combínalo con el error estándar como los dos lados de un triángulo recto.
:::
:::pista
$\sqrt{4^2+1^2}$.
:::
:::solución
$\sqrt{17}=4.12$. Conviene arreglar las dos fuentes de sesgo.
:::
### Una lista desactualizada
La lista de teléfonos no incluye a quienes cambiaron de número este año. ¿Qué error produce?
:::opciones
- De cobertura :: Correcto. No tenían ninguna posibilidad de salir.
- De no respuesta :: Sería si los hubieras llamado y no contestaran.
- De muestreo :: Ese nace del azar entre quienes sí están en la lista.
:::
:::pista
¿Pudieron salir sorteados?
:::
:::solución
De cobertura.
:::
### Ahorro propio y de la familia
Preguntas "¿usted y su familia ahorran?" y unos contestan por ellos y otros por el hogar. ¿Qué error es?
:::opciones
- De medición :: Correcto. La pregunta junta dos cosas. Dos personas en la misma situación contestan distinto.
- De ajuste :: Los pesos no pueden saber qué entendió cada quien.
- De cobertura :: Las personas estaban en la lista.
:::
:::pista
¿Está el problema en a quién preguntas o en qué preguntas?
:::
:::solución
De medición. Se arregla con dos preguntas y se descubre con una prueba piloto.
:::
### Errores de una encuesta propia
Haz la lista de los cinco errores para una encuesta en la que trabajaste. Para cada uno, escribe hacia qué lado crees que sesga y qué dato externo lo mostraría.
:::pista
Empieza por la lista de donde salió la gente.
:::
:::solución
No hay una respuesta única. Una buena respuesta tiene signo ("sesga hacia arriba, porque...") y una comparación posible: un censo, un registro administrativo, una submuestra con otro cuestionario o un segundo encuestador.
:::

## Cuándo no vale
- **La suma con signo es exacta, pero los tamaños casi nunca se conocen.** El mapa sirve para decidir dónde mirar.
- **Los errores no siempre son independientes.** Quien cuesta más conseguir suele contestar con menos cuidado.
- **No dice nada de costo ni de tiempo,** que también son parte de la calidad.
- **Cada error tiene su control:** la lista, en [[marco|marco muestral]]; las preguntas, en [[cognitiva|entrevista cognitiva]]; el campo, en [[supervision|supervisión y revisitas]].

## En R
```r
total <- function(sesgos, se) sqrt(sum(sesgos)^2 + sum(se^2))
total(c(3, 2), 1.5)               # 5.22
total(c(3, 2), 1.5 / sqrt(2))     # 5.11
total(c(1, 2), 1.5)               # 3.35

n <- 1200; m <- 60; n / (1 + (m - 1) * 0.03)   # 433
```

## Para el informe
:::anota
"El margen de error publicado {1:corresponde solo al muestreo}. En el anexo se describen {2:la cobertura del marco, la tasa de respuesta, la prueba del cuestionario y la supervisión de campo}."
1 arriba | uno de los cinco lugares
2 abajo | los otros, contados con palabras
:::

## Dónde leerlo
@lohr(16.1), @lohr(16.2) y @lohr(16.3) recorren cobertura, falta de respuesta y medición. @lohr(16.5) las junta. @lohr(1.4) y @lohr(1.6) presentan la medición y los errores que no son de muestreo.

## Explícalo sin mirar
1. Los cinco lugares donde nace el error.
1. Por qué arreglar un solo error puede empeorar el resultado.
1. Por qué conviene tener más encuestadores con menos entrevistas.
1. Qué parte del error publica una ficha técnica.
