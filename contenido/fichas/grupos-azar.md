---
en: Rao-Hartley-Cochran method
simbolos: ["p_g", "P_g", "N_g"]
alias: [rao hartley cochran, rao-hartley-cochran, RHC, grupos al azar con probabilidad desigual, sorteo proporcional sin reemplazo, random group method]
preguntas: ["¿Cómo sorteo según el tamaño sin repetir unidades?", "¿Hay un sorteo por tamaño con un error fácil de calcular?"]
respuesta: "Se reparten las unidades al azar en tantos grupos como muestra se quiere. En cada grupo se sortea una, con más probabilidad si es grande."
formula: |
  $$\hat Y=\sum_{g=1}^{n}\frac{\n{1}{y_g}\,\n{2}{P_g}}{\n{3}{p_g}}$$
  1 arriba | dato de la que salió en el grupo $g$
  2 arriba | tamaño del grupo, como parte del total
  3 abajo | tamaño de la que salió, como parte del total
  lee | cada unidad que sale representa a su grupo, y los grupos se suman.
figura: grupos-azar
apuesta:
  p: "Se arman los grupos al azar y en cada uno se sortea por tamaño. ¿Hace falta que los grupos queden de tamaño parecido para que el total no tenga sesgo?"
  o: ["No, sale bien con cualquier reparto", "Sí, si no hay sesgo", "Solo si la muestra es chica"]
  x: "Dentro de cada grupo se acierta en promedio con el total de ese grupo. El reparto solo cambia el error."
confunde:
  - [con-reemplazo, "**\"Sortear por tamaño sin repetir obliga a calcular la probabilidad de cada pareja.\"** Es falso con este método. La otra ficha permite que una unidad salga dos veces. Aquí no se repite, y la varianza sale igual de simple."]
---
## Notación
Cuatro mercados tienen 10, 20, 30 y 40 puestos. Venden 30, 40, 90 y 140 mil soles por semana: 300 en total. Se visitan dos. Son datos inventados.

- $p_i$ | **Tamaño del mercado $i$, como parte del total.** | $0.1,\;0.2,\;0.3,\;0.4$
- $N_g$ | **Cuántos mercados quedan en el grupo $g$.** | $2$ y $2$
- $P_g$ | **Suma de las $p_i$ del grupo $g$.** | Si quedan juntos el de 10 y el de 20: $0.3$
- $z_i$ | **Total que se deduce de un solo mercado:** $y_i/p_i$. | $300,\;200,\;300,\;350$

### Símbolos de fichas anteriores
- $y_i$ | **Ventas del mercado $i$.** | $30,\;40,\;90,\;140$
- $Y$ | **Ventas de todos.** | $300$
- $N$ | **Mercados que hay.** | $4$
- $n$ | **Mercados que se visitan.** También es el número de grupos. | $2$

## Definición y supuestos
El sorteo tiene dos pasos:
1. **Los grupos.** Se reparten las $N$ unidades al azar en $n$ grupos. Los tamaños $N_g$ se fijan antes, y conviene que sean iguales.
1. **Una por grupo.** En el grupo $g$, la unidad $i$ sale con probabilidad $p_i/P_g$. Cada grupo se sortea aparte.

Se conoce el tamaño de todas las unidades, y ninguno es cero.

## Teorema
### a. El total
$E(\hat Y)=Y$, con cualquier reparto en grupos.
### b. La varianza
:::anota
$$V(\hat Y)=\n{1}{k}\,\n{2}{\sum_i p_i(z_i-Y)^2}$$
1 arriba | probabilidad de que dos queden en el mismo grupo
2 abajo | lo que varía un sorteo de una sola unidad
:::
donde $k=\dfrac{\sum_g N_g(N_g-1)}{N(N-1)}$.
### c. Con grupos iguales
Es la varianza del [[con-reemplazo|sorteo con reemplazo]] multiplicada por $\dfrac{N-n}{N-1}$.

## Demostración
**El plan.** Con los grupos ya armados, cada uno es un sorteo chico y se acierta con su total. El error viene solo de comparar unidades del mismo grupo. Como los grupos se arman al azar, cada pareja coincide con la misma probabilidad. Eso convierte la suma dentro de los grupos en una suma sobre todas las parejas.

### 1. Un grupo acierta con su total
La unidad $i$ sale con probabilidad $p_i/P_g$ y aporta $y_iP_g/p_i$. En promedio:
:::anota
$$\sum_{i\in g}\n{1}{\frac{p_i}{P_g}}\cdot\n{2}{\frac{y_iP_g}{p_i}}=\sum_{i\in g}y_i$$
1 arriba | probabilidad de que salga
2 abajo | lo que aporta si sale
:::
Al sumar los grupos sale $Y$. Pasa con cualquier reparto, así que pasa en promedio. **Queda probado (a).**
:::usa horvitz ficha
Se divide entre la probabilidad de salir, y se cancela.
:::
:::cuenta Con el de 10 y el de 20 juntos
$P_g=0.3$. Aportan $90$ o $60$, con probabilidades $\tfrac13$ y $\tfrac23$. El promedio es $70$, que es $30+40$.
:::
### 2. La varianza de un grupo
El aporte del grupo es $P_gz_i$. La varianza de un sorteo se puede escribir comparando sus resultados por parejas:
:::anota
$$V_g=\sum_{i<j\,\in\,g}\n{1}{p_ip_j}\,\n{2}{(z_i-z_j)^2}$$
1 abajo | $P_g^2$ se cancela con las dos probabilidades
2 abajo | cuánto difieren los dos totales deducidos
:::
:::usa varianzas ficha
La varianza de una variable es la suma, por parejas de resultados, de sus probabilidades por su diferencia al cuadrado.
:::
:::cuenta Con el de 10 y el de 20 juntos
$0.1\cdot0.2\cdot(300-200)^2=200$. Directo: $\tfrac13\cdot20^2+\tfrac23\cdot10^2=200$.
:::
### 3. Todas las parejas
El paso 1 dice que el promedio es $Y$ con cualquier reparto. Entonces armar otros grupos no mueve el promedio, y $V(\hat Y)$ es el promedio de lo que varía dentro. Dos unidades quedan juntas con probabilidad $k$:
:::anota
$$V(\hat Y)=\n{1}{k}\sum_{\n{2}{i<j}}p_ip_j(z_i-z_j)^2$$
1 arriba | la misma para todas
2 abajo | ahora son todas las parejas
:::
:::usa entre-dentro ficha
La varianza total es la de los promedios más el promedio de las varianzas. Aquí la primera es cero.
:::
:::cuenta En los cuatro mercados
$k=\dfrac{2+2}{4\cdot3}=\tfrac13$. Las seis parejas dan $200+0+100+600+1800+300=3000$.
:::
### 4. De parejas a distancias
Es la cuenta del paso 2 al revés, con todas las unidades en un solo grupo de $P=1$:
$$\sum_{i<j}p_ip_j(z_i-z_j)^2=\sum_ip_i(z_i-Y)^2.$$
**Queda probado (b).** Con grupos iguales, $N_g=N/n$ y
:::anota
$$k=\frac{N/n-1}{N-1}=\n{1}{\frac1n}\cdot\n{2}{\frac{N-n}{N-1}}$$
1 abajo | lo que divide el sorteo con reemplazo
2 abajo | lo que se gana por no repetir
:::
**Queda probado (c).**
:::usa con-reemplazo ficha
Con reemplazo, la varianza es $\frac1n\sum p_i(z_i-Y)^2$.
:::
:::cuenta En los cuatro mercados
$V=\tfrac13\cdot3000=1000$. Con reemplazo, $3000/2=1500$, y $1500\cdot\tfrac23=1000$.
:::

## Un ejemplo resuelto
Quedan juntos el de 10 y el de 20, y el de 30 con el de 40. Salen el de 20 y el de 40.
:::anota
$$\hat Y=\frac{40\cdot\n{1}{0.3}}{0.2}+\frac{140\cdot\n{2}{0.7}}{0.4}=60+245=305$$
1 arriba | el primer grupo tiene 30 de los 100 puestos
2 arriba | el segundo, 70
:::
Los mercados venden 300, y la estimación dio 305 mil soles.

**El error real** es $\sqrt{1000}=31.6$. Con una muestra simple de dos mercados sería 101: no aprovecha que los grandes venden más.

**El error con una sola muestra.** Se compara cada total deducido con $\hat Y$:
:::anota
$$\hat V=\n{1}{\frac{\sum N_g^2-N}{N^2-\sum N_g^2}}\sum_gP_g(z_g-\hat Y)^2$$
1 abajo | aquí, $4/8$
:::
Da $0.5\,(0.3\cdot105^2+0.7\cdot45^2)=2362.5$, y un error estándar de 48.6. En promedio sobre todas las muestras, $\hat V$ da justo 1000. Aquí se comprobó con todos los grupos y todos los sorteos posibles.

## Problemas
### Total con dos grupos
En el primer grupo salió una unidad con dato 12, que tiene el 5 % del tamaño total. Su grupo reúne el 40 %. En el segundo salió una con dato 30 y el 15 % del tamaño, y su grupo reúne el 60 %. ¿Cuánto es el total estimado?
:::respuesta 216
Correcto. Son 96 y 120.
:::
:::si 440
Sumaste el total deducido de cada una. Cada una representa solo a su grupo: falta multiplicar por 0.4 y 0.6.
:::
:::si 42
Esa es la suma de los datos.
:::
:::pista
La primera aporta $12\cdot0.4/0.05$.
:::
:::solución
$$\frac{12\cdot0.4}{0.05}+\frac{30\cdot0.6}{0.15}=96+120=216$$
:::
### Varianza con nueve unidades
Nueve unidades se reparten en tres grupos de tres. La suma $\sum p_i(z_i-Y)^2$ es 800. ¿Cuánto es la varianza del total?
:::respuesta 200
Correcto.
:::
:::si 267
Esa es la del sorteo con reemplazo, $800/3$. Sin repetir, es menor.
:::
:::si 800
Falta multiplicar por la probabilidad de que dos queden juntas.
:::
:::pista
$k=\dfrac{3\cdot3\cdot2}{9\cdot8}$.
:::
:::solución
$$k=\frac{18}{72}=0.25\qquad0.25\cdot800=200$$
:::
### Ganancia por no repetir
Hay 100 distritos y se eligen 10, en grupos iguales. ¿En qué porcentaje baja la varianza frente al sorteo con reemplazo?
:::respuesta 9.1 0.1
Correcto.
:::
:::si 10
Es casi eso. El divisor es $N-1$, que da 9.1.
:::
:::si 91
Eso es lo que queda de la varianza.
:::
:::pista
Queda $\dfrac{100-10}{100-1}$.
:::
:::solución
$$1-\frac{90}{99}=9.1\,\%$$
Si se elige una parte chica de la población, no repetir casi no cambia el error.
:::
### Grupos armados a mano
Un equipo arma los grupos juntando distritos vecinos, para viajar menos. Luego sortea uno por grupo según su tamaño. ¿Qué se conserva?
:::opciones
- El total sin sesgo, pero no la fórmula de la varianza :: Correcto. El paso 1 vale con cualquier reparto. El paso 3 necesita que los grupos salgan al azar.
- Todo, porque el segundo paso sí es al azar :: La varianza supone que cualquier pareja puede quedar junta.
- Nada: el total también queda con sesgo :: Dentro de cada grupo se sigue acertando en promedio con su total.
:::
:::pista
¿En qué paso se usó que los grupos salen al azar?
:::
:::solución
La primera. Esos grupos son [[estratos|estratos]] con una sola unidad cada uno, y su error no se puede estimar bien.
:::

## Cuándo no vale
- **El dato no crece con el tamaño.** Si un mercado chico vende más que uno grande, los $z_i$ quedan muy distintos y el error sube.
- **Una unidad es enorme.** Sale casi siempre, y aun así puede quedar fuera. Conviene visitarla sin sorteo: [[unidades-seguras|unidades que entran seguro]].
- **Se quiere que todos los pesos sean iguales al final.** El peso es $P_g/p_g$ y depende del grupo que tocó.
- **Los tamaños están viejos.** No hay sesgo, pero se pierde la ventaja.

## En R
```r
x <- c(10, 20, 30, 40); y <- c(30, 40, 90, 140); p <- x / sum(x)
rhc <- function(n) {
  g <- sample(rep(1:n, length.out = length(x)))
  sum(sapply(1:n, function(k) { i <- which(g == k); P <- sum(p[i])
    s <- i[sample.int(length(i), 1, prob = p[i])]; y[s] * P / p[s] }))
}
set.seed(1); r <- replicate(20000, rhc(2)); round(c(mean(r), var(r)), -1)      # 300 1000
sum(p * (y / p - 300)^2) / 3                                                   # 1000
```

## Para el informe
:::anota
"Los {1:12 mercados se eligieron con probabilidad proporcional a sus puestos}, {2:uno en cada uno de 12 grupos formados al azar}. {3:La varianza se calculó con la fórmula de ese diseño}."
1 arriba | qué se usó como tamaño
2 arriba | el método
3 abajo | por qué el error no es una aproximación
:::

## Dónde leerlo
- @lohr(6.4), sobre sorteos desiguales sin reposición.
- <a href="https://arxiv.org/pdf/2305.15124" target="_blank" rel="noreferrer">Estudio que compara diseños con probabilidad desigual</a>, abierto y en inglés. Define los grupos y el estimador, y dice por qué convienen tamaños iguales.
- <a href="https://metricgate.com/docs/rao-hartley-cochran-pps/" target="_blank" rel="noreferrer">Explicación corta del método</a>, en inglés. Cuándo usarlo y sus límites.

## Explícalo sin mirar
1. Los dos pasos del sorteo.
1. Por qué no hay sesgo aunque los grupos queden disparejos.
1. Por qué la varianza solo depende de las parejas del mismo grupo.
1. Qué se pierde si los grupos se arman a mano.
:::modelo Por qué no hay sesgo aunque los grupos queden disparejos.
En cada grupo sale una unidad y su dato se divide entre su probabilidad de salir ahí. En promedio da el total del grupo.
- La probabilidad dentro del grupo es $p_i/P_g$, y se cancela con el peso.
- La suma de los totales de los grupos es el total, sea cual sea el reparto.
- El tamaño de los grupos cambia el error, no el promedio.
falta | Decir que todas las unidades tienen la misma probabilidad de salir. Las grandes tienen más, y por eso su peso es menor.
:::
