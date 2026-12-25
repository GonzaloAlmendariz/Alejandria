---
en: saturation, qualitative sample size
simbolos: ["p_j", n, c, J, r]
alias: [saturación, saturación de temas, saturación teórica, tamaño de muestra cualitativa, número de entrevistas en profundidad, information power, data saturation]
preguntas: ["¿Cuántas entrevistas en profundidad hacen falta?", "¿Cuándo dejo de entrevistar?", "¿Cómo justifico 20 entrevistas?"]
respuesta: "Es el punto en que las entrevistas nuevas ya casi no traen temas nuevos. Se comprueba durante el campo, por separado en cada grupo de personas."
formula: |
  $$P(\text{ver el tema})=1-\n{1}{(1-\n{2}{p})}^{\n{3}{n}}$$
  1 abajo | que una persona no lo mencione
  2 arriba | qué parte de la gente lo mencionaría
  3 arriba | cuántas entrevistas haces
  lee | uno menos la probabilidad de que nadie, en todas las entrevistas, mencione el tema.
figura: saturacion
apuesta:
  p: "Un tema lo mencionaría 1 de cada 10 personas. Haces 12 entrevistas. ¿Qué probabilidad hay de que aparezca?"
  o: ["Cerca de 7 de cada 10", "Casi segura", "1 de cada 10"]
  x: "Doce veces seguidas alguien puede no mencionarlo: 0.9 multiplicado doce veces da 0.28."
confunde:
  - [cuanta-gente, "**\"Con 12 entrevistas ya hay saturación.\"** Es falso como regla para todos los casos. Depende de qué tan parecidas sean las personas y de qué tan raros sean los temas que te importan. La otra ficha calcula cuánta gente hace falta para un porcentaje con su margen. Esta busca no dejar temas sin ver."]
---
## Notación
Son las cuatro casas del capítulo 1. Les preguntas por qué no van al centro de salud. La espera la mencionan las cuatro, el costo dos y la distancia una.

- $J$ | **Cuántos temas** existen en ese grupo, los conozcas o no. | 3
- $p_j$ | **Qué parte de la gente** mencionaría el tema $j$ si la entrevistas. | $1,\ \tfrac12,\ \tfrac14$
- $n$ | **Cuántas entrevistas** haces. | 2
- $c$ | **La probabilidad de ver un tema** con la que te conformas. | 0.90
- $r$ | **La tanda:** cuántas entrevistas seguidas miras para decidir si paras. | 1

:::anota
$$p_3=\n{1}{\tfrac14}:\quad\text{la distancia la menciona}\ \n{2}{1}\ \text{de 4}$$
1 arriba | qué tan común es el tema
2 abajo | un tema raro puede ser el que explica todo
:::

## Definición y supuestos
Hay **saturación** cuando una tanda de entrevistas nuevas trae muy pocos temas que no estaban. Para que dos personas la midan igual hacen falta tres números, elegidos antes de empezar:

1. **La base:** las primeras entrevistas, por ejemplo 4. Se cuentan sus temas.
2. **La tanda:** las siguientes 2 o 3. Se cuentan solo los temas nuevos.
3. **El umbral:** se para cuando los nuevos son, por ejemplo, 5 % o menos de los de la base.

La cuenta de probabilidades de esta ficha supone que:

1. Cada entrevista es independiente de las demás.
2. Las personas se eligen sin saber qué dirán.
3. La entrevista da oportunidad de mencionar el tema.

## Teorema
### a. Probabilidad de ver un tema
:::anota
$$P(\text{ver el tema }j)=1-\n{1}{(1-p_j)^n}$$
1 arriba | que falte en todas
:::
### b. Entrevistas necesarias
:::anota
$$n\ge\frac{\ln(\n{1}{1-c})}{\ln(1-\n{2}{p_j})}$$
1 arriba | el riesgo que aceptas de no verlo
2 abajo | el tema más raro que te importa
:::
### c. Temas que esperas haber visto
:::anota
$$\n{1}{\sum_{j=1}^{J}}\left[1-(1-p_j)^n\right]$$
1 abajo | se suma sobre todos los temas
:::
### d. Temas nuevos que esperas en la siguiente tanda
:::anota
$$\sum_{j}\n{1}{(1-p_j)^n}\left[1-\n{2}{(1-p_j)^r}\right]$$
1 abajo | que hasta ahora no haya salido
2 arriba | y que salga en las $r$ que siguen
:::

## Demostración
**El plan.** Es difícil contar de cuántas maneras puede aparecer un tema. Es fácil calcular que no aparezca nunca. Con esa cuenta salen las cuatro partes, porque el total de temas vistos es una suma de temas uno por uno.

### 1. Un tema que no aparece
Cada persona no menciona el tema con probabilidad $1-p_j$. Como las entrevistas son independientes, que ninguna de las $n$ lo mencione tiene probabilidad $(1-p_j)^n$. Verlo al menos una vez es lo contrario. **Queda probado (a).**
:::usa independencia
Si dos hechos son independientes, la probabilidad de que ocurran los dos es el producto.
:::
:::cuenta En las cuatro casas
La distancia, con dos entrevistas que pueden repetir casa: $1-0.75^2=0.4375$.
:::
### 2. Cuántas hacen falta
Pides que $1-(1-p_j)^n\ge c$. Pasando de lado, $(1-p_j)^n\le 1-c$. Al tomar logaritmos queda $n\ln(1-p_j)\le\ln(1-c)$. El logaritmo de un número menor que uno es negativo, así que al dividir entre él la desigualdad cambia de sentido. **Queda probado (b).**
:::cuenta Para la distancia, con c = 0.90
$\ln(0.10)/\ln(0.75)=8.004$, así que hacen falta 9 entrevistas. Con 8 llegas a 0.8999.
:::
### 3. El total de temas
Para cada tema, anota 1 si apareció y 0 si no. El total de temas vistos es la suma de esos unos. El promedio de cada uno es su probabilidad, la de (a). **Queda probado (c).** No hace falta que un tema sea independiente de otro.
:::usa esperanza
El promedio de una suma es la suma de los promedios, aunque los sumandos estén relacionados.
:::
:::cuenta En las cuatro casas
Con dos entrevistas: $1+0.75+0.4375=2.1875$ temas de 3.
:::
### 4. Los que faltan por salir
Un tema es nuevo en la tanda si faltó en las $n$ primeras y sale en alguna de las $r$ siguientes. Son entrevistas distintas, así que las dos probabilidades se multiplican. Se suma sobre los temas. **Queda probado (d).**
:::cuenta La tercera entrevista
$0+0.25\cdot0.5+0.5625\cdot0.25=0.2656$. Se espera un cuarto de tema nuevo, y todavía falta ver, en promedio, 0.81.
:::

## Un ejemplo resuelto
Son datos inventados. Entrevistas a madres de un distrito y decides antes: base de 4, tandas de 2 y umbral de 5 %.

- Las cuatro primeras dejan **25 temas**.
- La quinta y la sexta agregan 4: $4/25=16$ %. Sigues.
- La séptima y la octava agregan 1:
:::anota
$$\frac{\n{1}{1}}{\n{2}{25}}=\n{3}{4\,\%}$$
1 arriba | temas nuevos en la tanda
2 abajo | siempre los de la base
3 arriba | menos de 5: puedes parar
:::

**Qué no viste.** Con 8 entrevistas, un tema que menciona la mitad de las madres ya salió casi con seguridad (99.6 %). Uno que menciona una de cada diez salió con probabilidad $1-0.9^8=57$ %. Si ese tema es una situación grave, no basta: hay que buscar a esas madres a propósito.

**Para verlo 9 de cada 10 veces** harían falta $\ln(0.10)/\ln(0.90)=21.9$, o sea 22 entrevistas.

## Problemas
### Un tema poco común
El 15 % de los usuarios mencionaría un maltrato. Haces 10 entrevistas. ¿Con qué probabilidad aparece el tema al menos una vez, en %?
:::respuesta 80.3 %
Correcto. Uno de cada cinco estudios como este no lo vería.
:::
:::si 150
Sumaste 15 % diez veces. Una probabilidad no pasa de 100 %.
:::
:::si 19.7
Esa es la probabilidad de no verlo.
:::
:::pista
¿Con qué probabilidad no lo menciona ninguno de los diez?
:::
:::solución
$$1-0.85^{10}=1-0.197=0.803$$
:::
### Entrevistas para un tema raro
Quieres ver con probabilidad de 95 % un tema que menciona 1 de cada 10 personas. ¿Cuántas entrevistas necesitas como mínimo?
:::respuesta 29 0.4
Correcto.
:::
:::si 10
Diez es cuántas haces, en promedio, hasta que sale por primera vez. Con 10 lo verías solo el 65 % de las veces.
:::
:::si 22
Ese número es para 90 %.
:::
:::pista
$\ln(0.05)=-3.00$ y $\ln(0.90)=-0.105$.
:::
:::solución
$$\frac{\ln(0.05)}{\ln(0.90)}=28.4$$
Se redondea hacia arriba: 29.
:::
### Decisión de parar
La base tuvo 30 temas. La primera tanda agregó 3 y la segunda, 3 más. El umbral es 5 %. ¿Qué porcentaje de temas nuevos trajo la segunda tanda?
:::respuesta 10 %
Correcto. Pasa de 5 %, así que se sigue.
:::
:::si 9.1
Dividiste entre 33, los temas acumulados. En este método se divide siempre entre los de la base.
:::
:::si 20
Sumaste las dos tandas. Se mira solo la última.
:::
:::pista
¿Cuál es el denominador, desde el inicio hasta el final?
:::
:::solución
$$3/30=10\,\%$$
:::
### Grupos distintos
Hiciste 14 entrevistas: 12 a coordinadoras del programa y 2 a usuarias. Las últimas 4, todas a coordinadoras, no trajeron nada nuevo. ¿Qué concluyes?
:::opciones
- Que ya no salen temas nuevos entre las coordinadoras, y con las usuarias recién se empieza :: Correcto. La saturación se revisa en cada grupo.
- Que el estudio llegó a la saturación :: Las usuarias pueden tener temas que ninguna coordinadora va a mencionar.
- Que el programa no tiene más problemas :: Dejar de escuchar temas nuevos solo dice algo de las personas que entrevistaste y de lo que preguntaste.
:::
:::pista
¿Quiénes son las últimas cuatro?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Las $p_j$ no se conocen.** La cuenta sirve para planear y para saber qué se te puede escapar. No demuestra que ya lo viste todo.
- **Una tanda sin temas nuevos no garantiza que no falten.** Los raros tardan en salir, y puedes pasar varias entrevistas sin ninguno.
- **Un guion cerrado se satura rápido:** si preguntas siempre lo mismo, siempre contestan lo mismo.
- **Oír un tema no es entenderlo.** Para comprender cómo funciona suelen hacer falta más entrevistas que para nombrarlo.
- **No todos aceptan esta cuenta.** Hay investigadores para quienes un tema se construye al analizar y no espera a ser encontrado. En ese caso el número se justifica por la profundidad que pide la pregunta.

## En R
```r
ver <- function(p, n) 1 - (1 - p)^n
round(ver(c(.5, .2, .1), 8), 3)                   # 0.996 0.832 0.570
ceiling(log(1 - .90) / log(1 - .10))              # 22
ceiling(log(1 - .95) / log(1 - .10))              # 29
p <- c(1, 1/2, 1/4)                               # tres temas en las cuatro casas
c(vistos = sum(ver(p, 2)), nuevos = round(sum((1 - p)^2 * p), 4))   # 2.1875 0.2656
```

## Para el informe
:::anota
"Se hicieron 18 entrevistas, {1:9 a usuarias y 9 a personal}. En cada grupo, las tres últimas agregaron {2:menos de 5 % de temas nuevos respecto de las cuatro primeras}."
1 arriba | la cuenta va por grupo
2 abajo | base, tanda y umbral
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7200005" target="_blank" rel="noreferrer">Guest, Namey y Chen (2020)</a>, abierto y en inglés. De ahí sale el método de base, tanda y umbral. Lo probaron con tres estudios: con 5 % de umbral bastaron entre 6 y 12 entrevistas, más la tanda, y a esa altura habían salido entre 62 y 82 % de todos los temas.
- <a href="https://pubmed.ncbi.nlm.nih.gov/34785096/" target="_blank" rel="noreferrer">Una revisión de 2022 en Social Science & Medicine</a> juntó los estudios que lo midieron: entre 9 y 17 entrevistas, o entre 4 y 8 grupos focales, en poblaciones parecidas y con objetivos precisos. Leí solo el resumen.
- <a href="https://eprints.whiterose.ac.uk/id/eprint/83194/" target="_blank" rel="noreferrer">Emmel (2015)</a>, en inglés. Critica que se calcule el tamaño contando temas.

## Explícalo sin mirar
1. Qué es la saturación y qué tres números la miden.
1. Por qué los temas raros necesitan más entrevistas.
1. Qué puede faltar aunque la última tanda no traiga nada nuevo.
1. Por qué se revisa en cada grupo.
:::modelo Qué puede faltar aunque la última tanda no traiga nada nuevo.
Pueden faltar los temas que menciona poca gente. Si uno de cada diez lo diría, ocho entrevistas no lo muestran casi la mitad de las veces. También falta lo que el guion no dio ocasión de decir y lo que viven personas que no fueron entrevistadas.
- Los temas raros tardan en salir.
- El guion limita lo que se escucha.
- Otro grupo puede tener otros temas.
falta | Decir que un tema raro puede ser el más importante. En ese caso se busca a propósito a quienes lo viven.
:::
