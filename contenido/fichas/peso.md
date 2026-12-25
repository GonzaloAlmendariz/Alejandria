---
en: design weight and weighted mean
simbolos: [w, "1/π"]
alias: [peso de diseño, media ponderada, ponderar, factor de elevación, sobremuestra, sobremuestreo, ponderación, weighted mean, design weight, base weight, factor de expansión básico, weighting, peso]
preguntas: ["Hice más entrevistas en una región, ¿cómo junto todo?", "¿Los pesos tienen que sumar la población?", "¿Cómo calculo el factor de expansión?"]
respuesta: "Es el inverso de la probabilidad de salir. Multiplicar por él devuelve a cada grupo el tamaño que tiene en la población."
formula: |
  $$\n{1}{\bar y_w}=\frac{\n{2}{\sum_{\mathcal S}w_iy_i}}{\n{3}{\sum_{\mathcal S}w_i}},\quad \n{4}{w_i}=\frac1{\n{5}{\pi_i}}$$
  1 abajo | promedio con pesos
  2 arriba | cada dato, por las casas que representa
  3 abajo | todas las casas representadas
  4 arriba | a cuántas casas representa la casa $i$
  5 abajo | su probabilidad de salir
  lee | suma cada dato por su peso y divide entre la suma de los pesos.
figura: peso-ciudad
calculadora: peso
ejercicios: [c02-pesos-11]
apuesta:
  p: "Los cuatro distritos tienen 225 hogares. Haces 70 entrevistas en el que más gasta y 10 en cada uno de los otros. Si promedias las cien respuestas tal como llegaron, ¿qué sale?"
  o: [Más que el gasto real, "El gasto real, porque hubo sorteo", Menos que el gasto real]
  x: "Siete de cada diez respuestas vienen del distrito que más gasta. Sale cerca de 27.7 y el real es 21.6. El sorteo fue justo dentro de cada distrito, no entre distritos."
confunde:
  - [calibracion, "**\"Si hubo sorteo, no hacen falta pesos.\"** Es falso si unos tenían más probabilidad de salir que otros: el promedio sin pesos se inclina hacia ellos. Calibrar es un paso posterior, que ajusta los pesos con datos de fuera, como un censo."]
  - [peso-idea, "Allí está la idea y el total. Aquí, el promedio ponderado, el sesgo de no ponderar y los pesos por etapas."]
---
## Notación
De las cuatro casas, D entra siempre y se sortea una de las otras tres.
:::anota
$$\n{1}{w}_{\n{2}{A}}=\frac1{\n{3}{1/3}}=3$$
1 arriba | w de weight, peso en inglés
2 abajo | de qué casa es
3 abajo | A sale una de cada tres veces, y representa a tres
:::
- $\pi_i$ | **La probabilidad de salir.** | $\tfrac13,\tfrac13,\tfrac13,1$
- $w_i=1/\pi_i$ | **El peso de diseño.** A cuántas casas representa. | $3,3,3,1$
- $\mathcal S$ | **La muestra que salió.** | por ejemplo, B y D
- $\hat t=\sum_{\mathcal S}w_iy_i$ | **El total estimado.** | $3\cdot4+1\cdot8=20$
- $\hat N=\sum_{\mathcal S}w_i$ | **La población estimada.** | $3+1=4$
- $\bar y_w=\hat t/\hat N$ | **La media ponderada.** | $20/4=5$
- $\bar y$ | **El promedio sin peso.** | $(4+8)/2=6$
- $\bar\pi=n/N$ | **La probabilidad de salir, en promedio.** | $\tfrac12$
- $\pi_g,\;\pi_{i\mid g}$ | **La probabilidad del grupo** y la de la persona si ya salió su grupo. |
- $c$ | **Un número que multiplica a todos los pesos.** |

### Símbolos de fichas anteriores
- $n,\;N$ | **Cuántas casas salen y cuántas hay.** | $2$ y $4$
- $Z_i$ | **Si salió:** 1 si sí, 0 si no. |
- $\bar y_{\mathcal U}$ | **El promedio real.** | $5$

## Definición y supuestos
El **peso de diseño** de una unidad es $w_i=1/\pi_i$. La **media ponderada** divide el total estimado entre la suma de los pesos.
:::anota
$$\bar y_w=\frac{\n{1}{3\cdot4}+\n{2}{1\cdot8}}{\n{3}{3+1}}=\frac{20}4=5$$
1 arriba | B gasta 4 y representa a tres casas
2 arriba | D gasta 8 y solo se representa a ella
3 abajo | entre las dos representan a cuatro casas
lee | multiplica cada dato por las casas que representa, suma, y divide entre todas las casas representadas.
:::

Se supone que:
1. Conoces $\pi_i$ de cada unidad que salió.
1. Ninguna unidad de la población tenía $\pi_i=0$.
1. Todos los elegidos respondieron. Si no, hace falta un ajuste.

## Teorema
### a. Total insesgado
:::anota
$$\n{1}{E(\hat t\,)}=\n{2}{t},\qquad E(\hat N)=\n{3}{N}$$
1 arriba | el centro de todos los totales que podrían salirte
2 abajo | el total real
3 arriba | cuántas casas hay en realidad
:::
### b. Sesgo del promedio sin pesos
Con tamaño fijo $n$ y $\bar\pi=n/N$,
:::anota
$$\n{1}{E(\bar y)-\bar y_{\mathcal U}}=\frac{\n{2}{\operatorname{Cov}(\pi,y)}}{\n{3}{\bar\pi}}$$
1 abajo | cuánto se desvía el promedio sin pesos
2 arriba | si quienes más gastan salen más, es positiva
3 abajo | la probabilidad de salir, en promedio
:::
Hay sesgo cuando la probabilidad de salir va con lo que mides.
### c. Pesos en dos etapas
Si primero sale el grupo y después la persona,
:::anota
$$w_i=\n{1}{w_{\text{grupo}}}\cdot\n{2}{w_{\text{persona en el grupo}}}$$
1 arriba | cuántas aulas representa su aula
2 abajo | cuántos compañeros representa él
:::
### d. Escala de los pesos
Multiplicar todos los pesos por el mismo número no cambia $\bar y_w$.

## Demostración
**El plan.** Quien tiene más probabilidad de salir aparece de más. Si su dato se divide entre esa probabilidad, al calcular la esperanza las dos se cancelan, y eso da (a). (b) muestra qué queda si no se divide: una covarianza. (c) y (d) son reglas de probabilidades y de fracciones.

### 1. Cancelación de las probabilidades
Escribe la suma sobre toda la población, con las indicadoras, que son 1 si la casa salió y 0 si no:
:::anota
$$\begin{aligned}\hat t&=\sum_{i=1}^N\frac{y_i}{\pi_i}\,\n{1}{Z_i}\\[16pt]E(\hat t\,)&=\sum_{i=1}^N\frac{y_i}{\n{2}{\pi_i}}\,\n{3}{\pi_i}=\sum_{i=1}^Ny_i=t\end{aligned}$$
1 derecha | lo único que cambia de un sorteo a otro
2 abajo | dividiste entre su probabilidad
3 derecha | al promediar, $Z_i$ se vuelve $\pi_i$ y se cancelan
:::
Con $y_i=1$ para todos, la misma cuenta da $E(\hat N)=N$. **Queda probado (a).**
:::usa inclusion a
$E(Z_i)=\pi_i$, con cualquier diseño.
:::
:::cuenta En las cuatro casas
Los totales posibles son $3\cdot2+8=14$, $20$ y $26$. Promedian 20.
:::
### 2. Esperanza del promedio sin pesos
$\bar y=\tfrac1n\sum_iy_iZ_i$, así que $E(\bar y)=\tfrac1n\sum_i\pi_iy_i$. Resta el promedio real, que es $\tfrac1N\sum_iy_i$, y usa que $\bar\pi=n/N$:
:::anota
$$\begin{aligned}E(\bar y)-\bar y_{\mathcal U}&=\frac1n\sum_{i=1}^N(\n{1}{\pi_i-\bar\pi})\,y_i\\[16pt]&=\n{2}{\frac Nn}\cdot\n{3}{\frac1N\sum_{i=1}^N(\pi_i-\bar\pi)(y_i-\bar y_{\mathcal U})}\end{aligned}$$
1 derecha | cuánto más, o menos, que las demás sale esta casa
2 abajo | es $1/\bar\pi$
3 derecha | esto es la covarianza
:::
En el último paso se resta $\bar y_{\mathcal U}$ sin cambiar nada, porque $\sum(\pi_i-\bar\pi)=0$. Lo que queda es la covarianza, dividida entre $\bar\pi$. **Queda probado (b).**
:::usa covarianza ficha
Aquí divide entre $N$: recorre la población completa.
:::
:::cuenta En las cuatro casas
Sin peso, los promedios son 5, 6 y 7, y su centro es 6. El real es 5. La covarianza es $\tfrac12$ y $\bar\pi=\tfrac12$: el sesgo es 1.
:::
### 3. Probabilidad en dos etapas
La probabilidad de salir es la del grupo por la de la persona dentro de su grupo: $\pi_i=\pi_g\,\pi_{i\mid g}$. La raya vertical se lee "si ya salió".
:::anota
$$w_i=\frac1{\pi_g\,\n{1}{\pi_{i\mid g}}}=\n{2}{\frac1{\pi_g}}\cdot\n{3}{\frac1{\pi_{i\mid g}}}$$
1 abajo | la de la persona, si ya salió su grupo
2 arriba | peso del grupo
3 abajo | peso de la persona adentro
:::
**Queda probado (c).**
:::cuenta Una manzana y un hogar
La manzana sale con $\tfrac1{10}$ y el hogar, con $\tfrac15$. El peso es $10\cdot5=50$, que es $1$ entre $\tfrac1{50}$.
:::
### 4. Cancelación del factor
Con pesos $c\,w_i$, la $c$ sale de la suma de arriba y de la de abajo:
:::anota
$$\frac{\sum \n{1}{c}\,w_iy_i}{\sum \n{2}{c}\,w_i}=\frac{\sum w_iy_i}{\sum w_i}$$
1 arriba | multiplica todo lo de arriba
2 abajo | y todo lo de abajo: se cancelan
:::
**Queda probado (d).** Los totales sí cambian: para un total, los pesos tienen que sumar cerca de $N$.
:::cuenta Pesos al doble
Con B y D: $\dfrac{6\cdot4+2\cdot8}{6+2}=\dfrac{40}8=5$, igual que antes. El total pasa de 20 a 40.
:::
:::nota Sesgo de la media ponderada
Es una división entre dos números que cambian con la muestra. En las cuatro casas da 3.5, 5 y 6.5, que promedian 5, porque ahí $\hat N$ siempre es 4. En general le queda un sesgo chico, que disminuye al crecer la muestra: ve [[razon|razón]].
:::

## Un ejemplo resuelto
Una encuesta entrevista a 600 personas en la zona A, que tiene 800 000 adultos, y a 600 en la zona B, que tiene 200 000. Aprueba al alcalde el 40 % en A y el 60 % en B.

**Sin peso:** $(0.40+0.60)/2=50$ %. Es lo que respondieron tus 1200 personas, no lo que piensa la provincia.

**Pesos:**
:::anota
$$w_A=\frac{\n{1}{800\,000}}{\n{2}{600}}=\n{3}{1333.3}\qquad w_B=\frac{200\,000}{600}=333.3$$
1 arriba | adultos que viven en A
2 abajo | a cuántos entrevistaste ahí
3 abajo | cada entrevistado de A representa a 1333
:::

**Con peso:**
:::anota
$$\frac{\n{1}{600\cdot1333.3}\cdot\n{2}{0.40}+\n{3}{600\cdot333.3}\cdot0.60}{\n{4}{1\,000\,000}}=0.44$$
1 arriba | vuelven a ser los 800 000 de A
2 abajo | el 40 % de A aprueba
3 arriba | los 200 000 de B
4 abajo | los adultos de las dos zonas
:::
La zona A tiene cuatro veces más gente y debe contar cuatro veces más.
:::nota Porcentaje dentro de una zona
En la zona A todos pesan igual. Su 40 % es el mismo con peso o sin él.
:::

## Problemas
### Peso en un distrito
Un distrito tiene 225 hogares y entrevistas a 15, sorteados. ¿Cuánto pesa cada uno?
:::respuesta 15
Correcto: cada uno se representa a él y a otros 14.
:::
:::si 0.0667
Esa es la probabilidad de salir. El peso es su inverso.
:::
:::pista
¿Entre cuántos se reparten los 225?
:::
:::solución
$\pi=15/225=1/15$ y $w=15$.
:::
### Peso de un alumno
Sorteas 40 aulas de 200 y 10 alumnos en cada una. ¿Cuánto pesa un alumno de un aula de 40?
:::respuesta 20
Correcto. Uno de un aula de 25 pesa 12.5.
:::
:::si 9
Sumaste 5 y 4. Las probabilidades de cada etapa se multiplican, y los pesos también.
:::
:::si 4
Falta el peso del aula, que es 200/40.
:::
:::pista
Peso del aula por peso del alumno dentro del aula.
:::
:::solución
:::anota
$$\n{1}{\frac{200}{40}}\cdot\n{2}{\frac{40}{10}}=5\cdot4=20$$
1 arriba | cada aula sorteada representa a 5
2 abajo | cada alumno representa a 4 de su aula
:::
:::
### Sesgo de no ponderar
En una región vive el 80 % de la gente y el 30 % usa un servicio. En la otra vive el 20 % y lo usa el 70 %. Encuestaste al mismo número en cada una. ¿Cuántos puntos de sesgo tiene el promedio sin peso?
:::respuesta 12 puntos
Correcto: 50 en vez de 38.
:::
:::si 38
Ese es el porcentaje correcto. Falta compararlo con el que sale sin peso.
:::
:::si 50 sin-pesos
Ese es el promedio sin peso.
:::
:::pista
Calcula los dos promedios y resta.
:::
:::solución
:::anota
$$\n{1}{\frac{30+70}2}=50\qquad \n{2}{0.8}\cdot30+\n{3}{0.2}\cdot70=38$$
1 arriba | sin peso: cada región cuenta la mitad
2 abajo | la región donde vive el 80 %
3 arriba | la región chica
:::

La diferencia es 12.
:::
### Tamaño de muestra y suma de pesos
Tu base tiene 1200 entrevistas y los pesos suman 1 000 000. ¿Qué tamaño tiene tu muestra?
:::opciones
- 1200 :: Correcto. Los pesos dicen a quién representa cada entrevista. No crean entrevistas nuevas.
- 1 000 000 :: Con ese $n$, casi todo saldría significativo. Es un error frecuente al usar los pesos como si fueran frecuencias.
- Entre 1200 y 1 000 000, según los pesos :: Puede equivaler a menos de 1200, si los pesos son muy desiguales, pero nunca más.
:::
:::pista
¿A cuánta gente entrevistaste?
:::
:::solución
Son 1200. En R, `svydesign()` lo sabe. `lm()` con `weights` no calcula bien los errores de una encuesta.
:::
### Casos en que ponderar no cambia el resultado
Usa el teorema (b) para explicar en qué dos situaciones ponderar no cambia lo que esperas del promedio.
:::pista
¿Cuándo es cero una covarianza?
:::
:::solución
Cuando $\pi$ no varía, porque todos tenían la misma probabilidad. Y cuando varía sin relación con $y$: por ejemplo, si sobremuestreas un distrito cuyo gasto es igual al de los demás. En el segundo caso ponderar resta precisión sin corregir nada, pero solo lo sabes para las variables que ya mediste.
:::
### Cálculo ajeno de un total regional
En el Norte vive el 70 % de los hogares y en el Sur el 30 %. Se encuestó a 200 en el Norte, donde 50 usan un servicio, y a 300 en el Sur, donde lo usan 180. La región tiene 80 000 hogares. Una línea del cálculo tiene un error y las siguientes arrastran su resultado. ¿En cuál empieza?
:::calculo 3
- Porcentaje de uso en cada zona | $50/200=25$ % y $180/300=60$ %
- Hogares encuestados que lo usan | $50+180=230$ de $500$
- Porcentaje de la región | $230/500=46$ %
- Hogares de la región que lo usan | $0.46\times80\,000=36\,800$
corrige | $0.70\times25+0.30\times60=35.5$ % | El Sur reúne el 60 % de las encuestas y el 30 % de los hogares. Cada zona cuenta según su parte de la población. Son 28 400 hogares, no 36 800.
:::
:::pista
Compara la parte de las encuestas que tiene el Sur con su parte de los hogares.
:::
:::solución
El error está en el porcentaje de la región. Contar las encuestas juntas le da al Sur un peso de $300/500=60$ %, y le toca 30 %. Con los pesos de la población sale $35.5$ %, y $0.355\times80\,000=28\,400$ hogares.
:::

## Cuándo no vale
- **Con cuotas en la última etapa** no hay probabilidades conocidas. El peso depende de suponer que quienes aceptaron se parecen a los demás.
- **No recupera a quien no podía salir.** Si el distrito que más gasta no está en la lista, la Ciudad da 18.2 aunque ponderes.
- **No basta para calcular el error.** También hacen falta los estratos y los conglomerados.
- **Los pesos muy desiguales restan precisión:** ve [[desiguales|efecto de los pesos desiguales]].
- **El peso final de una encuesta tiene más pasos:** ve [[factor-expansion|factor de expansión paso a paso]].
- **En R,** los pesos se declaran junto con los estratos y los conglomerados: [[declarar-diseno]].

:::anota
$$\pi_i=0\;\Rightarrow\;w_i=\n{1}{\frac10}$$
1 abajo | no existe: nadie representa a quien no podía salir
:::

## Figura mismo-peso | Error de cuatro diseños con igual peso
Los cuatro diseños dan a cada hogar un peso de 9. Compara las montañas.

## En R
```r
zona <- data.frame(N = c(800000, 200000), n = c(600, 600), p = c(0.40, 0.60))
zona$w <- zona$N / zona$n
weighted.mean(zona$p, zona$n)            # 0.50
weighted.mean(zona$p, zona$n * zona$w)   # 0.44

library(survey)      # con una base real, el peso va junto con el diseño
# nest = TRUE si la numeración se repite entre estratos
d <- svydesign(ids = ~manzana, strata = ~estrato, weights = ~peso,
               nest = TRUE, data = base)
svymean(~aprueba, d)
```

## Para el informe
:::anota
"Los resultados se ponderaron por {1:el inverso de la probabilidad de selección}, porque la zona B fue {2:sobremuestreada}."
1 arriba | uno dividido entre la probabilidad de salir
2 abajo | tiene más entrevistas de las que le tocan por su gente
:::

## Dónde leerlo
- @lohr(2.4) introduce los pesos con la muestra simple. @lohr(3.3) los usa con estratos y @lohr(7.2) los calcula para una muestra compleja.
- La ficha técnica de la ENAHO define su factor básico de la misma manera, y luego lo ajusta.

## Explícalo sin mirar
1. Por qué el total ponderado acierta en promedio, con cualquier diseño.
1. Cuándo el promedio sin peso tiene sesgo y hacia dónde.
1. Por qué los pesos de cada etapa se multiplican.
1. Por qué pesos que suman un millón no dan un millón de entrevistas.
:::modelo Cuándo el promedio sin peso tiene sesgo y hacia dónde.
Tiene sesgo cuando la probabilidad de salir está relacionada con lo que se mide. Si salen más quienes tienen valores altos, el promedio sale alto. Ejemplo: dos zonas de 800 000 y 200 000 personas, con 600 entrevistas cada una, y 40 y 60 % de respuestas a favor. Sin peso sale 50 %. Con peso, 44 %.
- No basta con que las probabilidades sean distintas.
- Tienen que ir juntas con lo que se mide.
- El sesgo va hacia el grupo que aparece de más.
falta | Decir que ponderar siempre cambia el resultado. Si la probabilidad no va con la respuesta, los dos promedios apuntan al mismo valor.
:::
