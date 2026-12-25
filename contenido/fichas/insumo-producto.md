---
en: input-output analysis
simbolos: ["A", "L"]
alias: [insumo-producto, matriz insumo-producto, input-output, multiplicador, inversa de Leontief, efecto multiplicador, impacto económico de una obra]
preguntas: ["Dicen que cada sol invertido genera tres. ¿De dónde sale?", "Si se construye un hospital, ¿quién más vende?"]
respuesta: "Cada compra obliga a otras compras. La suma de todas las vueltas da el multiplicador. Cuenta ventas repetidas: no es dinero nuevo."
formula: |
  $$\n{1}{x}=(\n{2}{I-A})^{-1}\,\n{3}{f}$$
  1 arriba | lo que hay que producir
  2 abajo | la receta de cada sector
  3 arriba | lo que se quiere al final
  lee | la producción de cada sector sale de invertir la matriz de compras entre sectores y multiplicar por la demanda final.
figura: insumo-producto
apuesta:
  p: "Una obra de 100 millones genera ventas por 217 millones en toda la economía. ¿Cuánto producto agrega como máximo?"
  o: ["100 millones", "217 millones", "317 millones"]
  x: "Los 217 cuentan el cemento varias veces: en la cantera, en la fábrica y en la obra. El valor agregado de todas las vueltas suma lo que se gastó."
confunde:
  - [costo-beneficio, "Un multiplicador dice cuánto se mueve la economía. No dice si la obra vale lo que cuesta."]
  - [producto-interno, "Allí se explica por qué no se suman ventas. El multiplicador de producción es una suma de ventas."]
---
## Notación
Dos sectores inventados: agricultura e industria. Todo está en soles.

- $A$ | **La receta.** La columna $j$ dice cuánto compra el sector $j$ a cada uno para producir un sol. | $\begin{pmatrix}0.2&0.3\\0.4&0.1\end{pmatrix}$
- $f$ | **Demanda final:** lo que compran hogares, gobierno y otros países. | $(60,\;30)$
- $x$ | **Producción total de cada sector.** | $(105,\;80)$
- $v$ | **Valor agregado por sol producido:** uno menos lo que se compra. | $(0.4,\;0.6)$
- $L$ | **La inversa $(I-A)^{-1}$.** | $\begin{pmatrix}1.5&0.5\\0.67&1.33\end{pmatrix}$

### Símbolos de fichas anteriores
- $I$ | **Matriz identidad:** unos en la diagonal y ceros en lo demás. |
- $\mathbf 1$ | **Vector de unos.** Al multiplicar por él, se suma. | $(1,\;1)$

## Definición y supuestos
Lo que produce cada sector va a otros sectores o al consumidor final:
:::anota
$$x=\n{1}{A\,x}+\n{2}{f}$$
1 arriba | lo que se usa para producir
2 abajo | lo que llega al final
:::

1. **La receta es fija.** Para producir el doble se compra el doble de todo.
1. **Hay capacidad de sobra.** Nadie se queda sin trabajadores ni sube sus precios.
1. No se importa nada. Es para simplificar: después se corrige.
1. Cada columna de $A$ suma menos de 1.

## Teorema
### a. Lo que hay que producir
$x=(I-A)^{-1}f$.
### b. La suma de las vueltas
:::anota
$$(I-A)^{-1}=I+\n{1}{A}+\n{2}{A^2}+\dots$$
1 arriba | compras para producir $f$
2 abajo | compras para esas compras
:::
### c. El valor agregado suma lo que se gastó
Sin importaciones, el valor agregado de todas las vueltas es igual a la demanda final: $v^{\top}x=\mathbf 1^{\top}f$.

## Demostración
**El plan.** Lo primero es despejar. Lo segundo, comprobar que la suma multiplicada por $I-A$ da la identidad. Lo tercero, escribir el valor agregado con la misma matriz.

### 1. Despejar
De $x=Ax+f$ se pasa $Ax$ al otro lado: $(I-A)x=f$. Se multiplica por la inversa. **Queda probado (a).**
:::usa inversa
Multiplicar por la inversa deshace la matriz.
:::
:::cuenta Los dos sectores
$1.5\cdot60+0.5\cdot30=105$ y $0.667\cdot60+1.333\cdot30=80$.
:::
### 2. Las vueltas
Se multiplica la suma hasta la vuelta $m$ por $I-A$. Casi todo se cancela:
:::anota
$$(I-A)(I+A+\dots+A^m)=I-\n{1}{A^{m+1}}$$
1 abajo | se va a cero
:::
Cada vuelta compra, como mucho, la mayor suma de columna de $A$ por lo de la vuelta anterior. Es menor que 1, así que las vueltas se achican hasta desaparecer. En el límite queda $I$. **Queda probado (b).**
:::cuenta Primeras vueltas
La demanda es 90. La primera vuelta compra $21+27=48$ y la segunda, $12.3+11.1=23.4$. Van $161.4$ de los 185.
:::
### 3. Valor agregado
Por definición $v^{\top}=\mathbf 1^{\top}-\mathbf 1^{\top}A=\mathbf 1^{\top}(I-A)$. Entonces
:::anota
$$v^{\top}x=\mathbf 1^{\top}\n{1}{(I-A)(I-A)^{-1}}f=\mathbf 1^{\top}f$$
1 abajo | la identidad
:::
**Queda probado (c).**
:::cuenta Los dos sectores
$0.4\cdot105+0.6\cdot80=42+48=90$, igual a $60+30$.
:::

## Un ejemplo resuelto
**¿Qué pasa si la demanda de productos agrícolas sube un sol?** Se mira la primera columna de $L$:

- La agricultura produce 1.50 más.
- La industria produce 0.67 más, porque vende abono y herramientas.
- **En total se producen 2.17 más.** Ese es el multiplicador.
:::anota
$$0.4\cdot\n{1}{1.5}+0.6\cdot\n{2}{0.667}=1$$
1 arriba | lo que produce la agricultura
2 abajo | lo que produce la industria
:::

**El valor agregado es 1, no 2.17.** Y si parte de las compras se importa, es menos de 1.

**Con importaciones.** Si 30 % de cada compra viene de afuera, se usa $0.7A$. El multiplicador baja de 2.17 a 1.63.

## Problemas
### Multiplicador de un solo sector
En una economía de un solo sector, por cada sol producido se compran 0.40 a otras empresas del mismo sector. ¿Cuánto se produce en total por cada sol de demanda?
:::respuesta 1.67 0.005 soles
Correcto.
:::
:::si 1.4
Falta contar que esas compras generan otras compras.
:::
:::pista
$1/(1-0.4)$.
:::
:::solución
$1/0.6=1.67$. Es la suma $1+0.4+0.16+0.064$ y lo que sigue.
:::
### Producción de un sector
La inversa es $\begin{pmatrix}1.25&0.5\\0.3&1.1\end{pmatrix}$ y la demanda final, $(100,\;40)$. ¿Cuánto debe producir el primer sector?
:::respuesta 145 0.5
Correcto.
:::
:::si 125
Falta lo que el segundo sector le compra para cumplir con su demanda.
:::
:::pista
Primera fila por la demanda.
:::
:::solución
$1.25\cdot100+0.5\cdot40=145$.
:::
### Primeras vueltas
Cada sol de ventas genera 0.50 en compras a otras empresas. ¿Cuánto suman la venta inicial y las dos primeras vueltas, por cada sol?
:::respuesta 1.75 0.005 soles
Correcto.
:::
:::si 1.5
Falta la segunda vuelta.
:::
:::si 2
Ese es el total de todas las vueltas.
:::
:::pista
$1+0.5+0.25$.
:::
:::solución
$1.75$, de los 2 que da la suma completa. Con tres vueltas ya está casi todo.
:::
### Estudio de un estadio
Una consultora dice que un estadio de 50 millones "generará 110 millones para la ciudad", con un multiplicador de 2.2. ¿Qué le preguntas primero?
:::opciones
- Si 110 son ventas o valor agregado, qué parte se compra fuera, y qué se dejará de gastar :: Correcto. Las tres cosas bajan la cifra, y la tercera puede dejarla en cero.
- Si el multiplicador debería ser 2.5 :: Discute el decimal y no el uso.
- Nada, porque la cuenta está bien hecha :: La multiplicación sí. La frase dice otra cosa.
:::
:::pista
¿Qué habrían hecho las familias con ese dinero?
:::
:::solución
Si van al estadio en vez de ir al cine, la ciudad no gana esas ventas: cambian de lugar. Y mover dinero no equivale a que la obra convenga.
:::
### Producción y demanda
Demuestra que la producción total nunca es menor que la demanda final, sector por sector.
:::pista
Usa la suma de las vueltas.
:::
:::solución
$x=f+Af+A^2f+\dots$. Todos los elementos de $A$ y de $f$ son mayores o iguales a cero, porque nadie compra una cantidad negativa. Entonces cada vuelta suma algo mayor o igual a cero en cada sector y $x\ge f$. Son iguales solo si nadie compra nada a otros para cumplir con $f$.
:::

## Cuándo no vale
- **Si no hay capacidad ociosa.** Con todos los albañiles ocupados, la obra nueva los quita de otra. El multiplicador no lo resta.
- **En una ciudad o región** se importa casi todo del resto del país. Usar un multiplicador nacional exagera.
- **No dice cuánto tarda** ni si el efecto se queda cuando la obra termina.
- **No es un beneficio.** Para decidir si conviene está el [[costo-beneficio]].

## En R
```r
A <- matrix(c(.2, .4, .3, .1), 2); f <- c(60, 30)
L <- solve(diag(2) - A); round(L, 2)
x <- L %*% f; t(x)                              # 105 y 80
sum((1 - colSums(A)) * x)                       # 90, igual a la demanda
c(sum(L[, 1]), sum(solve(diag(2) - .7 * A)[, 1]))   # 2.17 y 1.63
```

## Para el informe
"Por cada sol de compras agrícolas se mueven 1.63 soles en ventas dentro del país. Es una suma de ventas entre empresas. El valor agregado es menor que un sol, porque parte se importa."

## Dónde leerlo
La oficina de estadística económica de Estados Unidos publicó <a href="https://www.bea.gov/system/files/papers/WP2012-3.pdf" target="_blank" rel="noreferrer">una guía sobre estos multiplicadores</a> con sus supuestos y los errores más comunes al usarlos. En inglés.

## Explícalo sin mirar
1. Qué significa cada columna de la receta.
1. Por qué las vueltas se terminan.
1. Por qué un multiplicador de 2 no quiere decir que se duplicó el dinero.
:::modelo Por qué un multiplicador de 2 no quiere decir que se duplicó el dinero.
El multiplicador suma lo que vendió cada empresa en todas las vueltas. El cemento aparece cuando lo vende la cantera, cuando lo vende la fábrica y cuando se cobra la obra. Si de cada venta se resta lo que se compró a otros, lo que queda sumado es justo lo que se gastó al principio, o menos si algo se importó.
- Es una suma de ventas y cuenta lo mismo varias veces.
- Restando las compras queda el valor agregado.
- Ese total no pasa de lo gastado al inicio.
falta | Que además hay que descontar lo que se habría gastado en otra cosa.
:::
