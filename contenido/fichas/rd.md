---
en: regression discontinuity design, running variable, cutoff, bandwidth
simbolos: [RD, RDD, h]
alias: [regresión discontinua, discontinuidad, regression discontinuity, rdd, corte, punto de corte, puntaje, ventana, ancho de banda, bandwidth, rdrobust, manipulación del puntaje, mccrary, focalización, umbral, sisfoh]
preguntas: ["El programa se da según un puntaje, ¿cómo mido su efecto?", "¿Qué tan cerca del corte debo mirar?"]
respuesta: "Si un puntaje decide quién entra, compara a quienes quedaron apenas a cada lado. El salto en el corte es el efecto ahí."
formula: |
  $$\tau_c=\n{1}{\lim_{r\downarrow c}}\n{2}{E[Y\mid R=r]}-\n{3}{\lim_{r\uparrow c}}E[Y\mid R=r]$$
  1 abajo | acércate al corte desde arriba
  2 arriba | el promedio de quienes tienen puntaje $r$
  3 abajo | ahora, desde abajo
  lee | el promedio justo por encima del corte menos el promedio justo por debajo.
figura: rd
calculadora: rd
apuesta:
  p: "Una beca se da desde 14 de nota. ¿Para quiénes vale el resultado?"
  o: [A quienes sacaron cerca de 14, A todos los becados, A todos los postulantes]
  x: "Quien sacó 19 no tiene con quién compararse cerca. Si se quiere mover un poco el corte, este resultado es el que interesa."
confunde:
  - [filtraciones, "**\"A los dos lados del corte la gente es igual, así que basta restar los promedios.\"** Es falso si el puntaje también se relaciona con el resultado. Por eso se usa una recta a cada lado. En la otra ficha, cruzar el corte sube la probabilidad de entrar. Aquí la decide."]
  - [mita, "Es la misma idea, con una frontera en un mapa en vez de un puntaje."]
---
## Notación
- $R_i$ | **El puntaje.** También **variable de asignación** o *running variable*. | nota
- $c$ | **El corte.** Recibe quien tiene $R_i\ge c$. | $14$
- $\tau_c$ | **El efecto en el corte.** | $200$ soles
- $h$ | **La ventana.** Se mira de $c-h$ a $c+h$. | $2$
- $\beta$ | **Cuánto sube $Y$ con el puntaje,** sin programa. | $50$ por punto
- $r\downarrow c,\;r\uparrow c$ | **Acercarse al corte** por arriba y por abajo. |
- $\sigma^2,\;m$ | **La varianza de $Y$ cerca del corte** y cuántos casos hay a cada lado. |
- $\alpha$ | **El promedio de $Y$ justo en el corte,** sin programa. Se lee "alfa". |
- $u_i$ | **La distancia de cada puntaje** al promedio de su lado. |
- $Y$ | **El resultado.** | ingreso en soles

## Definición y supuestos
1. **El puntaje decide.** Todos los de arriba reciben y ninguno de los de abajo.
1. **Continuidad.** Sin programa, el promedio de $Y$ no saltaría en $c$. Tampoco el promedio con programa.

El segundo falla si la gente **manipula su puntaje**, o si en el mismo corte cambia otra cosa.

Para (b) y (c) se supone, además, que cerca del corte la relación es recta, con la misma varianza $\sigma^2$, y que hay $m$ casos a cada lado repartidos por igual en la ventana.

## Teorema
### a. Salto y efecto en el corte
:::anota
$$\tau_c=E[\,\n{1}{Y(1)-Y(0)}\mid \n{2}{R=c}\,]$$
1 arriba | con programa menos sin él
2 abajo | solo en el corte
:::
### b. Sesgo de comparar promedios
La diferencia de promedios dentro de la ventana vale, en promedio:
:::anota
$$\n{1}{\tau_c}+\n{2}{\beta h}$$
1 arriba | el efecto
2 abajo | lo que sube solo, por tener más puntaje
:::
### c. Varianza con dos rectas
Con una recta a cada lado no hay sesgo. Pero la varianza del salto es cerca de
:::anota
$$\n{1}{\frac{8\sigma^2}m}\quad\text{en vez de}\quad\n{2}{\frac{2\sigma^2}m}$$
1 arriba | con dos rectas
2 arriba | con dos promedios
:::

## Demostración
**El plan.** En el corte no hay con quién comparar: de un lado todos reciben y del otro, nadie. Se llega a él por los dos lados, y el salto que queda es el efecto. (b) mide cuánto se equivoca quien compara los promedios de una ventana. (c) calcula cuánta precisión se pierde al corregir eso con dos rectas.

### 1. Límites en el corte
Por arriba todos reciben: el promedio de $Y$ es $E[Y(1)\mid R=r]$, y al acercarse llega a $E[Y(1)\mid R=c]$, porque no salta. Por abajo nadie recibe, y llega a $E[Y(0)\mid R=c]$. Resta. **Queda probado (a).**
:::usa metodos b
Cerca del corte el sesgo de selección se hace cero.
:::
:::cuenta La beca
Si al acercarse a 14 el promedio llega a 900 soles por abajo y a 1100 por arriba, $\tau_c=200$.
:::
### 2. Sesgo de los promedios
A cada lado, la distancia promedio al corte es $h/2$. Llama $\alpha$ a lo que se gana justo en el corte, sin programa. El promedio de arriba menos el de abajo:
:::anota
$$\Bigl(\alpha+\n{1}{\tau_c}+\n{2}{\beta\tfrac h2}\Bigr)-\Bigl(\alpha-\n{3}{\beta\tfrac h2}\Bigr)=\tau_c+\beta h$$
1 arriba | el efecto
2 abajo | a estos les sobra puntaje
3 arriba | a estos les falta
:::
**Queda probado (b).**
:::cuenta La beca
Con $h=4$: $200+50\cdot4=400$. El doble del efecto real.
:::
### 3. Predicción en el corte
La recta de cada lado da, en el corte, $\bar Y$ menos la pendiente por la distancia. Su varianza es
:::anota
$$\n{1}{\frac{\sigma^2}m}+\n{2}{\Bigl(\frac h2\Bigr)^2}\n{3}{\frac{\sigma^2}{\sum u_i^2}}$$
1 arriba | la varianza del promedio
2 abajo | qué tan lejos queda el corte, al cuadrado
3 arriba | la varianza de la pendiente
:::
Los puntajes repartidos por igual en un tramo de largo $h$ tienen varianza $\tfrac{h^2}{12}$, así que $\sum u_i^2\approx m\tfrac{h^2}{12}$. El segundo término queda en $3\sigma^2/m$:
:::anota
$$\n{1}{2}\Bigl(\n{2}{\frac{\sigma^2}m}+\n{3}{\frac{3\sigma^2}m}\Bigr)=\frac{8\sigma^2}m$$
1 abajo | dos lados
2 arriba | el promedio
3 abajo | la pendiente agrega el triple
:::
**Queda probado (c).**
:::usa robusto a
$V(b)=\sigma^2/\sum u_i^2$, y la pendiente no se correlaciona con $\bar Y$.
:::
:::cuenta Con 50 casos a cada lado
Si $\sigma=100$, los promedios dan una varianza de $2\cdot10\,000/50=400$ y un error de 20. Con dos rectas, $1600$ y $40$: el doble.
:::
:::nota Ancho de la ventana
Angosta: pocos casos, mucho error. Ancha: la relación deja de ser recta y vuelve el sesgo. Los programas la eligen buscando el equilibrio.
:::

## Un ejemplo resuelto
La beca sube el ingreso futuro en 200 soles. Cada punto de nota trae 50 más, con beca o sin ella. $\sigma=300$ y hay 50 postulantes por cada punto de nota.

| Ventana | Por lado | Promedios | Su error | Dos rectas | Su error |
|---|---|---|---|---|---|
| 4 puntos | 200 | 400 | 30 | 200 | 60 |
| 2 puntos | 100 | 300 | 42 | 200 | 85 |
| 1 punto | 50 | 250 | 60 | 200 | 120 |

Los promedios son más precisos, pero tienen sesgo. Con rectas y ventana de 4:
:::anota
$$\n{1}{200}\pm1.96\cdot\n{2}{60}=\n{3}{82\text{ a }318}$$
1 arriba | el salto
2 abajo | su error, de la tabla
3 arriba | el cero queda afuera
:::

**Tres revisiones antes de estimar el salto:**
1. **Cuenta los casos a cada lado.** Muchos casos justo encima de 14 son señal de puntajes manipulados.
1. **Repite con algo que la beca no pudo cambiar,** como la edad. No debe saltar.
1. **Prueba un corte falso,** en 12. No debe haber salto.

## Problemas
### Salto en el corte
En el corte, la recta de quienes reciben llega a 19.0 y la otra, a 16.5. ¿Cuál es el efecto?
:::respuesta 2.5
Correcto.
:::
:::pista
Mira solo los dos valores en el corte.
:::
:::solución
$19.0-16.5=2.5$.
:::
### Sesgo con una ventana de 6 puntos
Sin programa, el gasto sube 0.7 por punto de puntaje. Comparas promedios en una ventana de 6 puntos. ¿Cuánto sesgo tienes?
:::respuesta 4.2
Correcto.
:::
:::si 2.1
Esa es la contribución de un lado. Son dos.
:::
:::pista
$\beta h$.
:::
:::solución
:::anota
$$\n{1}{0.7}\cdot\n{2}{6}=4.2$$
1 arriba | lo que sube por cada punto
2 abajo | el ancho de la ventana
:::

Más que muchos efectos reales.
:::
### Error con la mitad de la ventana
Con dos rectas y casos repartidos por igual, reduces la ventana a la mitad. ¿Por cuánto se multiplica el error estándar?
:::respuesta 1.414 0.01
Correcto. Quedan la mitad de los casos.
:::
:::si 2 sin-raiz
Ese es el factor de la varianza.
:::
:::pista
$m$ baja a la mitad en $8\sigma^2/m$.
:::
:::solución
$\sqrt2=1.41$.
:::
### Concentración de puntajes
En un programa de vivienda, hay 40 hogares por punto en casi todo el rango y 110 justo debajo del corte que los hace elegibles. ¿Qué haces?
:::opciones
- Dudo del diseño: parte de los hogares manipuló su puntaje :: Correcto. Quienes supieron hacerlo son distintos de quienes no.
- Uso esos 110, son más casos cerca del corte :: Están ahí justamente por ser distintos.
- Ajusto una curva de grado cuatro :: Una curva no corrige quién está a cada lado. Y las de grado alto pueden crear saltos falsos.
:::
:::pista
¿Por qué habría tantos justo ahí?
:::
:::solución
La primera. A veces se excluye a los más cercanos al corte, y se informa.
:::
### Puntaje de pocos valores
Un programa entró en las escuelas con 8 secciones o más. ¿Qué problema hay para "acercarse" al corte?
:::pista
¿Existe una escuela con 7.9 secciones?
:::
:::solución
No hay casos entre 7 y 8, así que los límites de (a) no se pueden mirar: hay que extrapolar con la recta. El diseño depende más de que la relación sea recta entre 6, 7, 8 y 9. Conviene decirlo, y mostrar el resultado con distintos anchos.
:::

## Cuándo no vale
- **El resultado no vale lejos del corte.**
- **Si en el mismo corte empieza otro programa,** el salto es la suma de los dos. En el Perú, un mismo puntaje de pobreza abre varios.
- **Curvas de grado alto con toda la muestra** pueden crear un salto donde no lo hay. Usa rectas y una ventana.
- **Si en el corte cambia la pendiente y no hay salto,** se usa una [[regresion-quiebre|regresión con quiebre]].

## En R
```r
set.seed(1)
n <- 3000; nota <- runif(n, 6, 20); beca <- nota >= 14
y <- 1000 + 50 * (nota - 14) + 200 * beca + rnorm(n, 0, 300)
d <- nota - 14
coef(lm(y ~ beca * d, subset = abs(d) <= 4))["becaTRUE"]     # cerca de 200
mean(y[beca]) - mean(y[!beca])                               # muy distinto

library(rdrobust)            # elige la ventana y corrige el intervalo
rdrobust(y, nota, c = 14)
```

## Para el informe
:::anota
"Se comparó a postulantes {1:a menos de 4 puntos} del corte, con una recta a cada lado. La beca elevó el ingreso en 200 soles (IC 95 %: 82 a 318). El resultado vale para {2:quienes obtuvieron notas cercanas a 14}."
1 arriba | la ventana
2 abajo | quien sacó 19 no tiene con quién compararse
:::

## Dónde leerlo
- Gelman e Imbens, <a href="https://www.nber.org/papers/w20405" target="_blank" rel="noreferrer">por qué no usar polinomios de grado alto</a>, en inglés.
- Un caso peruano: <a href="https://www.nber.org/papers/w22995" target="_blank" rel="noreferrer">Pensión 65</a>, con el puntaje de pobreza.

## Explícalo sin mirar
1. Por qué quienes están muy cerca del corte son comparables.
1. Qué se gana y qué se pierde con una ventana angosta.
1. Las tres revisiones previas.
1. Un programa peruano con puntaje: qué más cambia en su corte.
