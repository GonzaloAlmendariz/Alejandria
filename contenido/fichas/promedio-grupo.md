---
en: conditional expectation
simbolos: ["E[Y|X]", "E(Y|G)"]
alias: [esperanza condicional, promedio condicional, esperanza total, ley de esperanzas iteradas, promedio ponderado, paradoja de Simpson, law of iterated expectations]
preguntas: ["¿Por qué el promedio general no es el promedio de los promedios?", "¿Qué pasa si entrevisté de más en un distrito?"]
respuesta: "Es el promedio calculado solo con un grupo. Si juntas los de todos los grupos con su peso, vuelves al total."
formula: 'E(Y)=\sum_g P(G=g)\,E(Y\mid G=g)'
figura: promedios-peso
apuesta:
  p: "Un aula de 30 alumnos promedia 14 y otra de 10 promedia 18. ¿Cuál es el promedio de los 40?"
  o: ["15", "16", "Falta saber la nota de cada uno"]
  x: "Cada aula cuenta según su tamaño: (30 × 14 + 10 × 18)/40 = 15. El 16 trata a las dos como si fueran iguales."
confunde:
  - [esperanza, "La esperanza es un número. El promedio por grupo cambia según el grupo, y por eso puede ser una variable."]
  - [peso-idea, "Aquí el peso es de un grupo entero. Allí, de cada persona."]
---
## Notación
En la última columna, el pueblo de cuatro casas se divide en dos barrios: abajo A y B, que gastan 2 y 4; arriba C y D, que gastan 6 y 8. Sorteas una sola casa.
- $Y$ | **Lo que mides.** | el gasto de la casa que salga
- $G$ | **El grupo al que pertenece.** También es aleatorio: depende de quién salió. | abajo o arriba
- $P(G=g)$ | **El peso del grupo $g$.** Su parte de la población. | $\tfrac12$ y $\tfrac12$
- $E(Y\mid G=g)$ | **El promedio dentro del grupo $g$.** Es un número por grupo. | $3$ y $7$
- $E(Y\mid G)$ | **El promedio del grupo que toque.** Es una variable aleatoria: vale una cosa u otra según $G$. | $3$ o $7$

## Definición y supuestos
Se calcula como cualquier esperanza, pero con probabilidades condicionales:
$$E(Y\mid G=g)=\sum_yy\,P(Y=y\mid G=g)$$
Se supone que cada unidad está en un solo grupo, que entre todos los grupos cubren a la población y que ninguno está vacío.

La diferencia entre las dos últimas filas de la notación importa. Con la $g$ minúscula ya elegiste un grupo y tienes un número. Con la $G$ mayúscula todavía no sabes cuál tocó.
:::casas
$$E(Y\mid\text{abajo})=\tfrac12(2+4)=3$$
$$E(Y\mid\text{arriba})=\tfrac12(6+8)=7$$
:::

## Teorema
### a. Esperanza total
$$E\bigl[E(Y\mid G)\bigr]=E(Y)$$
### b. Lo que depende del grupo sale
$$E\bigl[h(G)\,Y\mid G\bigr]=h(G)\,E(Y\mid G)$$
### c. Lo que sobra no tiene que ver con el grupo
$$\operatorname{Cov}\bigl(Y-E(Y\mid G),\,h(G)\bigr)=0$$

## Demostración
### 1. Promediar los promedios
$E(Y\mid G)$ vale $E(Y\mid G=g)$ con probabilidad $P(G=g)$. Su esperanza es, entonces, la suma con pesos de la figura:
$$\begin{aligned}E\bigl[E(Y\mid G)\bigr]&=\sum_gP(G=g)\sum_yy\,P(Y=y\mid G=g)\\[6pt]&=\sum_yy\sum_gP(Y=y,\,G=g)\\[6pt]&=\sum_yy\,P(Y=y)=E(Y)\end{aligned}$$
En la segunda línea se cambió el orden de las sumas y se usó la regla del producto. En la tercera, la probabilidad total. **Queda probado (a).**
:::usa condicional
La regla del producto y la probabilidad total.
:::
:::casas
$$\tfrac12\cdot3+\tfrac12\cdot7=5$$
:::
### 2. Dentro de un grupo, lo del grupo es constante
Si ya sabes que $G=g$, entonces $h(G)$ vale $h(g)$, un número fijo. Sale de la esperanza:
$$E\bigl[h(G)Y\mid G=g\bigr]=h(g)\,E(Y\mid G=g)$$
Vale para todo $g$. **Queda probado (b).**
:::usa esperanza
Una constante sale de la esperanza.
:::
:::casas
Con $h=1$ abajo y $h=10$ arriba, dentro de arriba queda $10\cdot7=70$.
:::
### 3. Lo que sobra
Llama $R=Y-E(Y\mid G)$ a la distancia de cada unidad al promedio de su grupo. Dentro de cada grupo promedia cero, así que $E(R)=0$ por (a). Y con (b):
$$E\bigl[h(G)R\bigr]=E\bigl[h(G)\,E(R\mid G)\bigr]=0$$
La covarianza es $E[h(G)R]-E[h(G)]E(R)=0$. **Queda probado (c).** Al quitarle a cada quien el promedio de su grupo, ya no queda nada que el grupo pueda explicar.
:::usa covarianza
La covarianza es $E(XY)-E(X)E(Y)$.
:::
:::casas
$R$ vale $-1,1,-1$ y $1$. En cada barrio suma cero.
:::

## Un ejemplo resuelto
Los cuatro distritos de La Ciudad tienen el mismo tamaño y promedian 12.5, 17.1, 25.2 y 31.7 soles. Un equipo entrevista a 40, 40, 10 y 10 hogares porque los dos últimos quedan lejos. ¿Qué promedio espera, si no pondera?

**La ciudad:** cada distrito pesa un cuarto.
$$\tfrac14(12.5+17.1+25.2+31.7)\approx21.6$$
**La muestra:** los pesos son 0.4, 0.4, 0.1 y 0.1.
$$0.4\cdot12.5+0.4\cdot17.1+0.1\cdot25.2+0.1\cdot31.7\approx17.5$$
Se queda corto por 4 soles. No es mala suerte: está así desde el reparto, y con diez veces más entrevistas seguiría igual.
:::nota Cómo se arregla
Promedia dentro de cada distrito y júntalos con los pesos de la población. Es lo que hacen los [[estratos|estratos]].
:::

## Problemas
### El grupo que no te dieron
El gasto promedio de una región es 50. La zona rural, que tiene el 30 % de los hogares, promedia 36. ¿Cuánto promedia la zona urbana?
:::respuesta 56
Correcto.
:::
:::si 64
Supusiste que cada zona pesa la mitad.
:::
:::si 54.2
Intercambiaste los pesos: el 0.3 es de la zona rural.
:::
:::pista
$50=0.3\cdot36+0.7\cdot u$.
:::
:::solución
$u=(50-10.8)/0.7=56$.
:::
### Sube en cada sede y baja en total
En cada una de las dos sedes de un instituto, la nota promedio subió este año. El promedio del instituto bajó. ¿Puede ser?
:::opciones
- Sí, si ahora hay más alumnos en la sede de notas más bajas :: Correcto. Cambiaron los pesos, no solo los promedios. Es la paradoja de Simpson.
- No, si sube en las dos tiene que subir en total :: Eso solo vale si los pesos no cambian.
- Solo si hay un error en los datos :: No hace falta ningún error. Prueba con 50 y 50 alumnos un año, y 90 y 10 el siguiente.
:::
:::pista
En la fórmula de arriba hay dos cosas que pueden cambiar.
:::
:::solución
Un año: 50 alumnos promedian 10 y 50 promedian 16. Total, 13. Al siguiente: 90 promedian 11 y 10 promedian 17. Las dos sedes subieron 1 punto y el total bajó a 11.6.
:::
### De esperanzas a probabilidades
Usa (a) para volver a demostrar la probabilidad total: $P(A)=\sum_gP(G=g)P(A\mid G=g)$.
:::pista
Toma como $Y$ la indicadora de $A$.
:::
:::solución
Si $Y$ vale 1 cuando pasa $A$ y 0 si no, $E(Y)=P(A)$ y $E(Y\mid G=g)=P(A\mid G=g)$. Al ponerlo en (a) sale lo pedido.
:::
### Una suma de largo desconocido
Visitas viviendas elegidas al azar. El número de personas por vivienda, $M$, tiene esperanza 3.4. Cada persona gasta en promedio 12 soles, viva en una casa grande o chica. ¿Cuánto esperas que gaste una vivienda?
:::respuesta 40.8
Correcto.
:::
:::si 15.4
Sumaste. Son 3.4 personas de 12 soles cada una.
:::
:::pista
Condiciona al número de personas: si $M=m$, el gasto esperado es $12m$.
:::
:::solución
Sea $T$ el gasto de la vivienda. $E(T\mid M)=12M$, y por (a), $E(T)=12\,E(M)=40.8$. Si el gasto por persona dependiera del tamaño del hogar, la cuenta ya no valdría.
:::

## Cuándo no vale
- **Comparar promedios de grupos no es medir un efecto.** Los grupos pueden ser distintos desde antes: [[sesgo-seleccion|sesgo de selección]].
- **Un grupo sin entrevistas no tiene promedio que ponderar.** Hay que juntarlo con otro o decir que falta.

## En R
```r
gasto  <- c(2, 4, 6, 8)
barrio <- c("abajo", "abajo", "arriba", "arriba")
m <- tapply(gasto, barrio, mean)      # 3 y 7
sum(prop.table(table(barrio)) * m)    # 5
```

## Para el informe
"El promedio general pondera a cada distrito según sus hogares. Dentro de los distritos, el gasto va de 12.5 a 31.7 soles."

## De vuelta a Lohr
- @lohr(A.4): esperanza condicional.
- @lohr(3.2): la media con estratos, que es (a) con datos.

## Explícalo sin mirar
1. Cuándo el promedio de los promedios es el promedio general y cuándo no.
1. Qué diferencia hay entre $E(Y\mid G=g)$ y $E(Y\mid G)$.
1. Cómo puede subir cada grupo y bajar el total.
1. Qué le queda a cada unidad cuando le restas el promedio de su grupo.
