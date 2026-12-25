---
en: Sen-Yates-Grundy variance
simbolos: ["πᵢⱼ", "Dᵢⱼ"]
alias: [varianza por parejas, varianza de sen yates grundy, sen-yates-grundy, yates y grundy, probabilidad conjunta, probabilidad de inclusión conjunta, varianza negativa, joint inclusion probability]
preguntas: ["¿Por qué el programa da una varianza negativa?", "¿Cómo se calcula el error si cada unidad tiene su probabilidad?", "¿Para qué sirve la probabilidad de que dos salgan juntas?"]
respuesta: "Es otra forma de escribir la varianza de un total cuando siempre salen n unidades. Compara cada pareja, y se ve cuándo el error es cero."
formula: |
  $$V(\hat t\,)=\sum_{i<j}\n{1}{(\pi_i\pi_j-\pi_{ij})}\n{2}{\Bigl(\frac{y_i}{\pi_i}-\frac{y_j}{\pi_j}\Bigr)^2}$$
  1 abajo | cuánto menos salen juntas de lo que saldrían por separado
  2 arriba | cuánto difieren los aportes de las dos
  lee | por cada pareja, cuánto se evitan, por la distancia entre sus aportes al cuadrado.
figura: varianza-parejas
apuesta:
  p: "Dos unidades salen con probabilidades distintas, y su dato dividido entre su probabilidad da lo mismo. ¿Cuánto suma esa pareja a la varianza?"
  o: ["Nada", "Depende de cuántas veces salen juntas", "Lo mismo que las demás"]
  x: "Si las dos aportan igual al total, da lo mismo cuál salga."
confunde:
  - [horvitz, "**\"Si dos unidades salen juntas muchas veces, la varianza sube.\"** Es falso. Depende de si sus aportes se parecen. En la otra ficha está la suma que estima el total. Aquí, cuánto cambia esa suma de una muestra a otra."]
---
## Notación
Cuatro casas gastan 2, 4, 6 y 8. Se sortean dos. Las dos últimas son más grandes y tienen más probabilidad.

- $\pi_i$ | **Probabilidad de que salga la casa $i$.** | $0.4,\;0.4,\;0.6,\;0.6$
- $\pi_{ij}$ | **Probabilidad de que salgan juntas la $i$ y la $j$.** | A y D: $0.15$
- $z_i$ | **Aporte de la casa $i$ al total, si sale:** $y_i/\pi_i$. | $5,\;10,\;10,\;13.3$
- $D_{ij}$ | **Cuánto se evitan la $i$ y la $j$:** $\pi_i\pi_j-\pi_{ij}$. | A y D: $0.24-0.15=0.09$

Las seis parejas salen con estas probabilidades: A y B, 0.10; C y D, 0.30; las otras cuatro, 0.15.

### Símbolos de fichas anteriores
- $y_i$ | **Gasto de la casa $i$.** | $2,\;4,\;6,\;8$
- $\hat t$ | **Total estimado:** la suma de los aportes de las que salieron. | Con A y D, $18.3$
- $n$ | **Casas que salen.** | $2$

## Definición y supuestos
1. **Salen siempre $n$ unidades,** ni más ni menos.
1. Toda $\pi_i$ es mayor que cero.
1. Para estimar la varianza con una muestra, toda $\pi_{ij}$ es mayor que cero.

## Teorema
### a. La varianza por parejas
:::anota
$$V(\hat t\,)=\sum_{i<j}\n{1}{D_{ij}}\,\n{2}{(z_i-z_j)^2}$$
1 abajo | cuánto se evitan
2 arriba | qué tan distintos son sus aportes
:::
Si todos los aportes son iguales, la varianza es cero.
### b. La estimación con una muestra
:::anota
$$\hat V=\sum_{i<j\,\in\,\mathcal S}\frac{D_{ij}}{\n{1}{\pi_{ij}}}(z_i-z_j)^2$$
1 abajo | solo se ven las parejas que salieron juntas
:::
Es insesgada.

## Demostración
**El plan.** Se parte de la varianza de una suma, que mezcla cada casa consigo misma y con las demás. Como siempre salen $n$, lo primero se puede escribir con lo segundo. Al juntar, aparecen los cuadrados de las diferencias.

### 1. Lo que se evita cada casa con todas las demás
Si la casa $i$ sale, la acompañan $n-1$. Por eso $\sum_{j\ne i}\pi_{ij}=(n-1)\pi_i$. Las probabilidades de las demás suman $n-\pi_i$. Entonces:
:::anota
$$\sum_{j\ne i}D_{ij}=\n{1}{\pi_i(n-\pi_i)}-\n{2}{(n-1)\pi_i}=\pi_i(1-\pi_i)$$
1 arriba | los productos con las demás
2 abajo | las veces que sale acompañada
:::
:::usa inclusion ficha
Las probabilidades de salir suman $n$ cuando el tamaño es fijo.
:::
:::cuenta En la casa A
$0.06+0.09+0.09=0.24$, y $0.4\cdot0.6=0.24$.
:::
### 2. La varianza de la suma
El total es una suma de aportes que están o no están. Su varianza junta la de cada uno y las covarianzas:
:::anota
$$V(\hat t\,)=\sum_i\n{1}{\pi_i(1-\pi_i)}\,z_i^2-\sum_{i\ne j}\n{2}{D_{ij}}\,z_iz_j$$
1 arriba | varianza de salir o no
2 abajo | la covarianza es $-D_{ij}$
:::
:::usa covarianza ficha
La varianza de una suma lleva las varianzas y las covarianzas de todas las parejas.
:::
:::cuenta En las cuatro casas
Lo primero suma $6+24+24+42.67=96.67$. Lo segundo, 85. La resta es 11.67.
:::
### 3. Los cuadrados
Se cambia $\pi_i(1-\pi_i)$ por la suma del paso 1. Todo queda en parejas:
:::anota
$$V(\hat t\,)=\sum_{i\ne j}D_{ij}(z_i^2-z_iz_j)=\sum_{i<j}D_{ij}\n{1}{(z_i^2+z_j^2-2z_iz_j)}$$
1 abajo | la pareja aparece dos veces, una por cada lado
:::
El paréntesis es $(z_i-z_j)^2$. **Queda probado (a).**
:::usa sumatorias
Una suma sobre $i\ne j$ tiene cada pareja dos veces: como $i,j$ y como $j,i$.
:::
:::cuenta En las seis parejas
$1.5+2.25+6.25+0+1+0.67=11.67$.
:::
### 4. La estimación
Cada pareja entra en la suma de (b) solo si sale, y eso pasa con probabilidad $\pi_{ij}$. En promedio aporta
$$\pi_{ij}\cdot\frac{D_{ij}}{\pi_{ij}}(z_i-z_j)^2=D_{ij}(z_i-z_j)^2.$$
Al sumar sale $V(\hat t\,)$. **Queda probado (b).**
:::usa horvitz ficha
Es la misma idea que con el total: lo que se ve se divide entre su probabilidad de verse.
:::
:::cuenta Si salen A y D
$\dfrac{0.09}{0.15}\cdot(5-13.3)^2=0.6\cdot69.4=41.7$. Con B y C sale 0. El promedio de las seis es 11.67.
:::

## Un ejemplo resuelto
Con las mismas cuatro casas. Si las dos salieran con igual probabilidad, la varianza del total sería 26.7. Con las casas grandes más probables es:
:::anota
$$V(\hat t\,)=\n{1}{11.67}\qquad EE=\sqrt{11.67}=3.4$$
1 abajo | menos de la mitad
:::
**La pareja que más pesa es A y D,** con 6.25. Sus aportes, 5 y 13.3, son los más distintos. B y C no suman nada: aportan 10 cada una.

**Una varianza negativa.** Hay otra manera de estimar, a partir de la expresión del paso 2. Con B y C da
$$0.6\cdot100+0.4\cdot100-2\cdot0.6\cdot100=-20.$$
Es insesgada, así que otras muestras compensan. Pero no se puede informar. La forma por parejas da 0 con esa misma muestra.

## Problemas
### Pareja en una muestra simple
Se sortean 2 unidades entre 5, todas con igual probabilidad. ¿Cuánto vale $D_{ij}$?
:::respuesta 0.06
Correcto.
:::
:::si 0.16
Ese es $\pi_i\pi_j$. Falta restar la probabilidad de que salgan juntas.
:::
:::si 0.1
Esa es la probabilidad de que salgan juntas.
:::
:::pista
Hay 10 parejas posibles, y todas son igual de probables.
:::
:::solución
$$0.4\cdot0.4-\frac1{10}=0.06$$
En una muestra simple todas las parejas se evitan un poco: si una sale, queda un lugar menos.
:::
### Estimación con dos unidades
Salieron dos unidades. Sus aportes al total son 50 y 80. Sus probabilidades eran 0.5 y 0.4, y la de salir juntas, 0.15. ¿Cuánto es la varianza estimada?
:::respuesta 300
Correcto.
:::
:::si 45
Falta dividir entre la probabilidad de que salgan juntas.
:::
:::si 900
Ese es el cuadrado de la diferencia. Falta multiplicarlo por $D_{ij}/\pi_{ij}$.
:::
:::pista
$D_{ij}=0.20-0.15$.
:::
:::solución
$$\frac{0.05}{0.15}\cdot30^2=300$$
El error estándar es 17.3.
:::
### Muestra sistemática
En una lista ordenada se toma una de cada diez, desde un inicio al azar. ¿Se puede estimar la varianza sin sesgo, comparando parejas?
:::opciones
- No, porque muchas parejas nunca salen juntas :: Correcto. La unidad 1 y la 2 tienen probabilidad cero de salir juntas. Lo que difieren no se ve en ninguna muestra.
- Sí, todas tienen probabilidad de salir :: Eso alcanza para estimar el total. La varianza necesita las parejas.
- Sí, si la muestra es grande :: El tamaño no cambia que esas parejas nunca salgan juntas.
:::
:::pista
Si sale la 1, ¿puede salir la 2?
:::
:::solución
La primera. Se usa una aproximación, como tratar unidades vecinas por parejas: ve [[sistematico|muestreo sistemático]].
:::
### Informe con varianza cero
Salieron dos distritos y sus aportes al total resultaron iguales. El programa informa error cero. ¿Qué se dice?
:::opciones
- Que esa muestra no alcanza para estimar el error :: Correcto. Con una sola pareja, la estimación salta mucho. Otras parejas habrían dado un número grande.
- Que el total es exacto :: Sería cierto si todas las parejas aportaran igual, no solo esta.
- Que hay un error de cálculo :: La cuenta está bien hecha. Lo que falta es muestra.
:::
:::pista
En el ejemplo, ¿qué pareja daba cero?
:::
:::solución
La primera. En las cuatro casas pasa con B y C, y la varianza verdadera es 11.67.
:::

## Cuándo no vale
- **El tamaño de la muestra varía.** El paso 1 falla. Con [[muestreo-poisson|sorteos separados]] se usa la expresión del paso 2.
- **Alguna $D_{ij}$ es negativa.** Dos unidades que salen juntas más de lo normal, como dos casas de una manzana. La fórmula sigue siendo exacta, pero la estimación puede dar negativa.
- **No se conocen las $\pi_{ij}$.** Casi nunca vienen en la base. Se calcula como si el sorteo fuera [[con-reemplazo|con reemplazo]], que suele dar un poco de más.
- **Falta respuesta.** Las probabilidades del sorteo ya no son las de contestar.

## En R
```r
y <- c(2, 4, 6, 8); p <- c(.4, .4, .6, .6); z <- y / p
s <- combn(4, 2); ps <- c(.10, .15, .15, .15, .15, .30)     # AB AC AD BC BD CD
D <- p[s[1, ]] * p[s[2, ]] - ps; d2 <- (z[s[1, ]] - z[s[2, ]])^2
round(c(V = sum(D * d2), directa = sum(ps * (z[s[1, ]] + z[s[2, ]] - 20)^2)), 2)    # 11.67 11.67
round(D / ps * d2, 1)                                       # 15.0 15.0 41.7 0.0 6.7 2.2
```

## Para el informe
:::anota
"Los distritos se seleccionaron {1:con probabilidad proporcional a su población}. El error estándar se estimó {2:como si la selección fuera con reemplazo}, lo que {3:tiende a sobrestimarlo ligeramente}."
1 arriba | el diseño
2 abajo | porque faltan las probabilidades de cada pareja
3 abajo | hacia dónde se equivoca
:::

## Dónde leerlo
- @lohr(6.4) y @lohr(6.6), con la demostración por el sorteo.
- <a href="https://bookdown.org/content/78e0de27-f084-46fb-be7c-c77a199d2abf/unequal-probability-sampling.html" target="_blank" rel="noreferrer">Capítulo abierto sobre probabilidades desiguales</a>, en inglés. Las dos formas de la varianza y qué pide cada una.
- <a href="https://arxiv.org/pdf/1612.04965" target="_blank" rel="noreferrer">Tillé y Wilhelm (2016)</a>, abierto y en inglés. Cómo elegir un diseño, y por qué dar más probabilidad a unos.

## Explícalo sin mirar
1. Por qué dos unidades con el mismo aporte no suman error.
1. Para qué se usa que siempre salgan $n$.
1. Por qué al estimar se divide entre la probabilidad de salir juntas.
1. Cómo puede salir una varianza negativa.
:::modelo Por qué dos unidades con el mismo aporte no suman error.
El total estimado es la suma de los aportes de las que salieron. Si dos aportan lo mismo, cambiar una por otra deja la suma igual.
- El error viene de que el total cambie de una muestra a otra.
- Entre muestras que solo difieren en esas dos, no cambia.
- Por eso la fórmula compara aportes, y no los datos.
falta | Decir que las dos unidades gastan lo mismo. Lo que se compara es el dato dividido entre su probabilidad.
:::
