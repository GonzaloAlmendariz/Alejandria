---
en: systematic sampling
simbolos: [k]
alias: [salto sistemático, muestreo sistemático, intervalo de selección, arranque aleatorio, uno de cada, systematic sampling, random start, recorrido sistemático]
preguntas: ["¿Puedo tomar una de cada diez casas de la lista?", "¿Qué riesgo tiene el salto sistemático?"]
respuesta: "Empiezas en un punto al azar y tomas uno de cada tantos. Hereda lo bueno y lo malo del orden de la lista."
formula: |
  $$\n{1}{\pi_i}=\frac{\n{2}{1}}{\n{3}{k}}$$
  1 arriba | la probabilidad de que salga la casa $i$
  2 arriba | el único arranque que la toca
  3 abajo | los arranques posibles, que son el tamaño del salto
  lee | cada casa tiene una probabilidad de uno dividido entre el salto.
figura: sistematico
confunde:
  - [conglomerados, "**\"Tomar uno de cada diez es lo mismo que una muestra aleatoria simple.\"** Es falso. Solo hay diez muestras posibles, y dos vecinos de la lista nunca salen juntos. Visto de cerca, es sortear un solo conglomerado: el de las casas que comparten arranque."]
  - [estratos, "Si la lista está ordenada, el salto toma gente de cada tramo, casi como si fueran estratos."]
---
## La idea
Tienes una lista de $N$ casas y quieres una de cada $k$. Sorteas un número entre 1 y $k$ y avanzas de $k$ en $k$. Cada casa pertenece a un solo arranque, así que sale con probabilidad $1/k$. El peso es $k$, y con $N$ múltiplo de $k$, el promedio es insesgado.

**Número de muestras posibles.** Una muestra simple de 36 entre 900 tiene muchísimos resultados posibles. Un salto de 25 tiene 25. El error depende de cuánto se parecen esos 25 promedios:
:::anota
$$V=\n{1}{\frac1k}\n{2}{\sum_{r=1}^k}(\n{3}{\bar y_r}-\n{4}{\bar y_{\mathcal U}})^2$$
1 abajo | todos los arranques son igual de probables
2 arriba | recorre los arranques, no las casas
3 abajo | el promedio si empiezas en la casa $r$
4 arriba | el promedio de toda la lista
lee | qué tan lejos queda cada arranque del promedio real, al cuadrado, en promedio.
:::


- **Lista ordenada** por algo que va con lo que mides: cada arranque recorre de menor a mayor y todos dan casi lo mismo. El error baja mucho.
- **Lista revuelta:** se parece a una muestra simple.
- **Lista con un patrón que se repite cada $k$:** cada arranque cae siempre en el mismo tipo de casa. El error aumenta mucho.

## Un ejemplo resuelto
En la Ciudad, haz que las casas de esquina gasten 12 soles más. La lista va manzana por manzana, y cada manzana tiene 25 casas.
- **Una de cada 25:** caes siempre en la misma posición. Error de 4.37, contra 1.63 de una muestra simple de 36.
- **Una de cada 24:** el patrón se rompe. Error de 0.95.

:::anota
$$1,\;\n{1}{1+25},\;1+50,\ldots\qquad1,\;\n{2}{1+24},\;1+48,\ldots$$
1 arriba | la misma esquina, en la manzana siguiente
2 abajo | la 25, después la 24 de la otra: la posición va cambiando
:::

Sin las esquinas ricas, el salto de 25 da 0.67 y le gana a la muestra simple, que da 1.47.

## Problemas
### Error con tres arranques
Una lista tiene seis casas que gastan, en orden, 3, 5, 10, 5, 7, 12. Tomas una de cada tres. ¿Cuánto vale el error estándar del promedio?
:::respuesta 2.944 0.02
Correcto.
:::
:::si 8.667 sin-raiz
Esa es la varianza. Falta la raíz.
:::
:::si 3.606
Dividiste entre 2. Aquí recorres todos los arranques posibles, así que divides entre 3.
:::
:::pista
Los tres promedios posibles son 4, 6 y 11.
:::
:::solución
El promedio real es 7.
:::anota
$$\sqrt{\frac{\n{1}{(4-7)^2}+(6-7)^2+(11-7)^2}{\n{2}{3}}}=\sqrt{8.667}\approx2.94$$
1 arriba | empezando en la primera: 3 y 5, promedio 4
2 abajo | son todos los arranques que hay, no una muestra
:::
:::
### Listas con un patrón
¿En cuál de estas listas es riesgoso tomar uno de cada siete?
:::opciones
- Las ventas diarias de una tienda :: Correcto. Siempre caerías en el mismo día de la semana.
- Los colegios ordenados de menor a mayor número de alumnos :: Es el mejor caso: tomas colegios chicos, medianos y grandes.
- Una lista de clientes ordenada por número de documento :: No hay razón para que el gasto se repita cada siete documentos.
:::
:::pista
¿Qué se repite cada siete?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No hay una estimación insesgada del error con un solo arranque.** Se suele usar la fórmula simple, que sobrestima el error si la lista está ordenada. También se pueden usar varios arranques, o tratar cada par de casas seguidas como un estrato.
- **En campo, el salto se pierde con facilidad.** Si el encuestador reemplaza a quien no abre por el vecino, ya no es sistemático.

:::anota
$$s^2_{\text{entre arranques}}=\frac{\n{1}{0}}{\n{2}{1-1}}$$
1 arriba | con un arranque no hay con qué comparar
2 abajo | un arranque menos uno
:::

## En R
```r
y <- c(3, 5, 10, 5, 7, 12); k <- 3
m <- tapply(y, rep(1:k, length.out = length(y)), mean)
sqrt(mean((m - mean(y))^2))      # 2.94
```

## Para el informe
:::anota
"En cada manzana se eligió {1:una de cada ocho} viviendas, con {2:arranque aleatorio} y recorrido fijo."
1 arriba | el salto: cada una representa a ocho
2 abajo | el único sorteo que hubo
:::

## Dónde leerlo
@lohr(2.8) lo presenta junto a la muestra simple y @lohr(5.5), junto a los conglomerados.
