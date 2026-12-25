---
en: breakdown point
simbolos: []
alias: [punto de quiebre, breakdown point, estadística robusta, estimador resistente, contaminación, datos malos, resistencia a valores extremos]
preguntas: ["¿Cuántos datos malos aguanta un promedio?", "¿Qué medida resiste mejor los errores de la base?"]
respuesta: "Es la parte de los datos que hay que cambiar para llevar un resumen adonde se quiera. En la media basta uno. En la mediana, la mitad."
formula: |
  $$\text{quiebre}=\frac{\n{1}{\text{datos que hay que cambiar}}}{\n{2}{n}}$$
  1 arriba | los menos posibles para arruinar el resumen
  2 abajo | todos los datos
  lee | qué parte de los datos tiene que estar mal para que el resumen ya no diga nada.
figura: quiebre-estimador
apuesta:
  p: "En una base de 1000 ingresos, uno se digitó con seis ceros de más. ¿Qué medida puede quedar arruinada?"
  o: ["La media", "La mediana", "Ninguna, es uno en mil"]
  x: "Un solo dato puede llevar la media a cualquier valor. A la mediana la mueve un puesto, como mucho."
confunde:
  - [atipicos, "Allí se busca cuál es el dato raro. Aquí se elige una medida que resista aunque nadie lo encuentre."]
  - [aguanta, "También hay un valor de quiebre, pero es el del supuesto que haría falta romper para cambiar una conclusión."]
---
## Notación
Diez hogares inventados dicen cuánto gastan por semana, en soles: 40, 45, 50, 52, 55, 58, 60, 65, 70 y 405. El último debía ser 40.5.

- $n$ | **Cantidad de datos.** | $10$
- $m$ | **Datos cambiados por cualquier valor.** | $1$
- $\alpha$ | **Parte que se recorta en cada extremo.** | $0.2$
- $T$ | **El resumen:** media, mediana u otro. |
- $d$ | **Un desplazamiento muy grande,** igual para muchos datos. |

### Símbolos de fichas anteriores
- $y_{(k)}$ | **El dato que ocupa el lugar $k$** al ordenar de menor a mayor. | $y_{(10)}=405$

## Definición y supuestos
Un resumen **se arruina** si, al cambiar $m$ datos, se puede llevar tan lejos como se quiera. El punto de quiebre es la menor parte $m/n$ que lo logra.
:::anota
$$\n{1}{T(\text{datos})}\;\to\;\n{2}{T(\text{datos con }m\text{ cambiados})}$$
1 abajo | con la base buena
2 arriba | sin límite, si se arruina
:::

1. Los otros $n-m$ datos están bien.
1. Los cambiados pueden valer cualquier cosa y ponerse de acuerdo.
1. Se pide que $T$ siga a los datos: si todos suben 5, $T$ sube 5.

## Teorema
### a. La media
Se arruina con un dato: quiebre de $1/n$.
### b. La mediana y la media recortada
La mediana resiste mientras los malos sean menos de la mitad. Una media que recorta $\alpha n$ datos por lado resiste $\alpha n$ malos.
### c. Nadie pasa de la mitad
Ningún resumen que siga a los datos resiste si la mitad está mal.

## Demostración
**El plan.** Se mira qué puede hacer un grupo de datos malos. Mientras los buenos sean mayoría en el centro, el resumen queda entre ellos.

### 1. Un dato en la media
Si un dato cambia en $d$, la media cambia en
:::anota
$$\frac{\n{1}{d}}{\n{2}{n}}$$
1 arriba | puede ser enorme
2 abajo | está fijo
:::
Como $d$ no tiene límite, la media tampoco. **Queda probado (a).**
:::cuenta El error de digitación
De 40.5 a 405 hay 364.5. La media sube 36.45: de 53.55 a 90.
:::
### 2. Mediana y recorte
Supón que hay menos malos que la mitad. Todos juntos, a un lado, no alcanzan a ocupar el lugar del medio: ahí queda un dato bueno. La mediana está entre datos buenos y no puede irse lejos.

Al recortar $\alpha n$ por lado, los malos son a lo más $\alpha n$. Los que quedaron en los extremos se fueron. Si alguno no se fue, está entre dos datos buenos. El promedio de lo que queda también está entre datos buenos. **Queda probado (b).**
:::cuenta Con diez hogares
La mediana es 56.5. Si el 405 fuera cuatro millones, seguiría en 56.5. La media recortada al 20 % es 56.67 en los dos casos.
:::
### 3. El límite de la mitad
Toma una base con la mitad de los datos en su lugar y la otra mitad corrida en $d$. Se puede leer de dos formas:
:::anota
$$\n{1}{\text{mitad buena}}\;+\;\n{2}{\text{mitad corrida }d}$$
1 abajo | la base original, con la mitad malos
2 arriba | la base corrida, con la mitad malos
:::
Si $T$ resistiera, tendría que quedar cerca de la base original y también cerca de la corrida. Están a distancia $d$, que es tan grande como se quiera. No puede cumplir las dos. **Queda probado (c).**
:::cuenta Dos lecturas de la misma base
Cinco hogares gastan cerca de 50 y cinco, cerca de 5000. Ninguna fórmula puede decir cuál grupo es el equivocado. Hay que ir a los cuestionarios.
:::

## Un ejemplo resuelto
| Resumen | Con 405 | Con 40.5 | Malos que resiste |
|:--|--:|--:|--:|
| Media | 90 | 53.55 | 0 |
| Recortada, 10 % por lado | 56.88 | 53.19 | 1 |
| Recortada, 20 % por lado | 56.67 | 53.33 | 2 |
| Mediana | 56.5 | 53.5 | 4 |

**Resistir tiene un costo.** Si los datos siguen la curva normal y no hay errores, la mediana necesita más casos para el mismo margen:
:::anota
$$\frac{\n{1}{\pi}}{\n{2}{2}}=1.57$$
1 arriba | 3.14
2 abajo | 57 % más de entrevistas
:::
La media recortada al 20 % pierde mucho menos, cerca de 12 %. Por eso se usa tanto como punto medio.

## Problemas
### Malos que resiste un recorte
En una base de 50 datos se recorta 20 % por lado. ¿Cuántos datos malos resiste, aunque estén todos del mismo lado?
:::respuesta 10 0.001 datos
Correcto. Con 11, uno quedaría dentro del promedio.
:::
:::si 20
Son los que se quitan en total. Los malos podrían estar todos en un lado.
:::
:::pista
20 % de 50.
:::
:::solución
Se quitan 10 arriba y 10 abajo. Resiste 10.
:::
### Entrevistas que cuesta la mediana
Con datos normales y sin errores, la media necesita 100 entrevistas para cierto margen. ¿Cuántas necesita la mediana?
:::respuesta 157 0.5 entrevistas
Correcto.
:::
:::si 64
Es la eficiencia, $2/\pi$. Dice cuánto rinde cada entrevista. Se divide entre ella.
:::
:::pista
Multiplica por $\pi/2$.
:::
:::solución
$100\cdot1.571=157$.
:::
### Cambios para arruinar una mediana
¿Cuántos datos hay que cambiar para llevar la mediana de 101 datos adonde se quiera?
:::respuesta 51 0.001 datos
Correcto. Con 51 ya ocupan el lugar del medio.
:::
:::si 50
Con 50 a un lado, el lugar 51 todavía es de un dato bueno.
:::
:::pista
El lugar del medio es el 51.
:::
:::solución
Hacen falta 51: la mayoría.
:::
### Error que se repite
En una base, 30 % de los ingresos se anotó por año en vez de por mes. Se usará la mediana. ¿Queda bien?
:::opciones
- No se arruina, pero sale más alta de lo que debe :: Correcto. Los valores inflados empujan la mediana hacia arriba. Resistir no es acertar.
- Sí, porque 30 % es menos que la mitad :: Eso dice que no se va al infinito. No dice que no se mueva.
- No, la mediana se va tan lejos como la media :: Queda entre datos buenos.
:::
:::pista
¿Qué lugar ocupa el dato del medio si 30 % subió?
:::
:::solución
Lo correcto es hallar esos casos y dividirlos entre 12.
:::
### Quiebre del primer cuartil
Demuestra que el primer cuartil se arruina cambiando poco más de la cuarta parte de los datos, aunque resista más que eso por el otro lado.
:::pista
Lleva los datos cambiados muy abajo.
:::
:::solución
El primer cuartil deja una cuarta parte de los datos por debajo. Si se cambian algo más de $n/4$ datos por valores muy bajos, ellos ocupan todos los primeros lugares y también el del cuartil. Entonces el cuartil es uno de los cambiados y va adonde se quiera. Hacia arriba harían falta tres cuartas partes. Cuenta el lado más débil: cerca de 25 %.
:::

## Cuándo no vale
- **El valor extremo es verdadero y se necesita el total.** Para un presupuesto hace falta la media, con los hogares que gastan mucho incluidos.
- **Los malos se parecen a los buenos.** Un error de 10 % en muchos datos no lo detecta ni lo resiste nadie.
- **Hay pesos.** Cuenta la parte del peso que está mal, no la de las filas.

## En R
```r
g <- c(40, 45, 50, 52, 55, 58, 60, 65, 70, 405)
c(media = mean(g), recortada = mean(g, trim = 0.2), mediana = median(g))   # 90, 56.67 y 56.5
g[10] <- 4e6; c(mean(g), mean(g, trim = 0.2), median(g))                   # solo cambia la media
pi / 2                                                                     # 1.57
```

## Para el informe
"Se informa la mediana del gasto porque la base tiene valores que no se pudieron verificar. La media se presenta en el anexo, con y sin los tres valores más altos."

## Dónde leerlo
El <a href="https://stat.ethz.ch/Teaching/maechler/R/robust-tutorial/introrobstat_R.pdf" target="_blank" rel="noreferrer">curso de estadística robusta de la ETH de Zúrich</a> define el quiebre y compara cuánto se pierde con cada medida. En inglés.

## Explícalo sin mirar
1. Por qué un solo dato arruina la media.
1. Por qué nadie resiste si la mitad está mal.
1. Qué se paga por usar una medida que resiste.
:::modelo Por qué nadie resiste si la mitad está mal.
Si la mitad de los datos dice una cosa y la otra mitad dice otra muy lejana, no hay forma de saber cuál es la equivocada. Cualquier fórmula que se quede cerca de un grupo queda lejos del otro. Para que una medida resista, los datos buenos tienen que ser mayoría.
- Los dos grupos son igual de grandes.
- La fórmula no sabe cuál es el bueno.
- No puede estar cerca de los dos.
falta | Que hay que revisar los cuestionarios, porque la cuenta no lo resuelve.
:::
