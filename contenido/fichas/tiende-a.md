---
en: limit, convergence
simbolos: ["→", "∞"]
alias: [límite, tiende a, converge, infinito, limit, convergence, a largo plazo]
preguntas: ["¿Qué quiere decir la flecha en una fórmula?", "¿Tender a un valor es llegar a él?"]
respuesta: "Que algo tienda a un valor quiere decir que se le puede pedir cualquier cercanía y, desde cierto punto, la cumple siempre. No hace falta que llegue."
formula: |
  $$\frac{\n{1}{2n+5}}{n}\;\n{2}{\longrightarrow}\;\n{3}{2}$$
  1 arriba | con $n$ grande, el 5 ya no pesa
  2 abajo | cuando $n$ crece
  3 abajo | el valor al que se acerca
  lee | dos ene más cinco, entre ene, tiende a dos cuando ene crece.
figura: tiende-a
confunde:
  - [grandes-numeros, "Ese teorema dice que un promedio se acerca al valor real. Usa esta idea, con azar de por medio."]
  - [limite-central, "Lo que tiende allí es la forma de una distribución, no un número."]
---
## La idea
La palabra "límite" engaña. No es un muro ni un máximo. **Es un reto que siempre se gana:**

- Alguien pide una cercanía: "a menos de 0.1 de 2".
- Se responde con un tamaño: "desde $n=51$".
- Pide otra más exigente, 0.01, y también hay respuesta: desde $n=501$.

Si hay respuesta para **cualquier** cercanía, el límite es 2.

:::anota
$$\Bigl|\frac{2n+5}n-2\Bigr|=\n{1}{\frac5n}<\n{2}{0.1}\;\Rightarrow\;n>50$$
1 abajo | la distancia que falta
2 abajo | la cercanía pedida
:::

Tres confusiones comunes:
- **Puede no llegar nunca.** Aquí siempre faltan $5/n$.
- **Puede pasarse y volver.** El porcentaje de caras en muchas monedas sube y baja alrededor de 50.
- **$\infty$ no es un número.** "Cuando $n\to\infty$" es "cuando $n$ crece sin tope".

## Un ejemplo resuelto
No todo se acerca a la misma velocidad:

| $n$ | $1/n$ | $1/\sqrt n$ |
|--:|--:|--:|
| 100 | 0.01 | 0.10 |
| 10 000 | 0.0001 | 0.01 |
| 1 000 000 | 0.000001 | 0.001 |

:::anota
$$\frac1{\sqrt n}<0.01\;\Rightarrow\;n>\n{1}{10\,000}$$
1 abajo | con $1/n$ bastaban 100
:::

**Las dos tienden a cero.** El error de una encuesta baja como $1/\sqrt n$, la lenta. Por eso "con una muestra infinita el error es cero" es cierto y no ayuda: lo que importa es cuánto vale con la $n$ que se puede pagar.

## Problemas
### Muestra para una cercanía
La distancia al valor final es $1/\sqrt n$. ¿Desde qué $n$ queda por debajo de 0.05?
:::respuesta 400 1
Correcto.
:::
:::si 20
Falta elevar al cuadrado. La raíz de $n$ es 20.
:::
:::pista
$\sqrt n>1/0.05$.
:::
:::solución
$20^2=400$.
:::
### Límite de una fracción
¿A qué valor tiende $\dfrac{3n+100}{n}$ cuando $n$ crece?
:::respuesta 3 0
Correcto.
:::
:::si 103
Ese es el valor con $n=1$.
:::
:::pista
Reparte la fracción: $3+100/n$.
:::
:::solución
$100/n$ se va a cero y queda 3. Con $n=100$ todavía vale 4: está cerca del final solo si $n$ es mucho mayor que 100.
:::
### Una frase de manual
"Con $n$ grande, el promedio tiende a una distribución normal." Un informe usa $n=30$. ¿Qué falta?
:::opciones
- Saber si 30 ya es bastante para estos datos :: Correcto. El teorema promete que se acerca, no a partir de cuántos casos.
- Nada: 30 es grande :: Con ingresos muy inclinados, 30 puede ser poco. Con respuestas parecidas, sobra.
- Una muestra infinita :: Nunca la hay. Se necesita una cercanía suficiente.
:::
:::pista
¿El límite dice desde qué $n$?
:::
:::solución
Un límite habla del final del camino. Qué tan lejos se está con 30 depende de la forma de los datos, y se puede ver con una simulación.
:::

## Cuándo no vale
- **Tender a cero no es ser cero.** Un sesgo que baja con $n$ puede ser grande en la muestra que se tiene.
- **Un sesgo fijo no tiende a cero.** Si la lista deja fuera a los más pobres, más casos no lo arreglan.
- **Hay cosas que no tienden a nada,** como un promedio con [[cola-larga|colas muy largas]].

## En R
```r
n <- c(10, 100, 1000, 10000)
(2 * n + 5) / n                 # 2.5000 2.0500 2.0050 2.0005
rbind(1 / n, round(1 / sqrt(n), 3))
set.seed(4); round(cumsum(rbinom(10000, 1, 0.5))[n] / n, 3)    # se acerca a 0.5
```

## Para el informe
Se evita "tiende a" como adorno. "El porcentaje se acerca a 50 %" se dice solo si hay varias mediciones que lo muestran.

## Dónde leerlo
Los doctores de matemática explican <a href="https://www.themathdoctors.org/?p=9324" target="_blank" rel="noreferrer">qué quiere decir "acercarse" en un límite</a> y por qué la palabra confunde. En inglés.
