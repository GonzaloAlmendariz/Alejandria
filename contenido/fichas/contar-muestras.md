---
en: combinations
simbolos: ["C(N,n)", "n!"]
alias: [combinaciones, coeficiente binomial, factorial, número combinatorio, N sobre n]
preguntas: ["¿Cuántas muestras distintas hay?", "¿Por qué la probabilidad de salir es n/N?"]
respuesta: Es cuántos grupos distintos de n personas se pueden formar con N, sin importar el orden.
formula: |
  $$\n{1}{\binom Nn}=\frac{{\n{2}{N!}}}{\n{3}{n!\,}{\n{4}{(N-n)!}}}$$
  1 arriba | cuántos grupos de $n$ salen de $N$
  2 arriba | todas las formas de ordenar a los $N$
  3 abajo | el orden entre los elegidos no cuenta
  4 abajo | ni el orden de los que se quedan
  lee | las formas de ordenar a todos, divididas entre las de ordenar a los elegidos multiplicadas por las de ordenar al resto.
figura: contar
confunde:
  - [sorteado, "**\"La muestra de A y B es distinta de la de B y A.\"** Es falso en esta cuenta. Importa quiénes salen, y el orden no cambia el promedio. La otra ficha sigue a una sola persona y dice si entró."]
---
## La idea
Sorteas dos casas de cuatro. ¿Cuántas parejas distintas hay?
:::anota
$$\frac{\n{1}{4}\cdot\n{2}{3}}{\n{3}{2}}=\n{4}{6}$$
1 arriba | opciones para la primera casa
2 arriba | las que quedan para la segunda
3 abajo | AD y DA son la misma pareja
4 abajo | parejas distintas
:::

En general, elegir $n$ en orden se puede hacer de $N(N-1)\cdots(N-n+1)$ maneras, y cada grupo aparece $n!$ veces, una por cada orden. Al dividir queda la fórmula. El signo ! se llama **factorial**:
:::anota
$$\n{1}{4!}=\n{2}{4\cdot3\cdot2\cdot1}=\n{3}{24}$$
1 arriba | se lee "cuatro factorial"
2 abajo | multiplicas bajando de uno en uno hasta 1
3 arriba | las maneras de poner en fila a cuatro personas
:::
Por convención, $0!=1$.

**Por qué cada unidad sale con probabilidad $n/N$.** Cuenta las muestras que contienen a la casa A: ya está A, falta elegir a las otras $n-1$ entre las $N-1$ restantes. Entonces:
:::anota
$$\frac{{\n{1}{\binom{N-1}{n-1}}}}{\n{2}{\binom Nn}}=\frac{(N-1)!}{(n-1)!\,(N-n)!}\cdot\frac{n!\,(N-n)!}{N!}=\n{3}{\frac nN}$$
1 arriba | las muestras donde está A
2 abajo | todas las muestras
3 arriba | casi todo se cancela y queda esto
:::
Los $(N-n)!$ se cancelan. De $n!/(n-1)!$ queda $n$ y de $(N-1)!/N!$ queda $1/N$.

**Y para una pareja.** Con A y B adentro, faltan $n-2$ entre $N-2$. El mismo cálculo da
:::anota
$$\frac{{\n{1}{\binom{N-2}{n-2}}}}{\binom Nn}=\n{2}{\frac nN}\cdot\n{3}{\frac{n-1}{N-1}}$$
1 arriba | las muestras donde están A y B
2 abajo | A sale
3 arriba | B sale, con un lugar y una casa menos
:::

## Problemas
### Muestras de 3 entre 6
¿Cuántas muestras de 3 casas hay en un pueblo de 6?
:::respuesta 20
Correcto.
:::
:::si 120
Contaste los órdenes. Cada grupo de 3 aparece 3! = 6 veces.
:::
:::si 18
No es 6 por 3. Hay 6 opciones, luego 5, luego 4, y después se divide entre los órdenes.
:::
:::pista
$6\cdot5\cdot4$ cuenta cada grupo varias veces. ¿Cuántas?
:::
:::solución
:::anota
$$\binom63=\frac{{\n{1}{6\cdot5\cdot4}}}{\n{2}{3\cdot2\cdot1}}=\frac{120}{6}=20$$
1 arriba | tres casas, en orden
2 abajo | cada grupo de 3 aparece en 6 órdenes
:::
:::
### Probabilidad de una pareja
En ese pueblo de 6, sorteas 3. ¿Con qué probabilidad salen A y B a la vez?
:::respuesta 0.2
Correcto: 1/5.
:::
:::si 0.25
Multiplicaste 1/2 por 1/2, como si fueran independientes. Si A ya salió, a B le quedan 2 lugares entre 5 casas.
:::
:::si 0.5
Esa es la probabilidad de que salga A.
:::
:::pista
Con A y B adentro, ¿cuántas casas faltan elegir y entre cuántas?
:::
:::solución
Falta 1 entre las 4 restantes: 4 muestras de 20. Es $\tfrac{4}{20}=\tfrac15$, igual que $\tfrac36\cdot\tfrac25$.
:::
### Simetría de las combinaciones
Demuestra que $\binom Nn=\binom N{N-n}$ con un argumento, sin operar.
:::pista
Cada vez que eliges a quién visitar, ¿qué otra cosa estás eligiendo?
:::
:::solución
Elegir a los $n$ que visitas es lo mismo que elegir a los $N-n$ que no visitas. A cada grupo le corresponde uno solo del otro tipo, así que hay la misma cantidad. En la fórmula se ve porque $n!$ y $(N-n)!$ se intercambian.
:::

## Cuándo no vale
- Si se puede sortear dos veces a la misma persona, hay $N^n$ sorteos posibles en orden y la cuenta es otra.
- Si no todas las muestras tienen la misma probabilidad, contarlas no basta: hay que sumar la probabilidad de cada una.

## En R
```r
choose(4, 2)        # 6
combn(LETTERS[1:4], 2)
choose(900, 100)    # tan grande que nunca verás todas las muestras
```

## Dónde leerlo
@lohr(A.1) repasa probabilidad y cuenta muestras con y sin reemplazo. @lohr(2.3) usa el resultado.
