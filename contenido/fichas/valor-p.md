---
en: p-value and permutation test
simbolos: [p, "p-value"]
alias: [p valor, pvalue, significativo, significancia estadística, significación, prueba de hipótesis, hipótesis nula, prueba de permutación, randomization inference, "0.05", "p < 0.05", "* ** ***", asterisco, null hypothesis, H0]
preguntas: ["¿Mi resultado pudo salir por casualidad?", "¿Qué significa el asterisco de la tabla?", "¿Qué significa p menor que 0.05?"]
respuesta: "Es qué tan seguido saldría una diferencia como la tuya, o mayor, si el programa no hubiera hecho nada."
formula: |
  $$p=\frac{{\n{1}{\text{repartos con diferencia igual o mayor}}}}{\n{2}{\text{repartos posibles}}}$$
  1 arriba | las veces que la casualidad sola llega igual de lejos
  2 abajo | todas las maneras de repartir el programa
  lee | los repartos con una diferencia igual o mayor que la tuya, divididos entre todos los repartos posibles.
figura: baraja
apuesta:
  p: "Seis hogares, tres con programa. Los tres con programa gastan más que todos los demás. ¿Puede salir p menor que 0.05, contando los dos lados?"
  o: ["No, con seis hogares es imposible", "Sí, es el resultado más extremo que hay", "Depende de cuántos soles gasten de más"]
  x: "Hay 20 maneras de repartir seis hogares en dos grupos de tres, y dos de ellas son igual de extremas. Lo más chico que puede salir es 2/20 = 0.10."
confunde:
  - [condicional, "**\"Con un p de 0.03, hay 3 % de probabilidad de que el programa no funcione.\"** Es falso. El valor p se calcula suponiendo que no funciona, así que no mide qué tan probable es eso. Dice qué tan seguido saldría, en ese caso, una diferencia como la tuya o mayor."]
  - [lista-valores, "El valor p prueba un solo valor, el cero. El intervalo los prueba todos."]
---
## Notación
Se sorteó un programa entre cuatro casas y les tocó a A y B. Gastan 5 y 6; C y D, que no lo recibieron, 6 y 8.
:::anota
$$\n{1}{\frac{5+6}2}-\n{2}{\frac{6+8}2}=\n{3}{-1.5}$$
1 arriba | los que recibieron
2 abajo | los que no
3 arriba | lo que mides
:::
- $Z$ | **El reparto que salió:** quién recibió el programa. | A y B
- $Y_i$ | **El gasto que viste** en cada casa. | $5,6,6,8$
- $T(Z)$ | **Lo que mides con ese reparto,** aquí la diferencia de promedios. | $5.5-7=-1.5$
- $H_0$ | **La hipótesis nula** (*null hypothesis*), la que pones a prueba: el programa no cambió el gasto de nadie. | cada casa gastaría lo mismo
- $M$ | **Cuántos repartos eran posibles.** | $\binom42=6$
- $\alpha$ | **El corte** que eliges antes de mirar, casi siempre 0.05. |
- $z$ | **Un reparto cualquiera** de los que pudieron salir. En esta ficha no es un número de errores estándar. | A y C
- $p$ | **El valor p.** | $\tfrac46$
- $m$ | **Cuántas casas hay en cada grupo,** si son iguales. | $2$
- $k$ | **Cuántos repartos quedan bajo el corte.** Solo aparece en la demostración. |

## Definición y supuestos
El **valor p** es la parte de los repartos posibles en que la diferencia es al menos tan grande como la que viste, hacia cualquiera de los dos lados:
:::anota
$$p=\frac{\#\{z:\;\n{1}{|T(z)|\ge|T(Z)|}\}}{\n{2}{M}}$$
1 arriba | los repartos que llegan tan lejos como el tuyo, o más
2 abajo | todos los repartos posibles
lee | de todos los repartos que pudieron salir, qué parte da una diferencia así de grande.
:::
Se supone que:
1. Las etiquetas se repartieron por sorteo y todos los repartos eran igual de probables.
1. Bajo $H_0$, el gasto de cada casa sería el mismo con la otra etiqueta. Por eso se puede calcular $T(z)$ para repartos que no ocurrieron.

No hace falta que los datos tengan forma de campana ni que la muestra sea grande.

## Teorema
### a. Cálculo exacto por conteo
Si $H_0$ es cierta, conoces $T(z)$ para los $M$ repartos, y cada uno tenía probabilidad $1/M$.
### b. Límite de las falsas alarmas
Si $H_0$ es cierta, para cualquier corte $\alpha$
:::anota
$$P(\n{1}{p\le\alpha})\le\n{2}{\alpha}$$
1 arriba | suena la alarma
2 abajo | con corte de 0.05, como mucho 5 de cada 100
:::
### c. Valor p mínimo
Con dos grupos de $m$ casas y contando los dos lados,
:::anota
$$p\ge\frac{{\n{1}{2}}}{\n{2}{\binom{2m}m}}$$
1 arriba | tu reparto y su espejo
2 abajo | las maneras de elegir a la mitad de las casas
:::

## Demostración
**El plan.** Quieres saber qué tan seguido sale un p chico cuando el programa no hizo nada. En ese caso cada casa habría gastado lo mismo con cualquier reparto, y todos los repartos eran igual de probables. Entonces basta contar cuántos tienen un p chico. (c) cuenta los que nunca faltan: el tuyo y su espejo.

### 1. Tabla completa bajo $H_0$
Del capítulo 3: cada casa tiene dos gastos posibles y solo ves uno. $H_0$ dice que los dos son iguales. Entonces el que no viste es igual al que viste, y la tabla queda completa.

Con la tabla completa puedes calcular la diferencia que habría salido con cualquier reparto. El sorteo hizo que todos fueran igual de probables. **Queda probado (a).**
:::usa contrafactual ficha
El dato que falta se puede completar solo porque supones que no hubo efecto.
:::
:::cuenta En las cuatro casas
Los seis repartos dan $-1.5,-1.5,0.5,-0.5,1.5,1.5$. Cuatro llegan a 1.5 o más, así que $p=4/6\approx0.67$. Una diferencia así es lo normal.
:::
### 2. Orden de los repartos
Ordena los $M$ repartos del más extremo al menos extremo, según $|T|$. El valor p de un reparto cuenta cuántos hay al menos tan extremos como él, dividido entre $M$.

Junta los repartos con $p\le\alpha$ y llama $k$ a cuántos son. Toma el menos extremo de ellos, $z^*$. Los $k$ son al menos tan extremos como $z^*$, así que
:::anota
$$\n{1}{k}\le M\cdot p(z^*)\le \n{2}{M\alpha}$$
1 arriba | los repartos que hacen sonar la alarma
2 abajo | con corte de 0.05, 5 de cada 100 repartos
:::
:::cuenta Un corte de 0.70
De los seis repartos, cuatro tienen $p=0.67$ y dos tienen $p=1$. Quedan $k=4$ bajo el corte, y $4\le6\cdot0.70=4.2$.
:::
:::nota Empates
Los empates solo agregan repartos a la cuenta de $z^*$. La desigualdad se mantiene.
:::
### 3. Del conteo a la probabilidad
Todos los repartos eran igual de probables. La probabilidad de que salga uno de esos $k$ es
:::anota
$$P(p\le\alpha)=\n{1}{\frac kM}\le\n{2}{\alpha}$$
1 arriba | los que suenan, entre todos
2 abajo | el corte que elegiste
:::
**Queda probado (b).** Si usas 0.05 y el programa no hace nada, darás una falsa alarma en 5 de cada 100 estudios como mucho.
:::cuenta El mismo corte
Uno de esos cuatro sale con probabilidad $4/6=0.67$, que no pasa de 0.70.
:::
### 4. Valor mínimo
Con grupos iguales, cada reparto tiene su espejo: intercambia las dos etiquetas de todos y la diferencia cambia solo de signo. Los dos son igual de extremos. Entonces siempre hay al menos dos repartos tan extremos como el tuyo, entre los $\binom{2m}m$ posibles. **Queda probado (c).**
:::usa contar-muestras
$\binom{2m}m$ cuenta las maneras de elegir a los $m$ que llevan la etiqueta.
:::
:::cuenta Tamaño necesario
Con 3 y 3, $2/20=0.10$. Con 4 y 4, $2/70\approx0.029$. Con menos de cuatro por grupo no se llega a 0.05.
:::

## Un ejemplo resuelto
Ocho hogares, cuatro con programa por sorteo.
- Sin programa: 10, 12, 13 y 17. Promedio 13.
- Con programa: 15, 18, 19 y 20. Promedio 18.

La diferencia es 5. De los 70 repartos posibles, cuatro dan 5 o más hacia algún lado:
:::anota
$$p=\frac{{\n{1}{4}}}{\n{2}{70}}\approx0.057$$
1 arriba | repartos con 5 soles o más de diferencia
2 abajo | maneras de repartir el programa entre ocho hogares
:::
La prueba t con los mismos datos da 0.034. No coinciden porque la t aproxima la cuenta de repartos con una campana, y con ocho hogares la aproximación todavía es poco precisa. Con más casos los dos valores se acercan.
:::nota Muchos repartos posibles
Con 50 y 50 hay más de $10^{28}$ repartos y no se pueden recorrer. Se baraja 10 000 veces y se reporta $(1+\text{extremas})/(1+10\,000)$. El 1 es el reparto que te tocó. Así nunca sale $p=0$, que es imposible.
:::

## Problemas
### Valor p mínimo con diez casas
Repartes un programa entre diez casas, cinco y cinco. ¿Cuál es el valor p más chico que puede salir, a dos lados?
:::respuesta 0.00794 0.0001
Correcto: 2/252.
:::
:::si 0.00397
Contaste un solo lado. El reparto espejo es igual de extremo.
:::
:::si 0.2
Dividiste 2 entre 10 casas. Hay que contar repartos, no casas.
:::
:::pista
¿De cuántas maneras se eligen 5 de 10?
:::
:::solución
:::anota
$$\frac{\n{1}{2}}{\n{2}{252}}\approx0.0079$$
1 arriba | el más extremo y su espejo
2 abajo | maneras de elegir 5 casas de 10
:::
:::
### Valor p con 10 000 barajadas
Barajaste 10 000 veces y 560 diferencias fueron tan extremas como la tuya. ¿Qué valor p reportas?
:::respuesta 0.0561 0.00005
Correcto: 561/10 001.
:::
:::si 0.056
Falta contar tu propio reparto, arriba y abajo. Aquí casi no cambia. Con 0 extremas, evita decir que p es 0.
:::
:::pista
Tu resultado también es uno de los repartos posibles.
:::
:::solución
:::anota
$$\frac{\n{1}{1}+560}{\n{2}{1}+10\,000}\approx0.0561$$
1 arriba | tu propio reparto
2 abajo | que también es uno de los posibles
:::
:::
### Interpretación de un valor p de 0.03
La diferencia entre dos grupos sale con p = 0.03. ¿Qué puedes afirmar?
:::opciones
- Si no hubiera diferencia, algo así o más extremo saldría 3 de cada 100 veces :: Correcto. Es una frase sobre los datos, suponiendo que no hay diferencia.
- Hay 3 % de probabilidad de que no haya diferencia :: Eso es la condicional al revés. Para decirlo necesitas también qué tan creíble era antes.
- La diferencia es grande :: El valor p mezcla tamaño y cantidad de casos. Con mucha gente, una diferencia minúscula da un p muy chico.
:::
:::pista
¿Qué va a la derecha de la barra: los datos o la hipótesis?
:::
:::solución
La primera. Es $P(\text{datos así de extremos}\mid H_0)$.
:::
### Valor p en caras seguidas
¿Cuántas caras seguidas son tan raras como un p de 0.05? Usa $p=(1/2)^s$.
:::respuesta 4.32 0.03
Correcto: apenas más raro que sacar cuatro caras seguidas.
:::
:::si 20
Eso es 1/0.05. Falta preguntar cuántas veces hay que partir en dos para llegar ahí.
:::
:::pista
$s=\log_2(1/0.05)$.
:::
:::solución
Se busca $s$ en $(1/2)^s=0.05$. Es lo mismo que $2^s=20$, y $s=\log_220\approx4.32$. Un p de 0.01 equivale a 6.6 caras.
:::
### Sorteo por manzanas
Un programa se sorteó entre 6 manzanas, 3 y 3, con 50 hogares en cada una. Alguien baraja los 300 hogares y obtiene p = 0.001. Explica qué está mal y cuál es el p más chico posible.
:::pista
¿Qué repartos eran posibles con ese sorteo?
:::
:::solución
Nunca pudo pasar que dos hogares de la misma manzana quedaran en grupos distintos. Hay que barajar lo que se sorteó, que son manzanas. Hay $\binom63=20$ repartos, y el mínimo es $2/20=0.10$. Por muchos hogares que tenga cada manzana, este estudio no puede dar menos.
:::

## Cuándo no vale
- **Si no hubo sorteo.** Puedes barajar igual, pero un p chico solo dice que los grupos son distintos. No dice que el programa sea la causa.
- **Si barajas otra cosa que lo que se sorteó.** Con un sorteo por manzanas se barajan manzanas.
- **Un p chico puede venir de otro supuesto que no se cumple:** datos mal cargados, gente que se fue o una muestra mal sacada. La prueba depende de todos los supuestos a la vez.
- **Si elegiste qué comparar después de mirar:** ve [[muchas|comparaciones múltiples]].
- **Para apoyar que no hay diferencia.** El valor p solo mide lo raro del resultado si no la hubiera. El [[factor-bayes|factor de Bayes]] compara las dos hipótesis.
- **Dos valores p no se comparan entre sí:** [[significativo-no]].

## En R
```r
sin <- c(10, 12, 13, 17); con <- c(15, 18, 19, 20)
todos <- c(sin, con); obs <- mean(con) - mean(sin)
dif <- combn(8, 4, function(i) mean(todos[i]) - mean(todos[-i]))
mean(abs(dif) >= abs(obs) - 1e-9)           # 0.057
t.test(con, sin, var.equal = TRUE)$p.value  # 0.034
```

## Para el informe
"Los hogares con programa gastaron 5 soles más (prueba de permutación exacta, p = 0.057). Con ocho hogares, el estudio solo puede detectar diferencias muy grandes."

## Dónde leerlo
- Cobb (2007), <i lang="en">The Introductory Statistics Course: A Ptolemaic Curriculum?</i>, propone empezar por barajar, como aquí.
- Greenland y otros (2016) reúnen 25 malas lecturas del valor p, con su corrección: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4877414" target="_blank" rel="noreferrer">el artículo es libre</a>.

## Explícalo sin mirar
1. Por qué se puede saber lo que habría gastado una casa con la otra etiqueta.
1. Por qué las falsas alarmas no pasan de $\alpha$.
1. Qué no dice un p de 0.03.
1. Por qué con seis casas no se puede llegar a 0.05.
