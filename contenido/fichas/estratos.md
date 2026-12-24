---
en: stratified sampling
simbolos: [h, "Nₕ", "nₕ", "Wₕ"]
alias: [estratificar, muestreo estratificado, estratificación, stratification, stratum, strata, estrato, muestra por distritos, muestra por región, efecto de la estratificación]
preguntas: ["¿Para qué divido la muestra en estratos?", "¿Cómo calculo el error de una muestra estratificada?", "¿Cuándo no sirve estratificar?"]
respuesta: "Son grupos que cubren a toda la población y de los que siempre sacas gente. La diferencia entre ellos deja de contar como error."
formula: |
  $$\begin{aligned}&V(\bar y_{\text{str}})\\[2pt]&\quad=\n{1}{\sum_h}\n{2}{W_h^2}\,\n{3}{\Bigl(1-\frac{n_h}{N_h}\Bigr)}\frac{\n{4}{S_h^2}}{\n{5}{n_h}}\end{aligned}$$
  1 abajo | suma distrito por distrito
  2 arriba | su parte de la población, al cuadrado
  3 abajo | se achica si visitas a casi todos
  4 arriba | qué tan distintas son sus casas entre sí
  5 abajo | cuántas visitas ahí
  lee | la varianza del promedio de cada estrato, por su parte de la población al cuadrado, y todo sumado.
figura: estratos-ciudad
calculadora: estratos
apuesta:
  p: "Las manzanas son muy parejas por dentro y muy distintas entre sí. ¿Cómo conviene usarlas para ganar precisión?"
  o: ["Como estratos: unos pocos hogares de cada manzana", "Como conglomerados: unas pocas manzanas completas", "Da igual, son las mismas manzanas"]
  x: "Si visitas todas, la diferencia entre manzanas ya no depende del azar. Si visitas unas pocas, depende todo de cuáles te tocaron."
confunde:
  - [conglomerados, "**\"Usar grupos siempre mejora la precisión.\"** Es falso. En los estratos entras a todos los grupos y sorteas adentro, y el error suele bajar. En los conglomerados sorteas los grupos, y suele subir."]
  - [entre-dentro, "Es la herramienta de la demostración: parte la varianza en entre grupos y dentro de ellos."]
---
## Notación
Las cuatro casas gastan 2, 4, 6 y 8. A y B están en una calle, C y D en otra. Sorteas una de cada calle.
:::anota
$$\bar y_{\text{str}}=\n{1}{\sum_h}\n{2}{W_h}\,\n{3}{\bar y_h}$$
1 abajo | la $h$ recorre las calles, no las casas
2 arriba | qué parte de las casas está en esa calle
3 abajo | el promedio de las que visitaste ahí
:::
- $h$ | **Un estrato.** | cada calle
- $N_h,\;n_h$ | **Cuántos hay y cuántos entrevistas** en el estrato $h$. | $2$ y $1$
- $W_h=N_h/N$ | **Qué parte de la población es.** | $\tfrac12$
- $\bar y_{\mathcal Uh}$ | **El promedio real del estrato.** | $3$ y $7$
- $\bar y_h$ | **El promedio de tu muestra** en ese estrato. | cambia
- $S_h^2$ | **La varianza dentro del estrato,** entre $N_h-1$. | $2$ y $2$
- $\bar y_{\text{str}}=\sum_hW_h\bar y_h$ | **El promedio estratificado.** | con A y D, $\tfrac12\cdot2+\tfrac12\cdot8=5$
- $f=n/N$ | **Qué parte de la población entrevistas.** | $\tfrac12$
- $V_{\text{prop}}$ | **La varianza con reparto proporcional.** $V_{\text{simple}}$ es la de una muestra simple. | $\tfrac12$ y $\tfrac53$

### Símbolos de fichas anteriores
- $\bar y_{\mathcal U}$ | **El promedio real de todos.** | $5$

## Figura recorrido-estratos | Muestra con una casa por calle
Las cuatro casas, sorteadas con calles y sin ellas. Al visitar una casa por calle, algunas muestras dejan de ser posibles.

## Definición y supuestos
:::boceto calles 2 4 6 8

Los **estratos** parten a la población: cada unidad está en uno y solo en uno. En cada estrato haces una muestra simple, y los sorteos son independientes.

Se supone que:
1. Sabes de antemano a qué estrato pertenece cada unidad, y cuánto mide cada estrato.
1. Todos los estratos tienen muestra: $n_h\ge1$. Para estimar el error hace falta $n_h\ge2$.

## Teorema
### a. Promedio insesgado
:::anota
$$E(\n{1}{\bar y_{\text{str}}})=\n{2}{\bar y_{\mathcal U}}$$
1 arriba | el promedio que armas con tus estratos
2 abajo | el de toda la población
:::
### b. Varianza del promedio
:::anota
$$V(\bar y_{\text{str}})=\sum_h\n{1}{W_h^2}\Bigl(1-\frac{n_h}{N_h}\Bigr)\n{2}{\frac{S_h^2}{n_h}}$$
1 arriba | un estrato con la mitad de la gente cuenta un cuarto
2 abajo | solo la variación de dentro; la de entre estratos no aparece
lee | en cada estrato, qué tan distintas son sus casas entre cuántas visitaste, por su tamaño al cuadrado. Luego sumas todo.
:::
Solo aparece la variación de dentro.
### c. Ganancia frente a la muestra simple
Con reparto proporcional, $n_h=nW_h$, y $f=n/N$,
:::anota
$$\begin{aligned}&V_{\text{simple}}-V_{\text{prop}}\\&\quad=\frac{1-f}n\Bigl(\n{1}{S^2}-\n{2}{\sum_hW_hS_h^2}\Bigr)\end{aligned}$$
1 arriba | qué tan distintas son todas las casas
2 abajo | qué tan distintas son dentro de su estrato, en promedio
:::
### d. Origen de la ganancia
El paréntesis de (c) es
:::anota
$$\begin{aligned}&\frac1{N-1}\Bigl[\n{1}{\sum_hN_h(\bar y_{\mathcal Uh}-\bar y_{\mathcal U})^2}\\&\qquad\quad-\n{2}{\sum_h(1-W_h)S_h^2}\Bigr]\end{aligned}$$
1 arriba | qué tan lejos está cada estrato del promedio total
2 abajo | un descuento, casi siempre chico
:::
Crece con la distancia entre estratos.

## Demostración
**El plan.** Cada estrato es una muestra simple aparte, con su propio sorteo. Por eso el promedio y la varianza se arman sumando los de cada estrato según su tamaño. Para medir la ganancia, esa varianza se resta de la de una muestra simple. La partición entre y dentro muestra de dónde sale: de la distancia entre estratos.

### 1. Promedio de cada estrato
Dentro de un estrato tienes una muestra simple, así que $E(\bar y_h)=\bar y_{\mathcal Uh}$. Al sumar con los pesos $W_h$, que son fijos,
:::anota
$$E(\bar y_{\text{str}})=\sum_h\n{1}{W_h}\,\n{2}{\bar y_{\mathcal Uh}}=\bar y_{\mathcal U}$$
1 arriba | fijo: lo sabes antes de sortear
2 abajo | el centro de $\bar y_h$ es el promedio real del estrato
:::
El último paso es el promedio de los promedios, con el tamaño de cada grupo. **Queda probado (a).**
:::usa promedio-grupo a
El promedio total es la suma de los promedios de grupo por su parte de la población.
:::
:::cuenta En las cuatro casas
$\tfrac12\cdot3+\tfrac12\cdot7=5$.
:::
### 2. Suma de varianzas
Los sorteos de cada estrato son independientes. La varianza de la suma es la suma de las varianzas, cada una con su constante al cuadrado:
:::anota
$$V\Bigl(\sum_h\n{1}{W_h}\bar y_h\Bigr)=\sum_h\n{2}{W_h^2}\,V(\bar y_h)$$
1 arriba | una constante
2 abajo | sale de la varianza al cuadrado
:::
Y $V(\bar y_h)$ es la de una muestra simple de $n_h$ entre $N_h$. **Queda probado (b).**
:::usa error-estandar b
La varianza del promedio en una población finita, aplicada a cada estrato.
:::
:::cuenta En las cuatro casas
$\tfrac14\cdot\tfrac12\cdot2+\tfrac14\cdot\tfrac12\cdot2=\tfrac12$. Con una muestra simple de dos casas era $\tfrac53$.
:::
### 3. Reparto proporcional
Si $n_h=nW_h$, la fracción $n_h/N_h$ es $f$ en todos los estratos, y $W_h^2/n_h=W_h/n$. La fórmula (b) queda
:::anota
$$V_{\text{prop}}=\sum_h\n{1}{\frac{W_h^2}{n_h}}(1-f)S_h^2=\frac{1-f}{\n{2}{n}}\sum_h\n{3}{W_h}S_h^2$$
1 arriba | $n_h$ es $nW_h$: una $W_h$ se cancela
2 abajo | la $n$ sale de la suma
3 arriba | y queda una sola
:::
La simple es $\tfrac{1-f}nS^2$. Resta. **Queda probado (c).**
:::cuenta En las cuatro casas
$\tfrac{1/2}2\bigl(\tfrac12\cdot2+\tfrac12\cdot2\bigr)=\tfrac12$, el mismo número del paso 2.
:::
:::nota Comparación con igual tamaño
Es la misma cantidad de gente. Solo cambia $S^2$ por el promedio de las varianzas de dentro.
:::
### 4. Separación de la suma de cuadrados
La suma de cuadrados total es la de dentro más la de entre:
:::anota
$$\n{1}{(N-1)S^2}=\n{2}{\sum_h(N_h-1)S_h^2}+\n{3}{\sum_hN_h(\bar y_{\mathcal Uh}-\bar y_{\mathcal U})^2}$$
1 abajo | todas las distancias al promedio total
2 arriba | cada casa contra el promedio de su estrato
3 abajo | cada estrato contra el promedio total
:::
Resta $(N-1)\sum_hW_hS_h^2$. A cada $S_h^2$ lo acompaña entonces
:::anota
$$\n{1}{(N_h-1)}-\n{2}{(N_h-W_h)}=W_h-1=\n{3}{-(1-W_h)}$$
1 arriba | lo que ya tenía
2 abajo | lo que restas: $(N-1)W_h$
3 arriba | negativo: por eso el descuento
:::

Divide entre $N-1$. **Queda probado (d).**
:::usa entre-dentro a
Partir la variación en entre y dentro.
:::
:::cuenta En las cuatro casas
Entre: $2\cdot4+2\cdot4=16$. Se resta $\tfrac12\cdot2+\tfrac12\cdot2=2$. Queda $14/3$. Por $\tfrac{1/2}2$ da $\tfrac76$, que es $\tfrac53-\tfrac12$.
:::

## Un ejemplo resuelto
**La Ciudad, con 100 hogares y 25 por distrito.** Los distritos tienen 225 hogares cada uno y las varianzas de dentro son 26.2, 24.2, 26.6 y 28.6, con promedio 26.4. La de toda la ciudad es 81.4.
:::anota
$$\sqrt{\tfrac89\cdot\frac{\n{1}{81.4}}{100}}\approx\n{2}{0.85}\qquad\sqrt{\n{3}{\tfrac89}\cdot\frac{\n{4}{26.4}}{100}}\approx0.48$$
1 arriba | la varianza de toda la ciudad
2 abajo | soles de error, sorteando de toda la ciudad
3 abajo | visitas a 100 de 900: quedan 8 de cada 9
4 arriba | la de dentro de los distritos; lo demás ya no cuenta
:::

Para llegar a 0.48 con una muestra simple harían falta unos 250 hogares.
:::nota Pérdida de precisión
Si los estratos no se distinguen, el paréntesis de (d) sale un poco negativo y estratificar empeora el error. La pérdida suele ser muy chica.
:::

## Problemas
### Error estándar con dos estratos
Dos estratos con la mitad de la población cada uno. En los dos entrevistas a 50 y la población es enorme. Las varianzas son 100 y 300. ¿Cuál es el error estándar del promedio total?
:::respuesta 1.414 0.01
Correcto.
:::
:::si 2.828 sin-pesos
Faltan los pesos: la varianza de cada estrato se multiplica por 1/4, el cuadrado de su parte de la población.
:::
:::si 2 sin-raiz
Falta sacar la raíz, o los pesos van sin elevar al cuadrado. Los dos caminos dan 2.
:::
:::pista
$\tfrac14\cdot\tfrac{100}{50}+\tfrac14\cdot\tfrac{300}{50}$.
:::
:::gemelo gemelo-estratos
:::
:::solución
:::anota
$$\n{1}{\tfrac14}\cdot\frac{100}{50}+\tfrac14\cdot\n{2}{\frac{300}{50}}=0.5+1.5=2\qquad\n{3}{\sqrt2}\approx1.414$$
1 arriba | media población, al cuadrado
2 abajo | el segundo estrato pone la mayor parte del error
3 arriba | de varianza a error estándar
:::
:::
### Variable para estratificar
Quieres medir el gasto en salud. ¿Qué característica usarías para formar los estratos?
:::opciones
- El nivel socioeconómico de la zona :: Correcto. Va con el gasto, así que los estratos quedan distintos entre sí y parejos por dentro.
- La letra inicial del apellido :: No tiene relación con el gasto. Los estratos saldrían iguales y no ganarías nada.
- Si la persona gastó mucho el mes pasado, según lo que diga :: Serviría, pero no lo sabes antes de sortear.
:::
:::pista
Hace falta que lo sepas antes y que vaya con lo que mides.
:::
:::solución
La primera.
:::
### Muestra simple equivalente
La varianza de toda la población es 50. Con estratos proporcionales, el promedio de las varianzas de dentro es 30. ¿A cuántas entrevistas de una muestra simple equivalen 600 estratificadas?
:::respuesta 1000
Correcto: 600 × 50/30.
:::
:::si 360
Al revés: con estratos necesitas menos gente para el mismo error.
:::
:::pista
Iguala $30/600$ con $50/n$.
:::
:::solución
:::anota
$$\n{1}{\frac{30}{600}}=\n{2}{\frac{50}{n}}\;\Rightarrow\;n=1000$$
1 arriba | con estratos
2 abajo | muestra simple: más variación, así que pide más gente
:::
:::
### Una entrevista por estrato
En un diseño con 200 estratos y una sola entrevista en cada uno, ¿qué no puedes hacer?
:::opciones
- Estimar el error sin supuestos adicionales :: Correcto. Con un dato no hay variación que medir dentro del estrato. Se suelen juntar estratos vecinos de dos en dos.
- Estimar el promedio :: El promedio sale bien y sigue siendo insesgado.
- Nada, funciona como los demás :: Intenta calcular $s_h^2$ con un solo dato: divides entre cero.
:::
:::pista
¿Cuánto vale $n_h-1$?
:::
:::solución
La primera. Juntar estratos parecidos suele dar un error algo más grande que el real, lo que da un resultado conservador.
:::
### Estratos con promedios iguales
Demuestra con (d) que, si todos los promedios de estrato son iguales y hay más de un estrato con variación, el reparto proporcional da más varianza que la muestra simple.
:::pista
¿Qué queda en el numerador?
:::
:::solución
La primera suma es cero. Queda $-\sum_h(1-W_h)S_h^2/(N-1)$, que es negativo si algún $S_h^2>0$ y $W_h<1$. Entonces $V_{\text{simple}}<V_{\text{prop}}$. Con $N$ grande el número es minúsculo, porque divide entre $N-1$.
:::
### Cálculo ajeno de un margen por zonas
En una ciudad, el 60 % de los hogares está en la zona A y el 40 % en la zona B. Se encuestó a 90 y a 60, con varianzas de 225 y 400. Las dos zonas son muy grandes. Una línea del cálculo tiene un error y las siguientes arrastran su resultado. ¿En cuál empieza?
:::calculo 3
- Peso de cada zona | $0.60$ y $0.40$
- Varianza de cada promedio | $225/90=2.50$ y $400/60=6.67$
- Varianza del promedio total | $0.60\times2.50+0.40\times6.67=4.17$
- Error estándar | $\sqrt{4.17}=2.04$
- Margen al 95 % | $1.96\times2.04=4.00$
corrige | $0.36\times2.50+0.16\times6.67=1.97$ | Los pesos van al cuadrado cuando multiplican una varianza. El margen es 2.75, no 4.00.
:::
:::pista
Revisa qué le pasa a un peso cuando sale de una varianza.
:::
:::solución
El error está en la varianza del promedio total. $V(W\bar y)=W^2V(\bar y)$, así que entran $0.60^2=0.36$ y $0.40^2=0.16$. Queda $1.97$, con error estándar de $\sqrt{1.97}=1.40$ y margen de $2.75$.
:::

## Cuándo no vale
- **Si formas los grupos después de encuestar,** es [[calibracion|posestratificación]]. Se parece, pero los $n_h$ ya no son fijos.
- **Si analizas la base sin decir cuáles eran los estratos,** el error te sale más grande que el real y pierdes la ganancia de precisión.
- **Si el reparto no es proporcional,** el promedio simple tiene sesgo. Usa los pesos.

:::anota
$$w=\frac{\n{1}{N_h}}{\n{2}{n_h}}$$
1 arriba | casas del estrato
2 abajo | cuántas visitaste ahí
:::

## En R
```r
W <- c(0.5, 0.5); S2 <- c(100, 300); n <- c(50, 50)
sqrt(sum(W^2 * S2 / n))    # 1.41

library(survey)
d <- svydesign(ids = ~1, strata = ~distrito, fpc = ~N_distrito, data = base)
svymean(~gasto, d)
```

## Para el informe
:::anota
"Muestra {1:estratificada por distrito}, con {2:asignación proporcional} y selección aleatoria simple dentro de cada estrato."
1 arriba | salió gente de todos los distritos
2 abajo | al distrito con el doble de casas, el doble de entrevistas
:::

## Dónde leerlo
@lohr(3.1) y @lohr(3.2) desarrollan el diseño y su varianza. @lohr(3.4) trata el reparto.

## Explícalo sin mirar
1. Por qué la diferencia entre estratos no entra en el error.
1. Qué característica tiene que tener un buen estrato.
1. Cuándo estratificar empeora las cosas, y cuánto.
1. Por qué hacen falta dos entrevistas por estrato.
:::modelo Por qué la diferencia entre estratos no entra en el error.
El error viene de lo que podría cambiar si se repite el sorteo. Todos los estratos se visitan siempre, y cada uno entra con su parte de la población. Lo único que cambia de una muestra a otra es qué hogares salen dentro de cada estrato. Por eso solo cuenta la variación de dentro.
- Todos los estratos aparecen en todas las muestras.
- Sus pesos son fijos.
- Solo cambian los hogares de dentro.
falta | Decir que los estratos se parecen. Es al revés: conviene que sean distintos entre sí.
:::
