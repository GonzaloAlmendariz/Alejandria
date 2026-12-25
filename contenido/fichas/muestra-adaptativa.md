---
en: adaptive cluster sampling
simbolos: [n_1, "ȳ*", "m_i"]
alias: [muestreo adaptativo, conglomerados adaptativos, redes, población rara y agrupada, talleres clandestinos, focos, brotes, adaptive cluster sampling, Thompson]
preguntas: ["¿Cómo muestreo algo raro que aparece junto?", "Si encuentro un caso, ¿puedo mirar a los vecinos?", "¿Cómo no contar de más cuando busco alrededor?"]
respuesta: "Es sortear lugares y, cuando uno tiene lo que buscas, mirar también a sus vecinos. El hallazgo cuenta con el promedio de todo su grupo, para no inflar el total."
formula: |
  $$\hat\mu=\frac1{\n{1}{n_1}}\sum_{i=1}^{n_1}\n{2}{\bar y_i^{\,*}}$$
  1 abajo | los lugares del primer sorteo
  2 arriba | el promedio de la red de cada uno
  lee | cambia cada lugar sorteado por el promedio de su red, y promedia. Los vecinos no entran como lugares nuevos.
figura: muestra-adaptativa
apuesta:
  p: "Sorteas manzanas. En una hay talleres, miras a sus vecinas y encuentras muchos más. Promedias todas las manzanas visitadas. ¿Qué pasa?"
  o: ["Sale un promedio inflado", "Sale bien, viste más manzanas", "Sale un promedio muy bajo"]
  x: "Fuiste a buscar donde ya sabías que había. Esas manzanas quedan de más en el promedio."
confunde:
  - [referidos, "**\"Buscar alrededor de un caso siempre arruina la muestra.\"** Es falso si la regla se fija antes, si se sigue hasta el final y si el cálculo usa redes. En los referidos es la gente quien elige a los siguientes, y esas probabilidades no se conocen."]
---
## Notación
Son cuatro manzanas en fila, con 0, 0, 2 y 6 talleres. La regla es: si una manzana tiene al menos un taller, se visitan sus vecinas.

- $y_i$ | **Los talleres** de la manzana $i$. | $0,0,2,6$
- **Red** | Las manzanas con talleres que están juntas. Una manzana sin talleres es una red de una. | $\{1\},\{2\},\{3,4\}$
- $m_i$ | **Cuántas manzanas tiene la red** de la manzana $i$. | $1,1,2,2$
- $\bar y_i^{\,*}$ | **El promedio de esa red.** Se lee "y barra asterisco". | $0,0,4,4$
- $n_1$ | **Las manzanas del primer sorteo.** | $2$
- **Borde** | Una manzana sin talleres a la que se llegó por ser vecina. | la 2, si salió la 3

### Símbolos de fichas anteriores
- $\mu,\ N$ | **El promedio real y el número de manzanas.** | $2$ y $4$
- $S^2,\ S_*^2$ | **La varianza** de $y$ y la de $\bar y^{\,*}$. | $8$ y $\tfrac{16}3$

:::anota
$$\bar y_3^{\,*}=\frac{\n{1}{2+6}}{\n{2}{2}}=4$$
1 arriba | los talleres de toda la red
2 abajo | las manzanas de la red
:::

## Definición y supuestos
Los pasos:

1. Se sortean $n_1$ manzanas, todas con la misma probabilidad y sin repetir.
1. Si una cumple la condición, se visitan sus vecinas. Si alguna de ellas también cumple, se visitan las suyas, y así hasta que alrededor no quede ninguna que cumpla.
1. Cada manzana del primer sorteo se cambia por el promedio de su red.

Se supone que **ser vecino es mutuo** y que la búsqueda llega siempre al final. Así, entrar por cualquier manzana de una red la descubre completa.

**Los bordes se visitan y se anotan, pero no entran en la cuenta,** salvo que hayan salido en el primer sorteo.

## Teorema
### a. No se desvía
:::anota
$$E(\hat\mu)=\n{1}{\mu}$$
1 abajo | el promedio real de todas las manzanas
:::
### b. Su varianza
:::anota
$$V(\hat\mu)=\Bigl(1-\frac{n_1}N\Bigr)\frac{\n{1}{S_*^2}}{n_1}$$
1 arriba | cuánto varían los promedios de red
:::
### c. Nunca es peor que quedarse con el primer sorteo
:::anota
$$\n{1}{S_*^2}\le\n{2}{S^2}$$
1 abajo | con los promedios de red
2 arriba | con cada manzana por separado
:::

## Demostración
**El plan.** Cambiar cada manzana por el promedio de su red no altera el total. Con ese cambio, el estimador es el promedio de una muestra simple cualquiera, y todo lo conocido vale. Al final se separa la varianza en lo que varía entre redes y lo que varía dentro.

### 1. El total no cambia
Una red de $m$ manzanas que suman $T$ aporta $T$ al total. Al cambiar cada una por $T/m$, aporta
:::anota
$$\n{1}{m}\cdot\n{2}{\frac Tm}=T$$
1 abajo | las manzanas de la red
2 arriba | lo que se le pone a cada una
:::
Vale para todas las redes, así que el promedio de los $\bar y_i^{\,*}$ sobre las $N$ manzanas es $\mu$.
:::usa sumatorias
Una suma se puede hacer por grupos y el resultado es el mismo.
:::
:::cuenta En las cuatro manzanas
$0+0+4+4=8$, igual que $0+0+2+6$. El promedio es 2 con las dos listas.
:::
### 2. Es un promedio de muestra simple
Las $n_1$ manzanas son una muestra aleatoria simple. A cada una le corresponde un valor fijo, $\bar y_i^{\,*}$, que no depende de qué otras salieron. Entonces $\hat\mu$ es el promedio simple de esos valores. **Quedan probados (a) y (b),** con lo que ya se sabe de un promedio.
:::usa error-estandar ficha
El promedio de una muestra simple no se desvía, y su varianza es $(1-n/N)S^2/n$.
:::
:::cuenta En las cuatro manzanas
Con $n_1=2$ hay 6 muestras. Los estimadores son 0, 2, 2, 2, 2 y 4: el promedio es 2. La varianza es $(4+4)/6=\tfrac43$, igual que $\bigl(1-\tfrac24\bigr)\cdot\tfrac{16}3\cdot\tfrac12$.
:::
### 3. Entre redes y dentro de redes
La distancia de cada manzana al promedio real se parte en dos: hasta su red, y de su red a $\mu$. Los productos cruzados suman cero dentro de cada red:
:::anota
$$\sum(y_i-\mu)^2=\n{1}{\sum(\bar y_i^{\,*}-\mu)^2}+\n{2}{\sum(y_i-\bar y_i^{\,*})^2}$$
1 abajo | entre redes
2 arriba | dentro de cada red, nunca negativa
:::
Se divide entre $N-1$, y queda $S^2=S_*^2$ más algo que no es negativo. **Queda probado (c).**
:::usa entre-dentro
La variación total es la que hay entre grupos más la que hay dentro.
:::
:::cuenta En las cuatro manzanas
$24=16+8$. Entre $3$: $8=\tfrac{16}3+\tfrac83$. La varianza baja de 2 a $\tfrac43$.
:::

## Un ejemplo resuelto
Son datos inventados. Un distrito tiene 400 manzanas y se buscan talleres sin licencia. Se sortean 40.

- 36 no tienen ninguno.
- Una cae en una red de 5 manzanas con 40 talleres.
- Dos caen en una misma red de 3 manzanas con 12 talleres.
- Una tiene 3 talleres y ninguna vecina con talleres.

:::anota
$$\frac{\n{1}{8}+\n{2}{4+4}+3}{\n{3}{40}}=0.475$$
1 arriba | 40 talleres entre 5 manzanas
2 arriba | la misma red, contada dos veces
3 abajo | las del primer sorteo, con las 36 en cero
:::
**Son $400\cdot0.475=190$ talleres.** El error estándar es 94, así que el margen es muy amplio. Buscar alrededor ayuda, y lo raro sigue siendo raro: aquí todo depende de cuatro manzanas.

**La cuenta equivocada.** Se visitaron 57 manzanas, contando vecinas y bordes, y se vieron 55 talleres. El promedio $55/57$ por 400 daría 386, **el doble**.

## Problemas
### Total con una red
De 100 manzanas sorteas 10. Nueve no tienen casos. La otra cae en una red de 4 manzanas con 20 casos. ¿Cuántos casos estimas en total?
:::respuesta 50 casos
Correcto.
:::
:::si 200
Usaste los 20 casos de la red como si fueran de una sola manzana. Le toca el promedio, que es 5.
:::
:::si 20
Esos son los que viste. Falta estimar las manzanas que no salieron.
:::
:::pista
¿Cuál es el promedio de la red?
:::
:::solución
$$100\cdot\frac{20/4}{10}=100\cdot0.5=50$$
:::
### Dos entradas a la misma red
De 200 manzanas sorteas 20. Dos caen en la misma red, de 3 manzanas y 12 casos. Las otras 18 no tienen casos. ¿Cuál es el total estimado?
:::respuesta 80 casos
Correcto.
:::
:::si 40
Contaste la red una vez. Dos de tus manzanas sorteadas están en ella, y cada una lleva su 4.
:::
:::si 240
Usaste el total de la red, 12, en cada una. Va el promedio.
:::
:::pista
Hay veinte valores para promediar: dos son 4 y el resto, cero.
:::
:::solución
$$200\cdot\frac{4+4}{20}=80$$
:::
### Manzanas del borde
Al seguir una red llegas a una manzana vecina sin casos. No estaba en el primer sorteo. ¿Qué haces con ella?
:::opciones
- La anotas, y no entra en el promedio :: Correcto. Solo entran las del primer sorteo. Sirvió para saber que la red terminaba ahí.
- La agregas al promedio como un cero :: Llegaste a ella por estar junto a un caso, no por sorteo. Agregarla cambia el resultado sin una probabilidad conocida.
- La cambias por el promedio de la red vecina :: No cumple la condición, así que no es parte de esa red.
:::
:::pista
¿Cuántos valores se promedian?
:::
:::solución
La primera. Siempre se divide entre $n_1$.
:::
### Cuándo conviene
¿En cuál de estos casos ayuda más buscar alrededor?
:::opciones
- Viviendas con un oficio poco común, concentradas en tres barrios :: Correcto. Es raro y está junto: dentro de una red los valores cambian mucho, y eso es lo que se gana.
- Hogares con televisor, en toda la ciudad :: Casi todas las manzanas cumplen. La búsqueda no terminaría nunca.
- Personas zurdas, repartidas por igual :: Es poco común y no está junto. Los vecinos de una persona zurda no dicen nada.
:::
:::pista
Hacen falta dos condiciones a la vez.
:::
:::solución
La primera. Tiene que ser raro y además agrupado.
:::

## Cuándo no vale
- **No sabes cuánto costará.** Una red grande puede comerse el presupuesto. Si cortas a la mitad, el resultado (a) deja de valer, así que la condición se elige exigente.
- **Con pocas redes el margen engaña.** Si casi todo es cero, el intervalo habitual cubre menos de lo que dice. Un estudio de 2024 lo encontró en simulaciones.
- **Si no toca ninguna red,** la estimación es cero. Eso no prueba que no haya casos.
- **Los vecinos deben ser claros:** las cuatro manzanas de al lado, o las ocho con las esquinas. Se fija antes.
- **Con personas que se esconden,** visitar la zona puede avisar a las demás o ponerlas en riesgo.

## En R
```r
N <- 400; n1 <- 40
red <- c(40/5, 12/3, 12/3, 3, rep(0, 36))   # el promedio de red de cada manzana sorteada
mu <- mean(red); ee <- sqrt((1 - n1/N) * var(red) / n1)
round(c(mu = mu, total = N * mu, ee = N * ee), 3)      # 0.475 190 94.1
round(N * 55 / 57)                                      # 386, la cuenta equivocada
```

## Para el informe
:::anota
"Se sortearon 40 manzanas y, {1:donde hubo talleres, se visitaron las vecinas hasta no encontrar más}. Se estiman {2:unos 190 talleres, con un margen muy amplio}, porque el resultado depende de cuatro de esas manzanas."
1 arriba | la regla, fijada antes de salir
2 abajo | aproximado, y dicho así
:::

## Dónde leerlo
- <a href="https://www.math.ku.dk/bibliotek/arkivet/preprints-fra-ims/1989/preprint_1989_-_no_5_thompson__steven_k._-_adaptive_cluster_sampling.pdf" target="_blank" rel="noreferrer">Thompson (1989)</a>, abierto y en inglés. Es el trabajo donde se propuso el método, con otro estimador además de este.
- <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2024002/article/00014-eng.pdf" target="_blank" rel="noreferrer">Statistics Canada (2024)</a>, abierto y en inglés. Muestra dónde fallan los intervalos con poblaciones raras.
- @lohr(14.1) trata el muestreo de poblaciones raras.

## Explícalo sin mirar
1. Por qué no se promedian todas las manzanas visitadas.
1. Qué es una red y qué es un borde.
1. Por qué cambiar cada valor por el promedio de su red no altera el total.
1. Qué dos condiciones hacen que convenga.
:::modelo Por qué no se promedian todas las manzanas visitadas.
A las vecinas llegué porque ya había encontrado algo al lado. Esas manzanas tienen más casos que las demás, y si las sumo como si fueran sorteadas, el promedio sube. Por eso cada manzana del primer sorteo entra una vez, con el promedio de su red.
- Las vecinas no entraron por sorteo.
- Tienen más casos que una manzana cualquiera.
- Se divide siempre entre las del primer sorteo.
falta | Decir solo que se cuenta doble. El problema es que se buscó donde ya se sabía que había.
:::
