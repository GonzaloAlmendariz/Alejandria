---
en: intercoder agreement, Cohen's kappa
simbolos: ["κ", "pₒ", "pₑ"]
alias: [kappa, kappa de Cohen, acuerdo entre codificadores, acuerdo entre jueces, concordancia, confiabilidad entre evaluadores, inter-rater reliability, intercoder reliability, codificación de respuestas abiertas, doble codificación]
preguntas: ["¿Mis codificadores están de acuerdo?", "¿Por qué no basta con el porcentaje de acuerdo?", "¿Qué kappa es aceptable?"]
respuesta: "Es el acuerdo entre dos personas que clasifican lo mismo, descontando el que saldría por azar. Vale 1 si coinciden siempre y 0 si coinciden como al azar."
formula: |
  $$\kappa=\frac{\n{1}{p_o}-\n{2}{p_e}}{\n{3}{1-p_e}}$$
  1 arriba | en cuántas coinciden
  2 arriba | en cuántas coincidirían por azar
  3 abajo | lo máximo que se podía mejorar al azar
  lee | de todo lo que se podía mejorar al azar, qué parte lograron.
figura: kappa
apuesta:
  p: "Dos personas revisan 100 respuestas y marcan si mencionan corrupción. Coinciden en 90. Casi ninguna la menciona. ¿Qué tan bueno es el acuerdo?"
  o: [Puede ser casi igual al del azar, "Muy bueno, porque pasa de 80 %", "Bueno, pero falta llegar a 95 %"]
  x: "Si cada uno marca 5 de 100 sin mirar, igual coinciden en unas 90, casi todas en \"no\". El porcentaje de acuerdo es alto porque la categoría es rara."
confunde:
  - [fiabilidad, "**\"Coinciden en 90 %, así que la codificación es buena.\"** Es falso si casi todo cae en una categoría, porque el azar ya da un acuerdo alto. La fiabilidad de un índice compara preguntas que miden lo mismo. Aquí se comparan dos personas que clasifican lo mismo."]
---
## Notación
Una pregunta abierta: "¿Cuál es el principal problema de su barrio?". Dos personas leen las respuestas de las cuatro casas y marcan si hablan de seguridad. Ana marca sí, sí, no, no. Beto marca sí, no, no, no.

:::anota
$$\n{1}{p_o}=\frac{\n{2}{1}+\n{3}{2}}4=0.75$$
1 arriba | acuerdo observado
2 arriba | los dos dicen sí
3 abajo | los dos dicen no
:::

- $p_o$ | **El acuerdo observado,** la parte de los casos en que coinciden. | $0.75$
- $a_k,\;b_k$ | **La parte que cada persona pone en la categoría $k$.** Ana y Beto. | sí: $0.5$ y $0.25$
- $p_{kk}$ | **La parte que los dos ponen en la categoría $k$.** | sí: $0.25$
- $p_e$ | **El acuerdo esperado por azar,** si cada quien repartiera sus marcas sin leer. | $0.5$
- $\kappa$ | **Kappa.** | $0.5$
- $p$ | **La parte de "sí",** cuando es la misma para los dos. Solo aparece en (c). |

### Símbolos de fichas anteriores
- $n$ | **Cuántos casos clasificaron los dos.** | $4$
- $\operatorname{Cov},\;\operatorname{Corr}$ | **Covarianza y correlación** entre las marcas de los dos. |

## Definición y supuestos
:::anota
$$\n{1}{p_e}=\sum_k\n{2}{a_k}\,\n{3}{b_k}$$
1 abajo | acuerdo esperado por azar
2 arriba | lo que marca Ana en esa categoría
3 abajo | lo que marca Beto en la misma
lee | la suma, por categoría, de lo que marca una persona por lo que marca la otra.
:::

Se supone que:
1. Los dos clasifican los mismos casos, por separado y sin consultarse.
1. Las categorías no se pisan y cada caso va a una sola.
1. No hay una persona que tenga la respuesta correcta. Si la hay, se cuenta cuánto acierta la otra.
1. Las categorías no tienen orden. Si lo tienen, existe un kappa ponderado que castiga menos los desacuerdos cercanos.

## Teorema
### a. Acuerdo por azar
Si cada persona marca sin mirar, con sus proporciones $a_k$ y $b_k$, coinciden en promedio en
:::anota
$$p_e=\sum_k\n{1}{a_kb_k}$$
1 abajo | que los dos caigan en la misma categoría
:::
### b. Valores posibles
:::anota
$$\n{1}{-\frac{p_e}{1-p_e}}\le\kappa\le\n{2}{1}$$
1 abajo | cuando no coinciden nunca
2 arriba | solo si coinciden siempre
:::
Vale 0 cuando $p_o=p_e$.
### c. Efecto de una categoría rara
Con dos categorías y la misma proporción $p$ de "sí" para los dos,
:::anota
$$\kappa=\operatorname{Corr}=1-\frac{\n{1}{1-p_o}}{\n{2}{2p(1-p)}}$$
1 arriba | en cuántas no coinciden
2 abajo | chico cuando el sí es raro: agranda cada desacuerdo
:::

## Demostración
**El plan.** El azar se representa con dos personas que marcan sin mirar, así que sus marcas son independientes y las probabilidades se multiplican: eso da (a). En (b) se mira la fórmula en sus dos extremos. En (c) cada marca se vuelve un 1 o un 0, y kappa resulta ser la correlación entre las dos listas.

### 1. Marcas independientes
Si nadie mira el caso, que Ana marque $k$ no dice nada sobre Beto. La probabilidad de que los dos marquen $k$ es $a_kb_k$. Coincidir es que pase en alguna categoría, y como no pueden pasar dos a la vez, se suman. **Queda probado (a).**
:::usa independencia
Si dos cosas son independientes, la probabilidad de que ocurran juntas es el producto.
:::
:::cuenta En las cuatro casas
:::anota
$$p_e=\n{1}{0.5\cdot0.25}+\n{2}{0.5\cdot0.75}=0.5$$
1 arriba | los dos dicen sí
2 abajo | los dos dicen no
:::
$\kappa=(0.75-0.5)/(1-0.5)=0.5$.
:::
### 2. Los dos extremos
$\kappa$ sube en línea recta con $p_o$, porque $p_e$ está fijo. Lo más alto que puede ser $p_o$ es 1, y entonces $\kappa=(1-p_e)/(1-p_e)=1$. Lo más bajo es 0:
:::anota
$$\kappa=\frac{\n{1}{0}-p_e}{1-p_e}$$
1 arriba | no coinciden en ningún caso
:::
**Queda probado (b).**
:::cuenta En las cuatro casas
Con $p_e=0.5$, el mínimo sería $-0.5/0.5=-1$. Con categorías menos parejas, el mínimo queda más cerca de cero.
:::
### 3. Marcas como unos y ceros
Pon 1 al "sí" y 0 al "no". Cada lista tiene promedio $p$ y varianza $p(1-p)$. El producto de las dos marcas vale 1 solo cuando los dos dicen sí:
:::anota
$$\operatorname{Corr}=\frac{\n{1}{p_{11}}-\n{2}{p^2}}{\n{3}{p(1-p)}}$$
1 arriba | parte en que los dos dicen sí
2 abajo | lo que darían por azar
3 abajo | la varianza de cada lista
:::
:::usa covarianza a
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$.
:::
:::cuenta Con otras cuatro marcas
Ana: sí, sí, no, no. Beto: sí, no, sí, no. Entonces $p=0.5$ y $p_{11}=0.25$. La correlación es $(0.25-0.25)/0.25=0$: coinciden en la mitad de las casas, igual que dos monedas.
:::
### 4. La misma cantidad, escrita con el desacuerdo
Los dos dicen "sí" en una parte $p$ de los casos. Lo que uno marca y el otro no es $p-p_{11}$ para cada lado, así que el desacuerdo es $1-p_o=2(p-p_{11})$. Despeja $p_{11}$:
:::anota
$$\frac{\n{1}{p-\frac{1-p_o}2}-p^2}{p(1-p)}=\n{2}{1}-\frac{1-p_o}{2p(1-p)}$$
1 arriba | es $p_{11}$
2 abajo | porque $p-p^2=p(1-p)$
:::
Y como $p_e=p^2+(1-p)^2=1-2p(1-p)$, el lado derecho es $1-\frac{1-p_o}{1-p_e}=\frac{p_o-p_e}{1-p_e}$, que es $\kappa$. **Queda probado (c).**
:::cuenta Con esas cuatro marcas
$p_o=0.5$ y $2p(1-p)=0.5$. Queda $1-0.5/0.5=0$.
:::

## Un ejemplo resuelto
Dos codificadores clasifican las mismas 200 respuestas según si mencionan la seguridad.

| | Beto: sí | Beto: no | Total |
|:--|:--|:--|:--|
| Ana: sí | 40 | 10 | 50 |
| Ana: no | 20 | 130 | 150 |
| Total | 60 | 140 | 200 |

**Acuerdo observado:** $(40+130)/200=0.85$.
:::anota
$$p_e=\n{1}{0.25\cdot0.30}+\n{2}{0.75\cdot0.70}=0.60$$
1 arriba | sí: 50 de 200 por 60 de 200
2 abajo | no: 150 de 200 por 140 de 200
:::
:::anota
$$\kappa=\frac{0.85-0.60}{1-0.60}=\frac{\n{1}{0.25}}{\n{2}{0.40}}=\n{3}{0.625}$$
1 arriba | lo que mejoraron al azar
2 abajo | lo que se podía mejorar
3 arriba | moderado, aunque coincidan en 85 %
:::

**El error estándar** aproximado es $\sqrt{p_o(1-p_o)/n}\,/(1-p_e)=0.063$, así que el intervalo va de 0.50 a 0.75. Con menos de 30 casos comparados casi no informa.

**Qué hacer con un 0.625.** Los 30 desacuerdos se leen uno por uno. Beto marcó "sí" en 20 casos que Ana dejó en "no": falta una regla en el manual, por ejemplo si "falta alumbrado" cuenta como seguridad. Se corrige el manual y se repite con respuestas nuevas.

## Problemas
### Kappa de una tabla
Dos personas clasifican 100 casos. Coinciden en 80. Las dos ponen 50 casos en "sí" y 50 en "no". ¿Cuánto vale kappa?
:::respuesta 0.6
Correcto.
:::
:::si 0.8
Ese es el acuerdo observado. Falta descontar el azar.
:::
:::si 0.3
Restaste el azar y no dividiste entre lo que se podía mejorar.
:::
:::pista
Con mitad y mitad, el azar da un acuerdo de $0.5\cdot0.5+0.5\cdot0.5$.
:::
:::solución
:::anota
$$\frac{0.8-\n{1}{0.5}}{1-0.5}=0.6$$
1 arriba | acuerdo por azar con mitad y mitad
:::
:::
### Categoría rara
Dos personas marcan "corrupción" en 10 de 100 respuestas cada una, y coinciden en total en 90 de las 100. ¿Cuánto vale kappa?
:::respuesta 0.444 0.005
Correcto. Con el mismo 90 % de acuerdo y categorías parejas sería 0.8.
:::
:::si 0.9
Ese es el acuerdo observado.
:::
:::si 0.8
Ese sale si la mitad de las respuestas fuera "sí". Aquí es el 10 %.
:::
:::pista
$p_e=0.1^2+0.9^2$.
:::
:::solución
:::anota
$$\frac{0.90-\n{1}{0.82}}{1-0.82}=\frac{0.08}{0.18}=0.444$$
1 arriba | casi todo el acuerdo sale solo
:::
Los dos marcaron "sí" juntos en solo 5 casos.
:::
### Decisión después de la prueba
Un kappa de 0.45 en la prueba con 100 respuestas. Quedan 3000 por codificar. ¿Qué se hace?
:::opciones
- Revisar los desacuerdos, corregir el manual y volver a probar :: Correcto. El problema suele estar en reglas que faltan o categorías que se pisan.
- Que una tercera persona decida cada desacuerdo y seguir :: Arregla esos casos. En los 3000 que faltan, cada quien seguiría con su propia regla.
- Quedarse con la persona de más experiencia para todo :: Ya no se vería el desacuerdo, pero la regla seguiría sin estar clara.
:::
:::pista
¿Qué evita que el desacuerdo se repita en las 3000?
:::
:::solución
La primera.
:::
### Comparación entre dos preguntas
En la pregunta A, kappa es 0.70 con 30 % de "sí". En la B, 0.50 con 4 % de "sí". ¿Los codificadores trabajan peor en B?
:::opciones
- No se sabe, porque con categorías raras kappa baja :: Correcto. Conviene mirar también el acuerdo observado y la tabla completa.
- Sí, porque 0.50 es menor que 0.70 :: Con 4 % de "sí", unos pocos desacuerdos bajan mucho el kappa.
- No, trabajan igual, porque son las mismas personas :: Pueden hacerlo distinto en cada pregunta. El número solo no lo dice.
:::
:::pista
Mira el denominador de (c) cuando $p$ es chica.
:::
:::solución
La primera. Con $p=0.04$, $2p(1-p)=0.077$: cada punto de desacuerdo resta 13 puntos de kappa. Con $p=0.30$ resta 2.4.
:::

## Cuándo no vale
- **Las tablas de "bueno" y "regular" son convenciones.** La más citada llama sustancial a un kappa desde 0.61. Un artículo de 2012 pide 0.80 para llamarlo fuerte. Depende de para qué se usa el dato.
- **Con categorías raras o proporciones muy distintas** kappa puede ser bajo aunque casi siempre coincidan. Informa los dos números y la tabla.
- **Acuerdo no es acierto.** Dos personas mal capacitadas de la misma forma coinciden siempre.
- **Con más de dos personas o datos faltantes** se usan otras medidas, como el kappa de Fleiss o el alfa de Krippendorff.
- **Con tres personas o más,** o si alguna no marcó todo, se usa otra medida: [[acuerdo-varios]].
- **Dos personas pueden coincidir en el orden y no en la exigencia.** Con notas, eso se mide aparte: [[correctores]].

## En R
```r
t <- matrix(c(40, 20, 10, 130), 2)               # columnas: Beto
p <- t / sum(t)
po <- sum(diag(p)); pe <- sum(rowSums(p) * colSums(p))
k  <- (po - pe) / (1 - pe)
ee <- sqrt(po * (1 - po) / sum(t)) / (1 - pe)
round(c(acuerdo = po, azar = pe, kappa = k, li = k - 1.96 * ee, ls = k + 1.96 * ee), 3)
# 0.850 0.600 0.625 0.501 0.749
```

## Para el informe
:::anota
"Dos personas codificaron por separado {1:200 respuestas elegidas al azar}. Coincidieron en {2:85 % (kappa = 0.63; IC 95 %: 0.50 a 0.75)}. Los desacuerdos se discutieron y se precisó el manual."
1 arriba | no las primeras 200
2 abajo | los dos números juntos
:::

## Dónde leerlo
- @lohr(16.3) trata los errores de medición, que incluyen los de codificación.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3900052" target="_blank" rel="noreferrer">McHugh (2012)</a>, abierto y en inglés, compara el porcentaje de acuerdo con kappa y propone límites más exigentes.

## Explícalo sin mirar
1. Por qué un acuerdo de 90 % puede ser malo.
1. Qué significa un kappa de 0.
1. Por qué kappa baja cuando la categoría es rara.
1. Qué se hace con los desacuerdos.
:::modelo Por qué un acuerdo de 90 % puede ser malo.
Si casi ninguna respuesta habla del tema, dos personas que marcan "no" sin leer coinciden casi siempre. Ese acuerdo lo da la categoría y no su trabajo. Kappa pregunta cuánto mejoraron a ese azar.
- El azar ya da un acuerdo alto si una categoría domina.
- Kappa descuenta esa parte.
- Hay que mirar también en cuántos "sí" coincidieron.
falta | Decir solo que 90 % es poco. El problema es con qué se compara.
:::
