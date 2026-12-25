---
en: stratified randomization, blocking
simbolos: ["W_g", "τ_g", "R²"]
alias: [sorteo estratificado, sorteo por estratos, aleatorización estratificada, bloques, blocking, stratified randomization, sorteo por parejas, matched pairs, estratificar el sorteo]
preguntas: ["¿Cómo evito que el sorteo salga desparejo?", "¿Conviene sortear dentro de cada región?"]
respuesta: "Consiste en formar grupos de gente parecida y sortear dentro de cada uno. Así los dos lados quedan equilibrados y el efecto se mide con menos error."
formula: |
  $$\hat\tau=\sum_g\n{1}{W_g}\,\n{2}{\hat\tau_g}$$
  1 arriba | qué parte de la gente es de ese grupo
  2 abajo | con programa menos sin programa, dentro del grupo
  lee | el efecto estimado es la suma, grupo por grupo, de su parte de la gente por la diferencia dentro de él.
figura: sorteo-estratos
apuesta:
  p: "Cuatro casas gastan 2, 4, 6 y 8. Se sortea un programa entre ellas. ¿Cuándo se mide el efecto con menos error?"
  o: [Si se sortea una entre las dos que menos gastan y otra entre las dos que más, Si se sortean dos cualesquiera, Da igual, porque las dos maneras son al azar]
  x: "Las dos maneras aciertan en promedio. Con dos cualesquiera, a veces el programa les toca a las dos que más gastan y la diferencia sale enorme."
confunde:
  - [estratos, "**\"Sin estratificar, el sorteo está sesgado.\"** Es falso. Un sorteo simple acierta en promedio. Estratificar reduce el error, no quita un sesgo. En la otra ficha se elige a quién encuestar. Aquí, a quién darle el programa."]
---
## Notación
Se forman grupos con un dato conocido antes del sorteo: la manzana, la región, la nota inicial. En cada grupo una parte $P$ recibe el programa.
:::anota
$$\n{1}{\hat\tau_g}=\n{2}{\bar y_{1g}}-\n{3}{\bar y_{0g}}$$
1 arriba | el efecto estimado en el grupo $g$
2 abajo | promedio de los que tuvieron programa
3 arriba | promedio de los que no
:::

- $g$ | **Un grupo del sorteo,** también llamado estrato o bloque. | cada manzana
- $W_g=N_g/N$ | **Qué parte de la gente es del grupo $g$.** | $\tfrac12$ y $\tfrac12$
- $\hat\tau_g$ | **El efecto estimado dentro del grupo $g$.** | $1$ o $5$, según el sorteo
- $\sigma^2_{\text{dentro}}$ | **La varianza dentro de los grupos,** promediada con sus pesos. | $1$
- $\sigma^2_{\text{entre}}$ | **La varianza entre los promedios de los grupos.** | $4$
- $R^2$ | **La parte de la varianza que es diferencia entre grupos.** | $0.8$

### Símbolos de fichas anteriores
- $\tau$ | **El efecto promedio** del programa. | $3$
- $P$ | **Qué parte recibe el programa.** | $\tfrac12$
- $n$ | **Cuántas personas hay en el experimento.** | $4$
- $\sigma^2$ | **La varianza de los datos.** | $5$

## Definición y supuestos
1. Los grupos se forman con datos de **antes** del programa.
1. Dentro de cada grupo se sortea cuántos y quiénes reciben, por separado de los demás grupos.
1. En cada grupo hay al menos dos personas con programa y dos sin él. Con menos, no se puede calcular su varianza.

Para comparar con el sorteo simple, en (c), se supone además que el programa suma lo mismo a todos, que la parte $P$ es igual en cada grupo y que la gente viene de una población grande.

## Teorema
### a. Sin sesgo
:::anota
$$E(\hat\tau)=\sum_g W_g\,\n{1}{\tau_g}=\n{2}{\tau}$$
1 arriba | el efecto real en cada grupo
2 arriba | el efecto real en todos
:::
### b. Varianza
:::anota
$$V(\hat\tau)=\sum_g \n{1}{W_g^2}\;\n{2}{V(\hat\tau_g)}$$
1 arriba | el peso, al cuadrado
2 abajo | lo que varía el resultado de ese grupo
:::
### c. Ganancia frente al sorteo simple
:::anota
$$\frac{V_{\text{estratos}}}{V_{\text{simple}}}=\frac{\n{1}{\sigma^2_{\text{dentro}}}}{\n{2}{\sigma^2}}=1-\n{3}{R^2}$$
1 arriba | lo que se diferencian los parecidos
2 abajo | lo que se diferencian todos
3 arriba | lo que explican los grupos
:::
Nunca es mayor que 1: con estos supuestos, estratificar no empeora la varianza.

## Demostración
**El plan.** Cada grupo es un pequeño experimento que acierta en promedio, así que su mezcla también. Los sorteos son independientes, y por eso las varianzas se suman. Al comparar con el sorteo simple solo cambia una pieza: la varianza total se reemplaza por la que queda dentro de los grupos.

### 1. Promedio de los resultados
En cada grupo hay un sorteo, así que $E(\hat\tau_g)=\tau_g$. La esperanza de una suma es la suma de las esperanzas:
:::anota
$$E\Bigl(\sum_g W_g\hat\tau_g\Bigr)=\sum_g W_g\n{1}{E(\hat\tau_g)}=\sum_g W_g\tau_g$$
1 arriba | cada sorteo acierta en promedio
:::
Esa suma es el efecto promedio de todos. **Queda probado (a).**
:::usa sorteo
Un sorteo hace que la diferencia de promedios acierte en promedio.
:::
:::cuenta En las cuatro casas
Las casas gastan 2 y 4 en una manzana, 6 y 8 en la otra, y el programa suma 3. En la primera la diferencia puede ser $5-4=1$ o $7-2=5$, y en la segunda, $9-8=1$ u $11-6=5$. El promedio es 3 en cada una.
:::
### 2. Suma de varianzas
Los sorteos de los grupos son independientes, así que no hay covarianzas. Un número que multiplica sale al cuadrado:
:::anota
$$V\Bigl(\sum_g W_g\hat\tau_g\Bigr)=\sum_g\n{1}{W_g^2}\,V(\hat\tau_g)$$
1 abajo | sale de la varianza al cuadrado
:::
**Queda probado (b).**
:::usa covarianza b
Con sorteos independientes la covarianza es cero.
:::
:::cuenta En las cuatro casas
$V(\hat\tau_g)=4$ en cada manzana, porque 1 y 5 están a 2 de su promedio. Entonces $V(\hat\tau)=\tfrac14\cdot4+\tfrac14\cdot4=2$. Los cuatro sorteos posibles dan 1, 3, 3 y 5.
:::
### 3. Varianza con cada sorteo
Con un sorteo simple, los dos promedios varían según la varianza total:
:::anota
$$V_{\text{simple}}=\frac{\sigma^2}{Pn}+\frac{\sigma^2}{(1-P)n}=\frac{\n{1}{\sigma^2}}{\n{2}{P(1-P)n}}$$
1 arriba | todos con todos
2 abajo | cuánta gente hay a cada lado
:::
En el grupo $g$ hay $W_gn$ personas y su varianza es $\sigma_g^2$. Al multiplicar por $W_g^2$, un $W_g$ se cancela:
:::anota
$$\n{1}{W_g^2}\cdot\frac{\sigma_g^2}{P(1-P)\,\n{2}{W_g}\,n}=\frac{\n{3}{W_g\sigma_g^2}}{P(1-P)n}$$
1 arriba | dos veces el peso
2 abajo | uno se cancela
3 arriba | queda uno
:::
Sumando los grupos, arriba queda $\sum_gW_g\sigma_g^2=\sigma^2_{\text{dentro}}$.
:::cuenta Con 900 hogares
Si $\sigma^2=81$, $P=\tfrac12$ y $n=900$, $V_{\text{simple}}=81/225=0.36$ y el error estándar es 0.6. Si dentro de los estratos la varianza es 36, $36/225=0.16$ y el error baja a 0.4.
:::
### 4. Cociente
Al dividir se cancela $P(1-P)n$ y queda $\sigma^2_{\text{dentro}}/\sigma^2$. Como la varianza total es la de dentro más la de entre,
:::anota
$$\frac{\sigma^2_{\text{dentro}}}{\sigma^2}=1-\frac{\n{1}{\sigma^2_{\text{entre}}}}{\sigma^2}=1-R^2$$
1 arriba | lo que el sorteo por estratos ya no deja al azar
:::
**Queda probado (c).**
:::usa entre-dentro
La varianza total se separa en la de dentro y la de entre.
:::
:::nota Con tan pocas casas la cuenta exacta es otra
Las cuatro casas son toda la población. Con el sorteo simple hay seis resultados posibles, $-1$, 1, 3, 3, 5 y 7, con varianza $40/6\approx6.67$. Por estratos es 2, el 30 %. La fórmula de (c), para una población grande, daría 20 %.
:::

## Un ejemplo resuelto
Se evaluará un curso con 400 alumnos de dos colegios, 240 en el A y 160 en el B. En cada colegio la mitad recibe el curso.

| Colegio | Parte de los alumnos | Con curso | Sin curso | Diferencia |
|---|---|---|---|---|
| A | 0.6 | 13.0 | 12.0 | 1.0 |
| B | 0.4 | 16.0 | 13.5 | 2.5 |

:::anota
$$\hat\tau=\n{1}{0.6}\cdot\n{2}{1.0}+0.4\cdot2.5=\n{3}{1.6}$$
1 arriba | el colegio A tiene más alumnos
2 abajo | su diferencia
3 arriba | puntos, en promedio
:::
Si la varianza de las notas es 9 y dentro de los colegios es 6, el error estándar pasa de $\sqrt{9/100}=0.30$ a $\sqrt{6/100}\approx0.24$. Con sorteo simple harían falta 600 alumnos para llegar a lo mismo.

## Problemas
### Efecto con dos regiones
En la costa vive el 75 % de los participantes y la diferencia fue de 4 puntos. En la sierra vive el 25 % y fue de 12. ¿Cuál es el efecto promedio?
:::respuesta 6 puntos
Correcto.
:::
:::si 8 sin-pesos
Ese es el promedio simple. En la costa hay tres veces más gente.
:::
:::si 10
Cruzaste los pesos: el 75 % es de la costa.
:::
:::pista
Cada diferencia, por la parte de la gente que representa.
:::
:::solución
$0.75\cdot4+0.25\cdot12=3+3=6$ puntos.
:::
### Ahorro de muestra
Las regiones explican el 36 % de la varianza del ingreso. Si se sortea dentro de cada región, ¿por cuánto queda multiplicado el error estándar?
:::respuesta 0.8
Correcto: baja un 20 %.
:::
:::si 0.64 sin-raiz
Ese es el cociente de varianzas. El error estándar lleva la raíz.
:::
:::si 0.6
Es la raíz de 0.36. Lo que queda después de estratificar es $1-0.36$.
:::
:::pista
El cociente de varianzas es $1-R^2$.
:::
:::solución
$\sqrt{1-0.36}=\sqrt{0.64}=0.8$.
:::
### Variable para formar los estratos
Se evaluará una tutoría y el resultado es la nota de fin de año. Hay que elegir **un** dato para formar los estratos. ¿Cuál reduce más el error?
:::opciones
- La nota del año anterior :: Correcto. Es la que mejor anticipa la nota final, y por eso deja menos variación dentro de cada estrato.
- La fecha de nacimiento :: Casi no se relaciona con la nota. Los estratos quedarían tan variados como el total.
- Las horas de tutoría que recibió :: Se conocen después del sorteo y dependen de él.
:::
:::pista
Busca lo que más se parece al resultado y se conoce antes.
:::
:::solución
La primera.
:::
### Parejas de colegios
Se forman 20 parejas de colegios parecidos y en cada una se sortea cuál recibe el programa. Un colegio cierra. ¿Qué desventaja tuvo emparejar de a dos?
:::opciones
- Con uno solo por lado, se pierde también su pareja, y no se puede calcular la varianza de cada pareja :: Correcto. Con grupos de cuatro se conserva casi todo el equilibrio y se evitan los dos problemas.
- El sorteo queda sesgado :: Dentro de cada pareja se sorteó, así que acierta en promedio.
- Las parejas no reducen el error :: Lo reducen mucho si los colegios se parecen. El costo está en otra parte.
:::
:::pista
¿Cuántos colegios con programa hay en cada pareja?
:::
:::solución
La primera. Por eso la recomendación habitual es formar grupos de cuatro, con dos y dos.
:::
### Análisis que olvida los estratos
Un informe sorteó dentro de cada región, con la mitad en cada una, y calculó el error estándar como si el sorteo hubiera sido simple. Explica en qué dirección suele fallar ese error estándar y qué harías.
:::pista
¿Qué varianza usó, y cuál correspondía?
:::
:::solución
Usó $\sigma^2$, que incluye la diferencia entre regiones. Correspondía $\sigma^2_{\text{dentro}}$. El error estándar suele salir más grande de lo que es, y el estudio parece menos preciso. Se corrige con la fórmula de (b), o con una regresión que incluya una indicadora por región. Si la parte con programa cambia de una región a otra, el problema es mayor: la diferencia simple mezcla el efecto con la diferencia entre regiones.
:::

## Cuándo no vale
- **Con un dato que no se relaciona con el resultado,** $R^2$ es casi cero y no se gana nada.
- **Demasiados estratos** dejan grupos con una sola persona a un lado. Se recomienda un mínimo de dos y dos.
- **Si cada estrato sortea una proporción distinta,** no se puede restar los promedios generales. Hay que calcular la diferencia dentro de cada uno y pesar por $W_g$.
- **Volver a sortear hasta que salga parejo** también equilibra, pero el análisis tiene que contar con esa regla. Estratificar es más simple de defender.

## En R
```r
set.seed(7)
d <- data.frame(colegio = rep(c("A", "B"), c(240, 160)))
# la mitad de cada colegio recibe el curso
d$curso <- ave(seq_len(nrow(d)), d$colegio, FUN = function(i) sample(rep(0:1, length(i) / 2)))
table(d$colegio, d$curso)                  # 120 y 120, 80 y 80

# el efecto, con los estratos en el análisis
# library(estimatr)
# difference_in_means(nota ~ curso, blocks = colegio, data = d)
```

## Para el informe
:::anota
"El sorteo se hizo {1:dentro de cada región}, con la mitad de los hogares en cada grupo. El efecto y su error estándar {2:tienen en cuenta las regiones}."
1 arriba | cómo se sorteó
2 abajo | y que se analizó igual
:::

## Dónde leerlo
- Athey e Imbens, <a href="https://arxiv.org/pdf/1607.00698" target="_blank" rel="noreferrer">The Econometrics of Randomized Experiments</a>, secciones 6 y 7. Recomiendan estratos chicos, con al menos dos y dos.
- McKenzie, <a href="https://blogs.worldbank.org/en/impactevaluations/why-i-am-now-more-cautious-about-using-or-recommending-matched-pair-randomization" target="_blank" rel="noreferrer">sobre parejas y grupos de cuatro</a>, blog del Banco Mundial.
- @lohr(3.1) usa la misma idea para elegir una muestra.

## Explícalo sin mirar
1. Por qué un sorteo simple tampoco tiene sesgo, y qué mejora entonces.
1. De dónde sale el $1-R^2$.
1. Con qué dato conviene formar los estratos.
1. Por qué dos y dos es mejor que uno y uno.
