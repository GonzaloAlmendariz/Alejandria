---
en: systematic sampling
simbolos: [k]
alias: [salto sistemático, muestreo sistemático, intervalo de selección, arranque aleatorio, uno de cada, systematic sampling, random start, recorrido sistemático]
preguntas: ["¿Puedo tomar una de cada diez casas de la lista?", "¿Qué riesgo tiene el salto sistemático?"]
respuesta: "Empiezas en un punto al azar y tomas uno de cada tantos. Hereda lo bueno y lo malo del orden de la lista."
formula: '\pi_i=\frac1k'
figura: sistematico
confunde:
  - [conglomerados, "Visto de cerca, es sortear un solo conglomerado: el de las casas que comparten arranque."]
  - [estratos, "Si la lista está ordenada, el salto toma gente de cada tramo, casi como si fueran estratos."]
---
## La idea
Tienes una lista de $N$ casas y quieres una de cada $k$. Sorteas un número entre 1 y $k$ y avanzas de $k$ en $k$. Cada casa pertenece a un solo arranque, así que sale con probabilidad $1/k$. El peso es $k$, y con $N$ múltiplo de $k$, el promedio es insesgado.

**Lo que cambia es cuántas muestras hay.** Una muestra simple de 36 entre 900 tiene una cantidad astronómica de resultados posibles. Un salto de 25 tiene 25. El error depende de cuánto se parecen esos 25 promedios:
$$V=\frac1k\sum_{r=1}^k(\bar y_r-\bar y_{\mathcal U})^2$$
donde $\bar y_r$ es el promedio que sale si empiezas en $r$.

- **Lista ordenada** por algo que va con lo que mides: cada arranque recorre de menor a mayor y todos dan casi lo mismo. El error baja mucho.
- **Lista revuelta:** se parece a una muestra simple.
- **Lista con un patrón que se repite cada $k$:** cada arranque cae siempre en el mismo tipo de casa. El error se dispara.

## Un ejemplo resuelto
En la Ciudad, haz que las casas de esquina gasten 12 soles más. La lista va manzana por manzana, y cada manzana tiene 25 casas.
- **Una de cada 25:** caes siempre en la misma posición. Error de 4.37, contra 1.63 de una muestra simple de 36.
- **Una de cada 24:** el patrón se rompe. Error de 0.95.

Sin las esquinas ricas, el salto de 25 da 0.67 y le gana a la muestra simple, que da 1.47.

## Problemas
### Tres arranques
Una lista tiene seis casas que gastan, en orden, 3, 5, 10, 5, 7, 12. Tomas una de cada tres. ¿Cuánto vale el error estándar del promedio?
:::respuesta 2.944 0.02
Correcto.
:::
:::si 8.667
Esa es la varianza. Falta la raíz.
:::
:::si 3.606
Dividiste entre 2. Aquí recorres todos los arranques posibles, así que divides entre 3.
:::
:::pista
Los tres promedios posibles son 4, 6 y 11.
:::
:::solución
El promedio real es 7. Los errores son $-3$, $-1$ y $4$. $\sqrt{(9+1+16)/3}=\sqrt{8.667}\approx2.94$.
:::
### ¿Dónde está el peligro?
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
- **No hay una estimación insesgada del error con un solo arranque.** Se suele usar la fórmula simple, que exagera si la lista está ordenada. También se pueden usar varios arranques, o tratar cada par de casas seguidas como un estrato.
- **En la calle, el salto se rompe fácil.** Si el encuestador reemplaza a quien no abre por el vecino, ya no es sistemático.

## En R
```r
y <- c(3, 5, 10, 5, 7, 12); k <- 3
m <- tapply(y, rep(1:k, length.out = length(y)), mean)
sqrt(mean((m - mean(y))^2))      # 2.94
```

## Para el informe
"En cada manzana se eligió una de cada ocho viviendas, con arranque aleatorio y recorrido fijo."

## Dónde leerlo
@lohr(2.8) lo presenta junto a la muestra simple.
