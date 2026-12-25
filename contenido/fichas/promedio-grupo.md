---
en: conditional expectation
simbolos: ["E[Y|X]", "E(Y|G)"]
alias: [esperanza condicional, promedio condicional, esperanza total, ley de esperanzas iteradas, promedio ponderado, paradoja de Simpson, law of iterated expectations]
preguntas: ["¿Por qué el promedio general no es el promedio de los promedios?", "¿Qué pasa si entrevisté de más en un distrito?"]
respuesta: "Es el promedio calculado solo con un grupo. Si juntas los de todos los grupos con su peso, vuelves al total."
formula: |
  $$\n{1}{E(Y)}=\sum_g \n{2}{P(G=g)}\,\n{3}{E(Y\mid G=g)}$$
  1 arriba | el promedio de todos
  2 abajo | qué parte de la gente está en el grupo
  3 arriba | el promedio de ese grupo
  lee | el promedio de cada grupo, multiplicado por su parte de la población, y todo sumado.
figura: promedios-peso
apuesta:
  p: "Un aula de 30 alumnos promedia 14 y otra de 10 promedia 18. ¿Cuál es el promedio de los 40?"
  o: ["15", "16", "Falta saber la nota de cada uno"]
  x: "Cada aula cuenta según su tamaño: (30 × 14 + 10 × 18)/40 = 15. El 16 trata a las dos como si fueran iguales."
confunde:
  - [peso-idea, "**\"El promedio de todos es el promedio de los promedios.\"** Es falso si los grupos tienen tamaños distintos. Cada uno cuenta según su tamaño. Aquí el peso es de un grupo entero. Allí, de cada persona."]
  - [esperanza, "La esperanza es un número. El promedio por grupo cambia según el grupo, y por eso puede ser una variable."]
---
## Notación
La barra se lee "dado". A la derecha va lo que ya sabes:
:::anota
$$E(\n{1}{Y}\mid\n{2}{G=\text{abajo}})=\n{3}{3}$$
1 arriba | lo que gasta la casa que salga
2 abajo | si te dicen que salió del barrio de abajo
3 arriba | el promedio de 2 y 4
:::

En la última columna, el pueblo de cuatro casas se divide en dos barrios: abajo A y B, que gastan 2 y 4; arriba C y D, que gastan 6 y 8. Sorteas una sola casa.
- $Y$ | **Lo que mides.** | el gasto de la casa que salga
- $G$ | **El grupo al que pertenece.** También es aleatorio: depende de quién salió. | abajo o arriba
- $P(G=g)$ | **El peso del grupo $g$.** Su parte de la población. | $\tfrac12$ y $\tfrac12$
- $E(Y\mid G=g)$ | **El promedio dentro del grupo $g$.** Es un número por grupo. | $3$ y $7$
- $E(Y\mid G)$ | **El promedio del grupo que toque.** Es una variable aleatoria: vale una cosa u otra según $G$. | $3$ o $7$
- $h(G)$ | **Un número que solo depende del grupo.** | $1$ abajo y $10$ arriba
- $R=Y-E(Y\mid G)$ | **El residuo:** la distancia de cada unidad al promedio de su grupo. | $-1,1,-1,1$
- $y$ | **Un valor posible de $Y$.** | $2,4,6$ u $8$

## Definición y supuestos
Se calcula como cualquier esperanza, pero con probabilidades condicionales:
:::anota
$$E(Y\mid G=g)=\sum_y\n{1}{y\,}{\n{2}{P(Y=y\mid G=g)}}$$
1 arriba | cada gasto posible
2 abajo | qué tan seguido sale en ese grupo
:::
Se supone que cada unidad está en un solo grupo, que entre todos los grupos cubren a la población y que ninguno está vacío.

La diferencia entre las dos últimas filas de la notación importa. Con la $g$ minúscula ya elegiste un grupo y tienes un número. Con la $G$ mayúscula todavía no sabes cuál tocó.
:::casas
$$E(Y\mid\text{abajo})=\tfrac12(2+4)=3$$
$$E(Y\mid\text{arriba})=\tfrac12(6+8)=7$$
:::

## Teorema
### a. Ley de la esperanza total
:::anota
$$E\bigl[\n{1}{E(Y\mid G)}\bigr]=\n{2}{E(Y)}$$
1 arriba | el promedio del grupo que toque
2 abajo | el de todos, sin grupos
:::
### b. Factor que depende del grupo
:::anota
$$\begin{aligned}&E\bigl[\n{1}{h(G)}\,Y\mid G\bigr]\\[4pt]&\quad=\n{2}{h(G)}\,E(Y\mid G)\end{aligned}$$
1 arriba | algo que solo depende del grupo
2 abajo | dentro del grupo no cambia: sale
:::
### c. Residuo sin relación con el grupo
:::anota
$$\operatorname{Cov}\bigl(\n{1}{Y-E(Y\mid G)},\,\n{2}{h(G)}\bigr)=0$$
1 arriba | cuánto te apartas de los tuyos
2 abajo | lo que depende del grupo
:::

## Demostración
**El plan.** Hay que pasar del promedio de cada grupo al de todos. Cada promedio se escribe como una suma de valores por probabilidades, y se cambia el orden de las sumas. Eso da (a). Dentro de un grupo, lo que depende solo del grupo es un número fijo, y de ahí salen (b) y (c).

### 1. Promedio de los promedios
$E(Y\mid G)$ vale $E(Y\mid G=g)$ con probabilidad $P(G=g)$. Su esperanza es, entonces, la suma ponderada de la figura:
:::anota
$$\begin{aligned}&E\bigl[E(Y\mid G)\bigr]\\[4pt]&\quad=\sum_gP(G=g)\\[4pt]&\qquad\cdot\n{1}{\sum_yy\,P(Y=y\mid G=g)}\\[16pt]&\quad=\sum_yy\n{2}{\sum_gP(Y=y,\,G=g)}\\[16pt]&\quad=\sum_yy\,\n{3}{P(Y=y)}=E(Y)\end{aligned}$$
1 derecha | el promedio de un grupo
2 derecha | juntas a los de todos los grupos
3 derecha | ya no importa de qué grupo eran
:::
**Queda probado (a).**
:::usa condicional b
La regla del producto y la probabilidad total.
:::
:::casas
$$\tfrac12\cdot3+\tfrac12\cdot7=5$$
:::
### 2. Constante dentro del grupo
Si ya sabes que $G=g$, entonces $h(G)$ vale $h(g)$, un número fijo. Sale de la esperanza:
:::anota
$$E\bigl[\n{1}{h(G)}Y\mid G=g\bigr]=\n{2}{h(g)}\,E(Y\mid G=g)$$
1 arriba | ya sabes el grupo
2 abajo | así que es un número y sale
:::
Vale para todo $g$. **Queda probado (b).**
:::usa esperanza a
Una constante sale de la esperanza.
:::
:::casas
Con $h=1$ abajo y $h=10$ arriba, dentro de arriba queda $10\cdot7=70$.
:::
### 3. Residuo
Llama $R=Y-E(Y\mid G)$ a la distancia de cada unidad al promedio de su grupo. Dentro de cada grupo promedia cero, así que $E(R)=0$ por (a). Y con (b):
:::anota
$$E\bigl[h(G)\n{1}{R}\bigr]=E\bigl[h(G)\,\n{2}{E(R\mid G)}\bigr]=0$$
1 arriba | lo que sobra de cada quien
2 abajo | cero: lo de más y lo de menos se cancelan
:::
La covarianza es $E[h(G)R]-E[h(G)]E(R)=0$. **Queda probado (c).** Al quitarle a cada quien el promedio de su grupo, ya no queda nada que el grupo pueda explicar.
:::usa covarianza a
La covarianza es $E(XY)-E(X)E(Y)$.
:::
:::casas
$R$ vale $-1,1,-1$ y $1$. En cada barrio suma cero.
:::

## Un ejemplo resuelto
Los cuatro distritos de La Ciudad tienen el mismo tamaño y promedian 12.5, 17.1, 25.2 y 31.7 soles. Un equipo entrevista a 40, 40, 10 y 10 hogares porque los dos últimos quedan lejos. ¿Qué promedio espera, si no pondera?

**La ciudad:** cada distrito pesa un cuarto.
:::anota
$$\n{1}{\tfrac14}(12.5+17.1+25.2+31.7)\approx\n{2}{21.6}$$
1 arriba | cada distrito pesa igual
2 abajo | soles
:::
**La muestra:** los pesos son 0.4, 0.4, 0.1 y 0.1.
:::anota
$$\n{1}{0.4\cdot12.5+0.4\cdot17.1}+\n{2}{0.1\cdot25.2+0.1\cdot31.7}\approx17.5$$
1 arriba | 80 de las 100 entrevistas, donde se gasta poco
2 abajo | solo 20, donde se gasta más
:::
Se queda corto por 4 soles. La diferencia viene del reparto, y con diez veces más entrevistas seguiría igual.
:::nota Corrección con pesos
Promedia dentro de cada distrito y júntalos con los pesos de la población. Es lo que hacen los [[estratos|estratos]].
:::

## Problemas
### Promedio de la zona urbana
El gasto promedio de una región es 50. La zona rural, que tiene el 30 % de los hogares, promedia 36. ¿Cuánto promedia la zona urbana?
:::respuesta 56
Correcto.
:::
:::si 64 sin-pesos
Supusiste que cada zona pesa la mitad.
:::
:::si 82.67
Intercambiaste los pesos: el 0.3 es de la zona rural.
:::
:::si 54.2
Falta dividir entre 0.7. Los 14 puntos de diferencia, por 0.3, los compensa solo la parte urbana.
:::
:::pista
$50=0.3\cdot36+0.7\cdot u$.
:::
:::solución
:::anota
$$u=\frac{50-\n{1}{0.3\cdot36}}{\n{2}{0.7}}=56$$
1 arriba | lo que aporta la zona rural
2 abajo | la parte de hogares urbanos
:::
:::
### Paradoja de Simpson
En cada una de las dos sedes de un instituto, la nota promedio subió este año. El promedio del instituto bajó. ¿Puede ser?
:::opciones
- Sí, si ahora hay más alumnos en la sede de notas más bajas :: Correcto. Además de los promedios, cambiaron los pesos.
- No, si sube en las dos tiene que subir en total :: Eso solo vale si los pesos no cambian.
- Solo si hay un error en los datos :: No hace falta ningún error. Prueba con 50 y 50 alumnos un año, y 90 y 10 el siguiente.
:::
:::pista
En la fórmula de arriba hay dos cosas que pueden cambiar.
:::
:::solución
Un año: 50 alumnos promedian 10 y 50 promedian 16. Total, 13. Al siguiente: 90 promedian 11 y 10 promedian 17. Las dos sedes subieron 1 punto y el total bajó a 11.6.
:::
### Probabilidad total
Usa (a) para volver a demostrar la probabilidad total: $P(A)=\sum_gP(G=g)P(A\mid G=g)$.
:::pista
Toma como $Y$ la indicadora de $A$.
:::
:::solución
Si $Y$ vale 1 cuando pasa $A$ y 0 si no, $E(Y)=P(A)$ y $E(Y\mid G=g)=P(A\mid G=g)$. Al ponerlo en (a) sale lo pedido.
:::
### Gasto esperado por vivienda
Visitas viviendas elegidas al azar. El número de personas por vivienda, $M$, tiene esperanza 3.4. Cada persona gasta en promedio 12 soles, viva en una casa grande o chica. ¿Cuánto esperas que gaste una vivienda?
:::respuesta 40.8 soles
Correcto.
:::
:::si 15.4
Sumaste. Son 3.4 personas de 12 soles cada una.
:::
:::pista
Condiciona al número de personas: si $M=m$, el gasto esperado es $12m$.
:::
:::solución
Sea $T$ el gasto de la vivienda. Por (a):
:::anota
$$E(T)=E\bigl[\n{1}{12\,M}\bigr]=12\cdot\n{2}{3.4}=40.8$$
1 arriba | el gasto esperado, si viven $M$ personas
2 abajo | personas por vivienda, en promedio
:::
Si el gasto por persona dependiera del tamaño del hogar, la cuenta ya no valdría.
:::

## Cuándo no vale
- **Comparar promedios de grupos no es medir un efecto.** Los grupos pueden ser distintos desde antes: [[sesgo-seleccion|sesgo de selección]].
- **Un grupo sin entrevistas no tiene promedio que ponderar.** Hay que juntarlo con otro o decir que falta.
- **Si los grupos de una y otra población pesan distinto,** el promedio general cambia sin que cambie nadie. [[kitagawa|La descomposición de Kitagawa]] separa las dos causas y [[ajuste-edad|el ajuste por edad]] quita una.

## En R
```r
gasto  <- c(2, 4, 6, 8)
barrio <- c("abajo", "abajo", "arriba", "arriba")
m <- tapply(gasto, barrio, mean)      # 3 y 7
sum(prop.table(table(barrio)) * m)    # 5
```

## Para el informe
:::anota
"El promedio general {1:pondera a cada distrito según sus hogares}. Dentro de los distritos, el gasto va de 12.5 a 31.7 soles."
1 arriba | avisa que no es el promedio de los promedios
:::

## De vuelta a Lohr
- @lohr(A.4): esperanza condicional.
- @lohr(3.2): la media con estratos, que es (a) con datos.

## Explícalo sin mirar
1. Cuándo el promedio de los promedios es el promedio general y cuándo no.
1. Qué diferencia hay entre $E(Y\mid G=g)$ y $E(Y\mid G)$.
1. Cómo puede subir cada grupo y bajar el total.
1. Qué le queda a cada unidad cuando le restas el promedio de su grupo.
