---
en: misclassification bias, Rogan-Gladen estimator
simbolos: ["p", "q", "\\hat p", "\\text{Se}", "\\text{Sp}", "J"]
alias: [error de clasificación, corregir un porcentaje, Rogan-Gladen, prevalencia aparente, misclassification, apparent prevalence]
preguntas: ["El programa se equivoca: ¿cómo corrijo el porcentaje?", "¿Un 90 % de acierto alcanza?", "¿Los errores se compensan solos?"]
respuesta: "Un clasificador que se equivoca mueve el porcentaje, y con más casos no se arregla. Si se sabe cuánto falla con los sí y con los no, se puede corregir."
formula: |
  $$\n{1}{\hat p}=\frac{\n{2}{q}-\n{3}{(1-\text{Sp})}}{\text{Se}+\text{Sp}-1}$$
  1 arriba | porcentaje corregido
  2 arriba | lo que marcó el programa
  3 arriba | los falsos sí
  lee | pe corregida es cu menos los falsos positivos, dividido entre la sensibilidad más la especificidad menos uno.
figura: corregir-clasificacion
calculadora: corregir-clasificacion
apuesta:
  p: "Solo el 2 % de las respuestas habla de violencia. Un programa acierta en 90 de cada 100, tanto si hablan de eso como si no. ¿Qué porcentaje va a marcar?"
  o: ["Cerca de 12 %", "Cerca de 2 %", "Entre 1 y 3 %"]
  x: "Se equivoca en 1 de cada 10 de las que no hablan de violencia, que son casi todas. Eso solo ya suma 9.8 puntos."
confunde:
  - [clasificacion, "Ahí se mide cuánto acierta el programa con cada caso. Aquí importa el porcentaje total, que puede salir bien con muchos errores o mal con pocos."]
  - [codificacion-automatica, "Las dos corrigen el porcentaje. Esta usa la sensibilidad y la especificidad, que pueden venir de otro estudio. La otra suma la diferencia entre la persona y el modelo en una parte sorteada de las mismas respuestas."]
---
## Notación
Cuatro respuestas, una por casa. Las casas 1 y 2 hablan de seguridad. Las casas 3 y 4, no. El programa marcó solo la casa 1.
- $p$ | **El porcentaje real** que habla de seguridad. Es lo que se busca. | $0.5$
- $q$ | **El porcentaje que marcó el programa.** | $0.25$
- $\text{Se}$ | **La sensibilidad:** de las que sí hablan, cuántas marcó. | $1/2$
- $\text{Sp}$ | **La especificidad:** de las que no hablan, cuántas dejó sin marcar. | $2/2$
- $J$ | **Lo que distingue el programa:** $J=\text{Se}+\text{Sp}-1$. Vale 1 si es perfecto y 0 si marca al azar. | $0.5$
- $\hat p$ | **El porcentaje corregido.** | $0.5$
- $p_A,\ p_B,\ q_A,\ q_B$ | **Lo real y lo marcado** en dos grupos, A y B, que se comparan en (c). |

### Símbolos de fichas anteriores
- $n$ | **Cuántas respuestas** clasificó el programa. | $4$

## Definición y supuestos
El **sesgo de clasificación** es la diferencia entre lo que marca el programa y lo real, $q-p$. No baja con más respuestas: un programa que falla igual con 1000 y con un millón deja el mismo sesgo.

Se supone que:
1. **La sensibilidad y la especificidad son las mismas** en la muestra donde se midieron y en la que se corrige.
1. Son iguales en los grupos que se comparan. Esto solo hace falta en (c).
1. El programa distingue algo: $J>0$.

Vale igual para una prueba rápida de laboratorio, una pregunta que la gente contesta mal o una persona que codifica.

## Teorema
### a. Lo que marca el programa
:::anota
$$q=\n{1}{p\,\text{Se}}+\n{2}{(1-p)(1-\text{Sp})}$$
1 abajo | los sí que encontró
2 arriba | los no que marcó por error
:::
### b. Lo real a partir de lo marcado
:::anota
$$p=\frac{q-(1-\text{Sp})}{\n{1}{J}}$$
1 abajo | cuánto distingue el programa
:::
Sin corregir, $q=p$ solo en un caso: cuando los sí que se perdieron son tantos como los no que se colaron.
### c. La diferencia entre dos grupos se achica
:::anota
$$q_A-q_B=\n{1}{J}\,(p_A-p_B)$$
1 abajo | menor que 1: la diferencia se ve más chica
:::

## Demostración
**El plan.** En (a) se separan las respuestas marcadas en las que lo merecían y las que no. En (b) se despeja $p$. En (c) se resta la misma fórmula para dos grupos y lo que no depende del grupo se va.

### 1. Dos maneras de quedar marcada
Una respuesta marcada habla del tema o no habla. Las que hablan son una parte $p$, y de esas se marca $\text{Se}$. Las que no hablan son $1-p$, y de esas se marca por error $1-\text{Sp}$. Se suman. **Queda probado (a).**
:::usa condicional
La parte de un total que cumple dos cosas es la parte que cumple la primera por la parte de esas que cumple la segunda.
:::
:::casas
$0.5\cdot0.5+0.5\cdot0=0.25$: una casa de cuatro, la que se marcó.
:::
### 2. Juntar lo que lleva p
Se abre el segundo producto y se ordena:
:::anota
$$q=\n{1}{(1-\text{Sp})}+p\,(\n{2}{\text{Se}+\text{Sp}-1})$$
1 abajo | lo marcado aunque nadie hable del tema
2 arriba | es $J$
:::

Es una recta. Empieza en $1-\text{Sp}$ y sube $J$ por cada unidad de $p$.
:::casas
$q=0+0.5\,p$. Con $p=0.5$ da $0.25$.
:::
### 3. Despejar
Se resta $1-\text{Sp}$ a los dos lados y se divide entre $J$, que no es cero. **Queda probado (b).**

Para que $q=p$, lo que falta y lo que sobra tienen que ser iguales: $p(1-\text{Se})=(1-p)(1-\text{Sp})$.
:::casas
$(0.25-0)/0.5=0.5$. Es el porcentaje real, aunque el programa se equivocó con la casa 2.
:::
### 4. Restar dos grupos
Los dos grupos tienen la misma recta, con el mismo comienzo:
:::anota
$$q_A-q_B=\n{1}{(1-\text{Sp})-(1-\text{Sp})}+J\,p_A-J\,p_B$$
1 arriba | se va al restar
:::

Queda $J(p_A-p_B)$. **Queda probado (c).**
:::cuenta Con dos distritos
Si $p_A=0.5$, $p_B=0.1$ y $J=0.5$, la diferencia real es de 40 puntos y la que se ve, de 20.
:::

## Un ejemplo resuelto
Un programa clasificó 2000 respuestas y marcó "seguridad" en el 20 %. En otras 400, elegidas al azar y leídas por una persona, 100 hablaban de seguridad y 300 no. El programa marcó 80 de las 100 y 30 de las 300. Son datos inventados.
:::anota
$$\text{Se}=\frac{80}{100}=0.80\qquad\text{Sp}=\frac{270}{300}=0.90\qquad J=\n{1}{0.70}$$
1 abajo | 0.80 + 0.90 menos 1
:::
:::anota
$$\hat p=\frac{0.20-\n{1}{0.10}}{0.70}=\n{2}{0.143}$$
1 arriba | marcadas por error
2 abajo | y no 20 %
:::

**El margen** tiene tres partes: la muestra, y no conocer bien $\text{Se}$ ni $\text{Sp}$. Sale con el [[delta|método delta]]:
:::anota
$$V(\hat p)\approx\frac{1}{J^2}\Bigl[\n{1}{\frac{q(1-q)}{2000}}+\hat p^2\,\frac{\text{Se}(1-\text{Se})}{100}+\n{2}{(1-\hat p)^2\,\frac{\text{Sp}(1-\text{Sp})}{300}}\Bigr]$$
1 arriba | las respuestas clasificadas
2 abajo | la que más pesa
:::

El error estándar es 2.6 puntos y el margen, 5.1. Si se tomaran $\text{Se}$ y $\text{Sp}$ como exactas, el margen saldría 2.5, la mitad. **Conviene leer más respuestas a mano, no clasificar más con el programa.**

## Problemas
### Porcentaje corregido
Un programa marca el 35 % de las respuestas. Su sensibilidad es 0.90 y su especificidad, 0.80. ¿Cuál es el porcentaje corregido?
:::respuesta 21.4 % 0.1
Correcto.
:::
:::si 15
Restaste los falsos sí. Falta dividir entre 0.70.
:::
:::si 31.5
Multiplicaste por la sensibilidad. Eso no quita los marcados por error.
:::
:::pista
$(0.35-0.20)/(0.90+0.80-1)$.
:::
:::solución
$0.15/0.70=0.214$. El 35 % estaba inflado en casi 14 puntos.
:::
### Tema raro
El 2 % de las respuestas habla de violencia. El programa tiene sensibilidad y especificidad de 0.90. ¿Qué porcentaje marca?
:::respuesta 11.6 % 0.05
Correcto. Casi seis veces lo real, con 90 % de acierto.
:::
:::si 1.8
Esas son las que encontró bien. Faltan las marcadas por error entre el 98 % restante.
:::
:::pista
$0.02\cdot0.90+0.98\cdot0.10$.
:::
:::solución
$0.018+0.098=0.116$.
:::
### Diferencia entre dos grupos
El programa marca el 42 % en las mujeres y el 28 % en los hombres. Con los dos acierta igual, con sensibilidad 0.90 y especificidad 0.80. ¿Cuál es la diferencia corregida?
:::respuesta 20 puntos 0.05
Correcto.
:::
:::si 14
Esa es la diferencia que se ve. Los errores la achican.
:::
:::si 9.8
Multiplicaste por 0.70. Hay que dividir: lo real es más grande que lo que se ve.
:::
:::pista
$J=0.70$.
:::
:::solución
$14/0.70=20$ puntos.
:::
### Jóvenes y mayores
Los jóvenes usan jerga y el programa encuentra la mitad de sus quejas. En los mayores encuentra el 90 %. Sale que los mayores se quejan más. ¿Qué se puede decir?
:::opciones
- Nada hasta medir el acierto por separado en cada grupo :: Correcto. Si se quejan igual, el programa ya mostraría a los mayores casi con el doble.
- Que los mayores se quejan más, porque el error solo achica las diferencias :: Eso pide que el acierto sea el mismo en los dos grupos. Aquí no lo es.
- Que los errores se compensan con muestras grandes :: Más respuestas repiten el mismo error.
:::
:::pista
¿Qué supuesto de (c) falla?
:::
:::solución
Se corrige cada grupo con su propia sensibilidad y especificidad, y después se restan.
:::
### Cuándo se compensan
Demuestra que $q=p$ exactamente cuando $p(1-\text{Se})=(1-p)(1-\text{Sp})$, y encuentra ese $p$ si $\text{Se}=0.80$ y $\text{Sp}=0.90$.
:::pista
Parte de (a) y escribe $p\,\text{Se}$ como $p-p(1-\text{Se})$.
:::
:::solución
De (a), $q=p-p(1-\text{Se})+(1-p)(1-\text{Sp})$. Entonces $q-p$ es lo que se coló menos lo que se perdió, y es cero solo si son iguales. Con los datos, $0.20\,p=0.10\,(1-p)$, de donde $p=0.10/0.30=0.333$. Solo si la tercera parte habla del tema el programa da el porcentaje correcto.
:::

## Cuándo no vale
- **Si el resultado sale negativo o pasa de 100 %,** la sensibilidad o la especificidad no son las de esta muestra, o hay muy pocos casos. No se recorta sin decirlo.
- **Si las respuestas leídas a mano no se eligieron al azar,** la corrección puede empeorar el número.
- **Con $J$ chico** se divide entre casi nada y el margen se dispara.
- **Con pocos casos raros,** el margen de esta ficha queda corto. Hay intervalos mejores, entre ellos uno bayesiano.
- **La lectura humana también falla.** Aquí se toma como verdad.

## En R
```r
q <- .20; Se <- 80 / 100; Sp <- 270 / 300; J <- Se + Sp - 1; p <- (q - (1 - Sp)) / J
v <- c(q * (1 - q) / 2000, p^2 * Se * (1 - Se) / 100, (1 - p)^2 * Sp * (1 - Sp) / 300) / J^2
round(100 * c(p, 1.96 * sqrt(sum(v)), 1.96 * sqrt(v[1])), 1)             # 14.3, 5.1 y 2.5
```

## Para el informe
"El programa marcó el 20 % de las respuestas. Con 400 leídas a mano se estimó cuánto se equivoca. El porcentaje corregido es 14 %, con un margen de ±5 puntos."

## Dónde leerlo
<a href="https://link.springer.com/article/10.1186/s12889-020-09177-4" target="_blank" rel="noreferrer">Un artículo de BMC Public Health</a>, en inglés, compara esta corrección con otras para pruebas de laboratorio y explica cuándo sale un porcentaje imposible. La fórmula se conoce por Rogan y Gladen, que la publicaron en 1978.

## Explícalo sin mirar
1. Por qué un programa con 90 % de acierto puede dar un porcentaje muy equivocado.
1. Qué hace cada parte de la corrección.
1. Qué les pasa a las diferencias entre grupos y cuándo no.
1. Qué conviene hacer con más presupuesto.
:::modelo Por qué un programa con 90 % de acierto puede dar un porcentaje muy equivocado.
Porque se equivoca con los sí y con los no, y esos errores no se compensan solos. Si el tema es raro, casi todas las respuestas son no. Un error de 1 de cada 10 entre tantas suma muchos falsos sí, más que los sí verdaderos. Clasificar más respuestas repite el mismo error.
- Hay falsos sí y falsos no.
- Con un tema raro, los falsos sí dominan.
- Más casos no lo corrigen.
falta | Decir que los errores se cancelan en promedio.
:::
