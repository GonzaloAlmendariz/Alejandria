---
en: price elasticity of demand, markup rule, break-even sales change
simbolos: ["ε", "p*"]
alias: [elasticidad precio, elasticidad de la demanda, precio óptimo, margen y descuento, price elasticity, markup]
preguntas: ["¿Me conviene bajar el precio?", "¿Qué pasa con las ventas si subo el precio?"]
respuesta: "Es el porcentaje que caen las ventas cuando el precio sube 1 %. Con ella y el costo se calcula el precio que deja más dinero."
formula: |
  $$p^*=\n{1}{k}\cdot\frac{\n{2}{\varepsilon}}{\varepsilon-1}$$
  1 abajo | costo de cada unidad
  2 arriba | elasticidad, mayor que uno
  lee | el precio que deja más es el costo, por la elasticidad dividida entre ella misma menos uno.
figura: elasticidad-precio
apuesta:
  p: "De cada venta te queda el 40 % del precio. Bajas el precio 10 %. ¿Cuánto tienen que subir las ventas para ganar lo mismo?"
  o: ["33 %", "10 %", "25 %"]
  x: "De cada 40 quedan 30. Para juntar lo mismo hay que vender un tercio más."
confunde:
  - [disposicion-pagar, "**\"Si baja el precio, vendo más y gano más.\"** Es falso muchas veces: se vende más y cada venta deja menos. En la otra ficha se pregunta a la gente cuánto pagaría. Aquí se mira cómo cambian las ventas."]
---
## Notación
Una tienda inventada vende un producto a 25 soles. Le cuesta 12.

- $p$ | **Precio.** | $25$ soles
- $k$ | **Costo de cada unidad.** Solo lo que se gasta por vender una más. | $12$ soles
- $q(p)$ | **Unidades que se venden a ese precio.** | $400$
- $\varepsilon$ | **Elasticidad.** Se lee "épsilon" y se escribe sin el signo menos. | $2.5$
- $K$ | **Tamaño del mercado,** un número fijo de la curva. |
- $G(p)$ | **Ganancia:** lo que queda por unidad, por las unidades. | $5200$ soles
- $p^*$ | **Precio que deja más ganancia.** | $20$ soles
- $\mu$ | **Margen:** la parte del precio que queda. Se lee "mu". | $0.52$
- $d$ | **Descuento,** como parte del precio. | $0.10$

## Definición y supuestos
La elasticidad compara dos cambios en porcentaje:
$$\varepsilon=\frac{\ln(q_1/q_2)}{\ln(p_2/p_1)}$$
Con cambios chicos se parece a dividir los dos porcentajes. Con cambios grandes, el logaritmo da lo mismo de ida que de vuelta: [[log|logaritmo y porcentaje]].

- **Menor que 1.** La gente casi no reacciona. Subir el precio sube el ingreso.
- **Mayor que 1.** La gente reacciona mucho. Subir el precio baja el ingreso.

Se supone:

1. La elasticidad es la misma en todo el tramo: $q(p)=K\,p^{-\varepsilon}$.
1. Cada unidad más cuesta lo mismo.
1. La competencia no cambia su precio.

## Teorema
### a. Ingreso y elasticidad
El ingreso $p\cdot q(p)$ sube con el precio si $\varepsilon<1$ y baja si $\varepsilon>1$.
### b. Precio que deja más
Si $\varepsilon>1$:
:::anota
$$p^*=k\cdot\n{1}{\frac{\varepsilon}{\varepsilon-1}}$$
1 abajo | baja hacia 1 cuando la gente reacciona mucho
:::
### c. Ventas que compensan un descuento
Para ganar lo mismo, las ventas tienen que subir en esta parte:
:::anota
$$\frac{\n{1}{d}}{\n{2}{\mu-d}}$$
1 arriba | lo que se rebaja
2 abajo | lo que queda de margen
:::

## Demostración
**El plan.** Se escribe el ingreso como una potencia del precio, y de su exponente sale (a). Para (b) se deriva la ganancia y se busca dónde cambia de signo. Para (c) no hace falta la elasticidad: se igualan las ganancias de antes y de después.

### 1. Ingreso como potencia
$$p\cdot q(p)=p\cdot K\,p^{-\varepsilon}=K\,p^{1-\varepsilon}$$
Si $\varepsilon<1$ el exponente es positivo y el ingreso crece con el precio. Si $\varepsilon>1$ es negativo y decrece. **Queda probado (a).**
:::cuenta El ejemplo
Con $\varepsilon=2.5$ el exponente es $-1.5$. A 25 soles entran $25\cdot400=10\,000$. A 20 entran $20\cdot699=13\,980$.
:::
### 2. Derivada de la ganancia
$$G(p)=(p-k)\,K\,p^{-\varepsilon}$$
Se deriva como un producto y se saca lo común:
$$G'(p)=K\,p^{-\varepsilon-1}\,\bigl[p-\varepsilon(p-k)\bigr]$$
Lo de afuera siempre es positivo. Manda el corchete, que se hace cero cuando $p(\varepsilon-1)=\varepsilon k$. Antes de ese precio es positivo y después, negativo. La ganancia sube hasta ahí y luego baja. **Queda probado (b).**
:::usa reglas
La derivada de un producto es la del primero por el segundo, más el primero por la del segundo.
:::
:::usa minimo
Para un máximo vale lo mismo al revés: la derivada pasa de positiva a negativa.
:::
:::cuenta El ejemplo
$12\cdot2.5/1.5=20$ soles.
:::
### 3. Antes y después del descuento
Antes, cada unidad deja $\mu p$. Después deja $\mu p-dp$. Si $q'$ son las ventas nuevas, se gana lo mismo cuando
$$q'\,(\mu-d)\,p=q\,\mu\,p$$
$$\frac{q'}{q}-1=\frac{\mu}{\mu-d}-1=\frac{d}{\mu-d}$$
**Queda probado (c).**
:::cuenta El ejemplo
A 20 soles el margen es $8/20=0.40$. Un descuento del 10 % pide $0.10/0.30=33\,\%$ más de ventas.
:::

## Un ejemplo resuelto
Son datos inventados. En semanas al azar la tienda cobró 25 o 20 soles. Vendió 400 y 699 por semana.
:::anota
$$\varepsilon=\frac{\ln(\n{1}{699/400})}{\ln(\n{2}{25/20})}=2.5$$
1 arriba | cuánto subieron las ventas
2 abajo | cuánto bajó el precio
:::

| Precio | Ventas | Ingreso | Ganancia |
|--:|--:|--:|--:|
| 25 | 400 | 10 000 | 5 200 |
| 20 | 699 | 13 980 | **5 592** |
| 16 | 1221 | 19 536 | 4 884 |

**A 16 soles entra mucho más dinero y se gana menos.** Una tienda que solo mira sus ventas escogería ese precio.

**¿Qué valores son normales?** Un metaanálisis sobre publicidad cita, para las marcas, un promedio de 2.62. Es más alto que el de un producto entero, porque quien deja una marca compra otra.

## Problemas
### Elasticidad con dos precios
Un producto baja de 10 a 8 soles y sus ventas suben de 300 a 500. ¿Cuál es la elasticidad, con logaritmos? Usa dos decimales.
:::respuesta 2.29 0.01
Correcto. Es mayor que 1: el ingreso subió.
:::
:::si 3.33
Dividiste 66.7 % entre 20 %. Con cambios tan grandes esa cuenta depende de por dónde se empiece.
:::
:::si 0.44
Está al revés: van las ventas arriba y los precios abajo.
:::
:::pista
$\ln(500/300)$ y $\ln(10/8)$.
:::
:::solución
$$\frac{\ln1.667}{\ln1.25}=\frac{0.511}{0.223}=2.29$$
:::
### Precio que deja más
Cada unidad cuesta 15 soles y la elasticidad es 4. ¿Qué precio deja más ganancia?
:::respuesta 20
Correcto. El margen es la cuarta parte del precio.
:::
:::si 60
Falta dividir entre $\varepsilon-1=3$.
:::
:::si 18.75
Sumaste la cuarta parte al costo. El margen se mide sobre el precio.
:::
:::pista
$4/3$ del costo.
:::
:::solución
$$15\cdot\frac{4}{3}=20$$
:::
### Descuento con poco margen
El margen es del 25 % y se ofrece un descuento del 10 %. ¿Qué porcentaje más hay que vender para ganar lo mismo? Redondea al entero.
:::respuesta 67 0.5
Correcto. Con poco margen, un descuento chico sale muy caro.
:::
:::si 40
Dividiste entre el margen de antes. Después del descuento queda 15 %.
:::
:::si 10
El descuento y las ventas no se compensan uno a uno.
:::
:::pista
De 25 quedan 15.
:::
:::solución
$$\frac{0.10}{0.25-0.10}=0.67$$
:::
### Subida en diciembre
En diciembre una tienda subió sus precios y vendió más. El dueño concluye que a la gente no le importa el precio. ¿Qué falta?
:::opciones
- Comparar con lo que habría vendido en diciembre sin la subida :: Correcto. La temporada subió las ventas y tapó el efecto del precio.
- Subirlos otra vez para confirmar :: Si es en otro mes, vuelve a mezclar las dos cosas.
- Nada, los datos lo muestran :: Cambiaron el precio y el mes a la vez.
:::
:::pista
¿Qué más cambia en diciembre?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La elasticidad es menor que 1.** La fórmula del precio no da un número con sentido. Significa que conviene subirlo hasta que la gente empiece a reaccionar.
- **El precio lo mueve la demanda.** Si se sube cuando hay más compradores, los datos mezclan las dos cosas. Se sortean semanas o tiendas: [[por-turnos|sorteo por turnos]].
- **Se sale del tramo observado.** Con datos de 20 y 25 soles no se sabe qué pasa a 50.
- **La competencia responde.** Si todos bajan, las ventas suben mucho menos.
- **Es un derecho o una medicina.** Que alguien siga comprando con el precio alto no quiere decir que pueda pagarlo.
- **Una prueba de cuatro precios,** del sorteo a la recomendación, está en [[caso-precio]].

## En R
```r
elasticidad <- function(p1, q1, p2, q2) log(q2 / q1) / log(p1 / p2)
round(c(elasticidad(25, 400, 20, 699), elasticidad(10, 300, 8, 500)), 2)   # 2.50 2.29
q <- function(p) 400 * (p / 25)^-2.5
p <- c(25, 20, 16)
round(rbind(ventas = q(p), ingreso = p * q(p), ganancia = (p - 12) * q(p)))
optimize(function(p) (p - 12) * q(p), c(13, 60), maximum = TRUE)$maximum    # 20
c(12 * 2.5 / 1.5, 15 * 4 / 3, .1 / .3, .1 / .15)                            # 20 20 0.333 0.667
```

## Para el informe
:::anota
"En ocho semanas con el precio sorteado, {1:la elasticidad fue 2.5}. Con ese valor y un costo de 12 soles, {2:el precio que deja más está cerca de 20}. {3:No se probaron precios menores de 20}."
1 arriba | cuánto reaccionan
2 abajo | la recomendación
3 abajo | hasta dónde llega el dato
:::

## Dónde leerlo
- <a href="https://econ102txt.pugetsound.edu/sec_measures-market-power-elasticity.html" target="_blank" rel="noreferrer">Texto de economía, Universidad de Puget Sound</a>, abierto y en inglés. La relación entre el margen y la elasticidad, con ejemplos.
- <a href="https://www.gwern.net/doc/economics/advertising/2011-sethuraman.pdf" target="_blank" rel="noreferrer">Sethuraman, Tellis y Briesch (2011)</a>, en inglés. Compara la elasticidad de la publicidad, 0.12, con la del precio.

## Explícalo sin mirar
1. Qué quiere decir una elasticidad de 2.
1. Por qué el precio que más ingresa no es el que más deja.
1. Por qué un descuento es más caro cuando el margen es chico.
1. Por qué las ventas de antes no bastan para calcularla.
:::modelo Por qué un descuento es más caro cuando el margen es chico.
Porque el descuento sale entero de lo que queda en cada venta.
- Con 40 de margen, rebajar 10 deja 30: hay que vender un tercio más.
- Con 25 de margen, rebajar 10 deja 15: hay que vender dos tercios más.
falta | Decir qué pasa si el descuento iguala al margen: no hay venta que lo compense.
:::
