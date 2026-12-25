---
en: Hansen-Hurwitz estimator, sampling with replacement
simbolos: [m, "pᵢ", "uₖ"]
alias: [muestreo con reemplazo, sorteo con reposición, muestreo con reposición, hansen-hurwitz, estimador de hansen y hurwitz, with replacement, PPS con reemplazo]
preguntas: ["¿Qué hago si una manzana salió sorteada dos veces?", "¿Por qué el programa supone que se sorteó con reemplazo?", "¿Cómo calculo el error sin conocer todas las probabilidades?"]
respuesta: "Es un sorteo donde cada extracción se hace con la lista completa. Cada una da su propia estimación del total, y el error sale de cuánto difieren."
formula: |
  $$\hat t=\frac1{\n{1}{m}}\sum_{k=1}^m\n{2}{\frac{y_k}{p_k}}$$
  1 abajo | extracciones
  2 arriba | el total, según la extracción $k$
  lee | cada extracción estima el total por su cuenta, y se promedian.
figura: con-reemplazo
apuesta:
  p: "Sorteas dos veces con la lista completa y sale la misma casa. ¿Cuántas veces cuenta?"
  o: ["Dos", "Una", "Se sortea otra vez"]
  x: "Cada extracción es una estimación aparte. Si se quita la repetida, el promedio deja de ser insesgado."
confunde:
  - [ultimo, "**\"Si una unidad sale dos veces, se cuenta una sola.\"** Es falso en este sorteo. Cuenta tantas veces como salió. La otra ficha lleva esta idea a una encuesta con varias etapas."]
---
## Notación
Cuatro casas gastan 2, 4, 6 y 8. Se hacen dos extracciones, siempre con las cuatro en la lista.

- $m$ | **Extracciones.** | $2$
- $p_i$ | **Probabilidad de la casa $i$ en cada extracción.** Suman 1. | $0.2,\;0.2,\;0.3,\;0.3$
- $u_k$ | **Total que estima la extracción $k$:** $y_k/p_k$. | Según la casa: $10,\;20,\;20,\;26.7$
- $V_1$ | **Varianza de una sola extracción.** | $33.3$
- $s_u^2$ | **Varianza de los $u_k$ de la muestra,** dividida entre $m-1$. | Con A y B, $50$

### Símbolos de fichas anteriores
- $t$ | **Total verdadero.** | $20$
- $y_i$ | **Gasto de la casa $i$.** | $2,\;4,\;6,\;8$

## Definición y supuestos
:::anota
$$V_1=\sum_i\n{1}{p_i}\Bigl(\n{2}{\frac{y_i}{p_i}}-t\Bigr)^2$$
1 abajo | qué tan seguido sale
2 arriba | lo que se estimaría con ella sola
:::
1. **Cada extracción usa la lista completa,** con las mismas probabilidades.
1. Una extracción no influye en otra.
1. Toda $p_i$ es mayor que cero.

## Teorema
### a. Es insesgado
$$E(\hat t\,)=t$$
### b. Su varianza
:::anota
$$V(\hat t\,)=\frac{\n{1}{V_1}}{\n{2}{m}}$$
1 arriba | la de una extracción
2 abajo | cada extracción más ayuda igual
:::
### c. La estimación de la varianza
:::anota
$$\hat V=\frac{\n{1}{s_u^2}}m$$
1 arriba | solo pide los $u_k$ que se vieron
:::
También es insesgada.

## Demostración
**El plan.** Cada extracción es una estimación completa del total. Son independientes y siguen la misma regla. Entonces $\hat t$ es un promedio común, y vale todo lo que ya se sabe de un promedio.

### 1. Una extracción acierta en promedio
:::anota
$$E(u_k)=\sum_i\n{1}{p_i}\cdot\frac{y_i}{\n{2}{p_i}}=\sum_iy_i=t$$
1 arriba | con qué probabilidad sale
2 abajo | se cancela
:::
El promedio de $m$ de ellas también acierta. **Queda probado (a).**
:::usa esperanza ficha
La esperanza de un promedio es el promedio de las esperanzas.
:::
:::cuenta En las cuatro casas
$0.2\cdot10+0.2\cdot20+0.3\cdot20+0.3\cdot26.7=20$.
:::
### 2. La varianza de una extracción
Es la distancia de cada valor posible al total, al cuadrado, con su probabilidad. Eso es $V_1$.
:::usa esperanza ficha
Una varianza es la esperanza de la distancia al cuadrado.
:::
:::cuenta En las cuatro casas
$0.2\cdot(10-20)^2+0+0+0.3\cdot(26.7-20)^2=20+13.3=33.3$.
:::
### 3. La varianza del promedio
Las extracciones son independientes, así que no hay covarianzas:
:::anota
$$V(\hat t\,)=\n{1}{\frac1{m^2}}\cdot\n{2}{m\,V_1}=\frac{V_1}m$$
1 abajo | el $1/m$ sale al cuadrado
2 arriba | se suman $m$ varianzas iguales
:::
**Queda probado (b).**
:::usa covarianza ficha
Si dos cantidades son independientes, la varianza de su suma es la suma de sus varianzas.
:::
:::cuenta Con dos extracciones
$33.3/2=16.7$. El error estándar es 4.1.
:::
### 4. La estimación con la muestra
Los $u_k$ son $m$ valores independientes con varianza $V_1$. Al dividir entre $m-1$, su varianza muestral acierta en promedio: $E(s_u^2)=V_1$. Se divide entre $m$. **Queda probado (c).**
:::usa n-1 ficha
Dividir entre uno menos corrige que las distancias se midan al promedio de la muestra.
:::
:::cuenta Si salen A y B
$s_u^2=(10-15)^2+(20-15)^2=50$, y $\hat V=25$. El promedio de las 16 muestras posibles, con sus probabilidades, es 16.7.
:::

## Un ejemplo resuelto
Con las mismas casas, se compara con sortear dos distintas, donde cada una tiene el doble de $p_i$ de salir:

| Sorteo | Varianza del total | Error estándar |
|:--|--:|--:|
| Con reemplazo | 16.7 | 4.1 |
| Sin reemplazo | 11.7 | 3.4 |

**Sin reemplazo se gana,** porque nunca se gasta una visita en repetir. La segunda cifra sale de la [[varianza-parejas|varianza por parejas]].

**¿Para qué sirve entonces?** Para calcular el error. En una encuesta grande se sortea sin reemplazo y se calcula como si fuera con reemplazo. Solo hacen falta los $u_k$, y no la probabilidad de cada pareja. Si se sortea una parte chica de la lista, los dos números casi coinciden.

:::anota
$$\hat V=\frac{\n{1}{s_u^2}}{m}$$
1 arriba | es lo que hace el programa con cada estrato
:::

## Problemas
### Error con tres extracciones
Tres distritos se sortearon con reemplazo. Cada uno, por su cuenta, estima 900, 1000 y 1100 hogares sin agua. ¿Cuál es el error estándar del total?
:::respuesta 57.7
Correcto.
:::
:::si 100
Esa es la desviación entre los tres. Falta dividirla entre $\sqrt3$.
:::
:::si 47.1
Al calcular la desviación dividiste entre 3, y va entre 2.
:::
:::pista
$s_u^2=(100^2+0+100^2)/2$.
:::
:::solución
$$\sqrt{\frac{10\,000}{3}}=57.7$$
:::
### Colegio que salió dos veces
En tres extracciones salió dos veces un colegio con 30 alumnos que trabajan y $p=0.1$. La otra fue uno con 50 y $p=0.2$. ¿Cuántos alumnos trabajan, según la muestra?
:::respuesta 283.3
Correcto.
:::
:::si 275
Contaste el colegio repetido una sola vez.
:::
:::si 850
Las sumaste. Cada una ya estima el total, así que se promedian.
:::
:::pista
Las tres estimaciones son 300, 300 y 250.
:::
:::solución
$$\frac{300+300+250}{3}=283.3$$
:::
### Manzana repetida en el campo
Una manzana salió sorteada dos veces. En cada manzana se entrevista a 10 hogares. ¿Qué se hace?
:::opciones
- Se eligen 20 hogares, en dos grupos de 10 al azar :: Correcto. Cada extracción lleva su propia submuestra, y hay dos estimaciones que comparar.
- Se entrevista a 10 y se cuentan una vez :: La manzana quedaría con la mitad del peso que le toca.
- Se cambia por la manzana vecina :: La vecina no salió. Al elegirla, su probabilidad deja de ser la del sorteo.
:::
:::pista
¿Cuántas estimaciones del total debe dar esa manzana?
:::
:::solución
La primera. Si no hay 20 hogares, se entrevista a los que hay y se cuentan con su peso. Se anota.
:::
### Lista chica
En un distrito hay 8 colegios y se sortean 6, sin repetir. El programa calcula como si fuera con reemplazo. ¿Qué pasa con el error?
:::opciones
- Sale bastante mayor que el verdadero :: Correcto. Se vio a casi todos, y el cálculo no lo toma en cuenta.
- Sale menor :: Es al revés. Sin repetir se conoce más.
- Sale igual :: Eso pasa cuando la muestra es una parte chica de la lista.
:::
:::pista
Si se visitara a los 8, ¿cuál sería el error?
:::
:::solución
La primera. Con probabilidades iguales se corrige con la [[fpc|parte de la lista que se vio]]: aquí el error verdadero es la mitad.
:::

## Cuándo no vale
- **Se vio una parte grande de la lista.** El error calculado así sale de más.
- **Una $p_i$ muy chica en una unidad grande.** Un solo $u_k$ enorme mueve el promedio y la varianza.
- **Se sorteó una sola unidad.** Con $m=1$ no hay $s_u^2$: ve [[estrato-solo|estratos con un solo conglomerado]].
- **Se quitan las repetidas.** Entonces hay que usar la probabilidad de salir al menos una vez, $1-(1-p_i)^m$, y otra fórmula: [[horvitz|Horvitz-Thompson]].

## En R
```r
y <- c(2, 4, 6, 8); p <- c(.2, .2, .3, .3); u <- y / p
V1 <- sum(p * (u - sum(y))^2); round(c(V1 = V1, con_2 = V1 / 2, EE = sqrt(V1 / 2)), 1)    # 33.3 16.7 4.1
g <- expand.grid(1:4, 1:4)                                    # las 16 muestras
round(sum(p[g[, 1]] * p[g[, 2]] * apply(g, 1, function(k) var(u[k]) / 2)), 1)             # 16.7
x <- c(900, 1000, 1100); round(sd(x) / sqrt(3), 1)            # 57.7
```

## Para el informe
:::anota
"Los errores estándar se calcularon {1:tratando los conglomerados como sorteados con reemplazo} dentro de cada estrato. Como se visitó {2:el 4 % de ellos}, {3:la diferencia es mínima}."
1 arriba | la aproximación usual
2 abajo | la parte de la lista que se vio
3 abajo | por qué se puede usar
:::

## Dónde leerlo
- @lohr(6.2) y @lohr(6.3), el sorteo con reposición en una y en dos etapas.
- <a href="https://online.stat.psu.edu/stat506/Lesson03" target="_blank" rel="noreferrer">Penn State, curso de muestreo, lección 3</a>, abierto y en inglés. Los dos estimadores con ejemplos resueltos.

## Explícalo sin mirar
1. Por qué cada extracción estima el total por su cuenta.
1. Por qué una unidad repetida cuenta dos veces.
1. Por qué el programa calcula como si fuera con reemplazo.
1. Cuándo ese cálculo se aleja del error verdadero.
:::modelo Por qué el programa calcula como si fuera con reemplazo.
Porque así le basta con lo que estimó cada conglomerado. Sin reemplazo necesitaría la probabilidad de cada pareja, que casi nunca viene en la base.
- El error sale de cuánto difieren los conglomerados entre sí.
- Suele dar un poco de más, que es el lado prudente.
- Si se sorteó una parte chica de la lista, casi no cambia.
falta | Decir que la muestra se sorteó con reemplazo. Casi nunca es así: es una manera de calcular.
:::
