---
en: two-level factorial design
simbolos: ["x_A", "β_A", "R", "N"]
alias: [factorial de dos niveles, 2^k, diseño 2 a la k, probar varios cambios a la vez, tabla de signos, efecto principal, matriz de diseño, two-level factorial]
preguntas: ["¿Cómo pruebo tres o cuatro cambios en un solo experimento?", "¿Cómo se calcula el efecto de cada cambio desde la tabla?"]
respuesta: "Cada cambio se prueba en dos niveles y se cruzan todos. El efecto de uno compara la mitad de los datos con la otra mitad, y todos sirven para todo."
formula: |
  $$\text{efecto}_A=\n{1}{\bar Y_{A+}}-\n{2}{\bar Y_{A-}}$$
  1 arriba | la mitad de los datos, con el cambio
  2 abajo | la otra mitad, sin el cambio
  lee | el efecto de A es el promedio de los datos con A menos el promedio de los datos sin A.
figura: dos-niveles
apuesta:
  p: "Con 6400 cartas se mide el efecto de un cambio con cierto margen. ¿Cuántas hacen falta para medir tres cambios, cada uno con ese mismo margen?"
  o: ["6400, si se cruzan los tres", "19 200", "12 800"]
  x: "Cada carta lleva un nivel de los tres cambios, y cuenta para los tres."
confunde:
  - [diseno-factorial, "Esa ficha trata dos cambios y la diferencia entre efecto solo y efecto promedio. Aquí son varios, con la tabla de signos que los calcula todos."]
  - [uno-a-la-vez, "**\"Lo ordenado es cambiar una cosa a la vez.\"** Gasta más datos y no ve cuando dos cambios se ayudan."]
  - [conjunto, "También cruza muchas características. Allí cada persona compara perfiles y son demasiados para mostrarlos todos."]
---
## Notación
Una entidad quiere que más personas respondan su carta. Prueba tres cambios: que la firme la directora (A), que el sobre vaya escrito a mano (B) y que llegue un recordatorio (C). Hay $2\cdot2\cdot2=8$ cartas distintas, con 800 personas cada una.

| Carta | A | B | C | Responden, % |
|:--|--:|--:|--:|--:|
| 1 | − | − | − | 23 |
| 2 | + | − | − | 25 |
| 3 | − | + | − | 25 |
| 4 | + | + | − | 27 |
| 5 | − | − | + | 31 |
| 6 | + | − | + | 37 |
| 7 | − | + | + | 33 |
| 8 | + | + | + | 39 |

- $x_A$ | **El nivel de A:** $+1$ si lleva el cambio y $-1$ si no. Igual para B y C. |
- $\beta_A$ | **La mitad del efecto de A,** el coeficiente que lo acompaña. | $2$
- $R$ | **Las combinaciones.** Con $k$ cambios son $2^k$. | $8$
- $N$ | **El total de personas.** | $6400$

### Símbolos de fichas anteriores
- $k$ | **Los cambios que se prueban.** | $3$
- $\sigma^2$ | **La varianza de cada respuesta.** Con un 30 %, $0.3\cdot0.7$. | $0.21$

## Definición y supuestos
:::anota
$$Y=\beta_0+\n{1}{\beta_Ax_A+\beta_Bx_B+\beta_Cx_C}+\n{2}{\beta_{AC}x_Ax_C}+\dots+\varepsilon$$
1 arriba | un término por cambio
2 abajo | la interacción: el producto de sus signos
:::

1. Las combinaciones se reparten por sorteo, con el mismo número de personas.
1. Las respuestas son independientes y varían parecido.

La **interacción** de A y C mide si A ayuda más cuando también está C. Su columna de signos se obtiene multiplicando las de A y C.

## Teorema
### a. Las columnas no se mezclan
El efecto de A estima $2\beta_A$, valgan lo que valgan los demás coeficientes.
### b. Todos los datos sirven para cada efecto
:::anota
$$\operatorname{Var}(\text{efecto})=\frac{\n{1}{4}\sigma^2}{N}$$
1 arriba | dos mitades de $N/2$ cada una
:::
### c. Frente a experimentos separados
Para medir $k$ cambios con el mismo margen, $k$ experimentos separados necesitan $k$ veces más personas.

## Demostración
**El plan.** La tabla de signos está equilibrada: en la mitad con A, los otros cambios están la mitad de las veces. Por eso, al restar mitades, lo demás se cancela.

### 1. Lo demás se cancela
Mira las cuatro cartas con $x_A=+1$. En ellas, $x_B$ vale $+1$ dos veces y $-1$ dos veces: suma cero. Pasa lo mismo con $x_C$ y con $x_Bx_C$. En las cuatro con $x_A=-1$, también. Los términos con A quedan $\beta_A$ en una mitad y $-\beta_A$ en la otra:
:::anota
$$E(\bar Y_{A+}-\bar Y_{A-})=\beta_A-(-\beta_A)=\n{1}{2\beta_A}$$
1 abajo | ni B ni C aparecen
:::
Los productos como $x_Ax_C$ también suman cero en cada mitad, porque dentro de ella $x_A$ no cambia y $x_C$ suma cero. **Queda probado (a).**
:::usa esperanza
La esperanza de una suma es la suma de las esperanzas.
:::
:::cuenta Las cuatro con firma
En las cartas 2, 4, 6 y 8, el sobre a mano va en dos y el recordatorio, en dos.
:::
### 2. Varianza del efecto
Cada mitad tiene $N/2$ personas, y su promedio varía $\sigma^2/(N/2)$. Las mitades son personas distintas, así que se suman: $2\sigma^2/N+2\sigma^2/N=4\sigma^2/N$. **Queda probado (b).**
:::usa var-combinacion
En una resta de dos promedios independientes, las varianzas se suman.
:::
:::cuenta Con 6400 cartas
$\sqrt{4\cdot0.21/6400}=0.0115$, es decir, 1.15 puntos.
:::
### 3. Experimentos separados
Un experimento para un solo cambio reparte sus $N$ personas en dos mitades: la varianza es la misma, $4\sigma^2/N$. Para $k$ cambios se hacen $k$, con personas nuevas en cada uno. En total son $kN$. **Queda probado (c).**
:::usa dos-proporciones ficha
El margen de una diferencia depende de cuánta gente hay en cada lado.
:::

## Un ejemplo resuelto
Son los datos inventados de la tabla. **Firma (A):**
:::anota
$$\n{1}{\frac{25+27+37+39}4}-\n{2}{\frac{23+25+31+33}4}=32-28=4$$
1 arriba | cartas con firma
2 abajo | cartas sin firma
:::

| Efecto | Puntos | Intervalo de 95 % |
|:--|--:|:--|
| Firma, A | 4 | 1.8 a 6.2 |
| Sobre a mano, B | 2 | −0.2 a 4.2 |
| Recordatorio, C | 10 | 7.8 a 12.2 |
| A con C | 2 | −0.2 a 4.2 |

El recordatorio es lo que más ayuda, y la firma también suma. Del sobre a mano no se puede decir todavía. **La interacción** sale igual, con su columna de signos: la firma aporta 2 puntos sin recordatorio y 6 con él, y la mitad de esa diferencia es 2.

## Problemas
### Combinaciones con cinco cambios
¿Cuántas combinaciones distintas hay con cinco cambios de dos niveles?
:::respuesta 32 0
Correcto.
:::
:::si 10
Eso es $5\cdot2$. Cada cambio duplica las combinaciones que ya había.
:::
:::si 25
Eso es $5^2$. La base es 2, los niveles.
:::
:::pista
$2\cdot2\cdot2\cdot2\cdot2$.
:::
:::solución
$2^5=32$. Por eso, con muchos cambios, se prueba solo una [[fraccion|parte]].
:::
### Efecto desde cuatro casillas
Se cruzan dos cambios en un aviso, A y B. Hacen clic 10 % sin nada, 16 % con A, 12 % con B y 22 % con los dos. ¿Cuál es el efecto de A, en puntos?
:::respuesta 8 0.01 puntos
Correcto. Con A, 19 %. Sin A, 11 %.
:::
:::si 6
Eso aporta A cuando no está B. El efecto promedia también el caso con B.
:::
:::si 12
Eso es la diferencia entre los dos juntos y nada.
:::
:::pista
Promedia las dos casillas con A y las dos sin A.
:::
:::solución
$(16+22)/2-(10+12)/2=19-11=8$ puntos.
:::
### Personas para cuatro cambios
Un experimento con 2000 personas mide un cambio con el margen que se necesita. Se quieren medir cuatro cambios, sin importar sus interacciones, con ese margen. ¿Qué conviene?
:::opciones
- Uno solo con 2000 personas y los cuatro cambios cruzados :: Correcto. Cada persona cuenta para los cuatro efectos.
- Cuatro experimentos de 500 :: Cada uno tendría el doble de margen.
- Cuatro experimentos de 2000 :: Da el margen, con cuatro veces más personas.
:::
:::pista
La varianza de un efecto es $4\sigma^2/N$, con cualquier número de cambios.
:::
:::solución
Con 16 combinaciones hay 125 personas en cada una. No se comparan combinaciones entre sí, sino mitades de 1000.
:::
### Producto de dos columnas
Demuestra que la columna de la interacción $x_Ax_C$ suma cero en las ocho cartas, y que multiplicada por la de A también.
:::pista
$x_A^2$ siempre vale 1.
:::
:::solución
Los signos de A y C forman cuatro parejas, cada una en dos cartas: $++$, $+-$, $-+$ y $--$. Sus productos son $1,-1,-1,1$, que suman cero. Al multiplicar por la columna de A queda $x_A\cdot x_Ax_C=x_A^2x_C=x_C$, y la columna de C tiene cuatro $+1$ y cuatro $-1$. También suma cero. Por eso el efecto de A y la interacción se estiman sin estorbarse.
:::

## Cuándo no vale
- **Si interesa una combinación concreta contra nada,** solo sirven esas dos casillas, y hace falta más gente: [[diseno-factorial]].
- **Con interacciones grandes,** el efecto promedio de un cambio puede no describir a nadie. Se informa por separado, con y sin el otro.
- **Dos niveles solo ven una recta.** Si lo mejor está en el medio, no se nota: [[punto-central]].
- **Si producir cada combinación cuesta mucho,** ocho versiones pueden ser más caras que más gente.
- **Con sitios en lugar de personas,** hace falta más de un sitio por combinación.

## En R
```r
d <- expand.grid(A = c(-1, 1), B = c(-1, 1), C = c(-1, 1))
d$y <- c(23, 25, 25, 27, 31, 37, 33, 39)
2 * coef(lm(y ~ A * B * C, d))[-1]      # A 4, B 2, C 10, A:C 2, las demás 0
100 * sqrt(4 * 0.21 / 6400)             # 1.15 puntos
```

## Para el informe
"Se probaron tres cambios a la vez en 6400 cartas. El recordatorio aumentó la respuesta en 10 puntos (IC 95 %: 8 a 12) y la firma de la directora, en 4 (2 a 6)."

## Dónde leerlo
El <a href="https://www.itl.nist.gov/div898/handbook/pri/section3/pri3331.htm" target="_blank" rel="noreferrer">manual del NIST</a> muestra la tabla de signos con tres factores. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2796056" target="_blank" rel="noreferrer">Collins, Dziak y Li</a> comparan cuánta gente pide cada diseño. En inglés.

## Explícalo sin mirar
1. Por qué una misma persona sirve para medir tres cambios.
1. Cómo se calcula el efecto de un cambio desde la tabla.
1. Qué mide la interacción entre dos cambios.
:::modelo Por qué una misma persona sirve para medir tres cambios.
Cada persona recibe una carta que lleva o no lleva cada uno de los tres cambios. Para medir la firma se comparan todas las cartas con firma contra todas las que no la llevan. En los dos lados, el recordatorio y el sobre están la mitad de las veces, así que no inclinan la comparación. Después se hace lo mismo con el recordatorio, usando otra vez a todos.
- Cada comparación divide a todos en dos mitades.
- Los otros cambios están igual de repartidos en las dos.
falta | Decir que con ocho grupos cada grupo queda chico. No se comparan grupos sueltos.
:::
