---
en: birthday problem, coincidences
simbolos: ["N", "n"]
alias: [paradoja del cumpleaños, birthday problem, birthday paradox, coincidencias, probabilidad de coincidencia, códigos repetidos, colisiones, ley de los números muy grandes]
preguntas: ["¿Es raro que dos personas cumplan años el mismo día?", "¿Cuántos códigos necesito para que no se repitan?"]
respuesta: "Entre muchas personas hay muchísimas parejas, y cada pareja es una oportunidad de coincidir. Por eso las coincidencias aparecen mucho antes de lo que parece."
formula: |
  $$\frac{\n{1}{23}\cdot22}{2}=\n{2}{253}$$
  1 arriba | personas en la sala
  2 arriba | parejas que podrían coincidir
  lee | veintitrés por veintidós entre dos, doscientas cincuenta y tres parejas.
figura: coincidencias
calculadora: coincidencias
apuesta:
  p: "¿Con cuántas personas ya es más probable que dos cumplan años el mismo día?"
  o: ["23", "183", "60"]
  x: "Con 23 personas hay 253 parejas. No hace falta que alguien coincida contigo, sino dos cualquiera."
confunde:
  - [muchas, "Es la misma idea con pruebas estadísticas: muchas oportunidades de salir por azar."]
  - [duplicados, "**\"Dos registros con los mismos cuatro dígitos son la misma persona.\"** Con cien registros ya es normal que dos coincidan sin serlo."]
---
## Notación
En una sala hay 23 personas. Se anota el día de cumpleaños de cada una.

- $n$ | **Cuántas personas** hay. | $23$
- $N$ | **Cuántos valores posibles** existen, todos igual de probables. | $365$ días
- $\lambda$ | **Las parejas que se espera que coincidan,** en promedio. Se lee "lambda". | $0.69$

### Símbolos de fichas anteriores
- $\prod$ | **Una multiplicación** de varios números, como $\sum$ es una suma. |
- $e$ | **El número 2.718…** |

## Definición y supuestos
Hay **coincidencia** si dos personas cualquiera tienen el mismo valor.

Se supone que:
1. Los $N$ valores son igual de probables.
1. Cada persona tiene el suyo sin relación con las demás.
1. $n$ no pasa de $N$. Si pasara, la coincidencia sería segura.

## Teorema
### a. La probabilidad exacta
$$P(\text{alguna coincidencia})=1-\prod_{i=1}^{n-1}\Bigl(1-\frac iN\Bigr)$$
### b. Las parejas esperadas
:::anota
$$\lambda=\n{1}{\frac{n(n-1)}{2}}\cdot\n{2}{\frac1N}$$
1 arriba | parejas que se forman
2 abajo | probabilidad de que una coincida
:::
### c. Una cuenta corta
$$P(\text{alguna coincidencia})\ge1-e^{-\lambda}$$
Si $n$ es chico al lado de $N$, casi es una igualdad. La probabilidad llega a la mitad cerca de $n=1.18\sqrt N$.

## Demostración
**El plan.** (a) hace entrar a las personas una por una y calcula que nadie coincida. (b) cuenta parejas. (c) cambia cada factor por una exponencial y suma los exponentes.

### 1. Entrar de a uno
La segunda persona evita a la primera con probabilidad $1-1/N$. La tercera evita dos días distintos: $1-2/N$. La última evita $n-1$. Se multiplican, y lo que falta para 1 es la probabilidad de alguna coincidencia. **Queda probado (a).**
:::cuenta Tres personas
$1-\dfrac{364}{365}\cdot\dfrac{363}{365}=0.8\,\%$.
:::
### 2. Contar parejas
Hay $n(n-1)/2$ parejas y cada una coincide con probabilidad $1/N$. Los promedios se suman aunque las parejas compartan personas. **Queda probado (b).**
:::casas
$253/365=0.69$.
:::
### 3. La cuenta corta
Para cualquier $x$ se cumple $1-x\le e^{-x}$. Se usa en cada factor y se suman los exponentes:
$$\prod\Bigl(1-\frac iN\Bigr)\le e^{-(1+2+\dots+(n-1))/N}=e^{-\lambda}$$
porque $1+2+\dots+(n-1)=n(n-1)/2$. Restar de 1 da vuelta la desigualdad. Para llegar a la mitad hace falta $\lambda=0.69$, es decir, $n^2$ cerca de $1.39\,N$, y la raíz de 1.39 es 1.18. **Queda probado (c).**
:::casas
$1-e^{-0.69}=50.0\,\%$. La exacta es 50.7 %. Y $1.18\cdot\sqrt{365}=22.5$.
:::

## Un ejemplo resuelto
Para no guardar documentos completos, una encuesta identifica a cada persona con los **últimos cuatro dígitos** de su documento. Hay 10 000 combinaciones y solo 100 personas. ¿Alcanza?

:::anota
$$\lambda=\frac{\n{1}{100\cdot99/2}}{\n{2}{10\,000}}=0.495$$
1 arriba | 4950 parejas
2 abajo | combinaciones de cuatro dígitos
:::

$1-e^{-0.495}=39\,\%$. **En 4 de cada 10 encuestas así habrá dos personas con el mismo código.** Con 1000 personas se esperan 50 parejas repetidas.

Con seis dígitos, $\lambda$ baja a 0.005. Para no repetir, el número de códigos tiene que ser mucho mayor que el **cuadrado** de las personas.

**Lo mismo explica las noticias asombrosas.** Algo que le pasa a una persona entre un millón, cada día, le ocurre a 30 personas al día en un país de 30 millones.

## Problemas
### Parejas esperadas
En una base de 40 personas se les da un número al azar del 1 al 1000. ¿Cuántas parejas con el mismo número se esperan, en promedio?
:::respuesta 0.78 0.005
Correcto.
:::
:::si 1.56
Contaste cada pareja dos veces.
:::
:::si 0.04
Dividiste 40 entre 1000. Se cuentan parejas, no personas.
:::
:::pista
$40\cdot39/2=780$ parejas.
:::
:::solución
$780/1000=0.78$. La probabilidad de alguna coincidencia es $1-e^{-0.78}=54\,\%$.
:::
### Personas para la mitad
Hay 2500 códigos posibles, asignados al azar. ¿Con cuántas personas la probabilidad de una coincidencia llega a la mitad? Usa la cuenta corta.
:::respuesta 59 1
Correcto.
:::
:::si 1250
Eso es la mitad de los códigos. Basta con que coincida cualquier pareja.
:::
:::si 50
Falta multiplicar por 1.18.
:::
:::pista
$1.18\sqrt{2500}$.
:::
:::solución
$1.18\cdot50=59$.
:::
### Dos entrevistas iguales
En una encuesta de 1500 personas, dos entrevistas tienen las mismas respuestas en las 6 preguntas de datos básicos. ¿Es fraude?
:::opciones
- No por sí solo: hay más de un millón de parejas :: Correcto. Con seis preguntas y pocas opciones, alguna coincidencia es segura.
- Sí, es casi imposible por azar :: Es muy raro para una pareja elegida de antemano, y hay 1 124 250.
- Sí, si las hizo la misma entrevistadora :: Es una razón para mirar más. No alcanza como prueba.
:::
:::pista
$1500\cdot1499/2$.
:::
:::solución
Se calcula cuántas coincidencias se esperarían y se comparan más preguntas. Coincidir en 60 de 60 sí es otra cosa: [[inventadas]].
:::
### Coincidir contigo
En una sala de 23 personas, tú incluida, ¿por qué la probabilidad de que alguien cumpla años **contigo** es solo de 6 %? Escribe la cuenta y demuestra que hacen falta más de 180 personas para que supere la mitad.
:::pista
Ahora hay 22 parejas, no 253.
:::
:::solución
Cada una de las otras $n-1$ personas evita tu día con probabilidad $364/365$. Nadie coincide con probabilidad $(364/365)^{n-1}$. Con 22 personas, $1-0.941=5.9\,\%$. Por la cuenta corta, para que nadie coincida valga la mitad, $(n-1)/365$ tiene que ser cerca de 0.69, que son unas 253 personas más. Con 180, $(364/365)^{179}=0.61$: todavía es más probable que nadie coincida.
:::

## Cuándo no vale
- **Si unos valores son más comunes,** hay más coincidencias que las que da la cuenta. Pasa con apellidos, con fechas digitadas como 1 de enero y con edades terminadas en 0.
- **Si se eligió el dato después de verlo,** se cuentan también las otras coincidencias que habrían sorprendido igual.
- **Entre personas relacionadas,** como mellizos o vecinos, no son independientes.
- **Una coincidencia esperada no excluye un error.** Solo dice que no hace falta uno para explicarla.

## En R
```r
pbirthday(23)                                        # 0.507
corta <- function(n, N) 1 - exp(-n * (n - 1) / (2 * N))
round(corta(c(23, 100), c(365, 10000)), 3)           # 0.500 y 0.390
qbirthday(0.5, classes = 2500)                       # 60 con la cuenta exacta
1 - (364 / 365)^22                                   # 0.059
```

## Para el informe
"El código de cuatro dígitos no identifica a una persona: con 1000 entrevistados se esperan 50 parejas repetidas. Se agregaron dos dígitos al azar y se comprobó que no hubiera repeticiones."

## Dónde leerlo
<a href="https://www.stat.berkeley.edu/users/aldous/157/Papers/diaconis_mosteller.pdf" target="_blank" rel="noreferrer">Diaconis y Mosteller</a> estudian las coincidencias, las casi coincidencias y por qué lo muy raro ocurre a diario. En inglés.

## Explícalo sin mirar
1. Por qué se cuentan parejas y no personas.
1. Qué parte de la cuenta crece con el cuadrado.
1. Cuántos códigos hacen falta para no repetir.
:::modelo Por qué se cuentan parejas y no personas.
Para que haya una coincidencia hacen falta dos personas, y pueden ser dos cualquiera. Con 23 personas hay 253 parejas distintas, y cada una tiene su propia oportunidad. Al doblar las personas, las parejas se multiplican casi por cuatro.
- Una coincidencia es de a dos.
- Vale cualquier pareja.
- Las parejas crecen con el cuadrado.
falta | Calcular la probabilidad de que alguien coincida con una persona fija.
:::
