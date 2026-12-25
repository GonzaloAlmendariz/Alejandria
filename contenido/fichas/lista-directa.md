---
en: list experiment versus direct question
simbolos: ["σ²", "δ", "n*"]
alias: [lista o pregunta directa, item count technique, experimento de lista muestra, varianza de una lista, sesgo de sensibilidad, sensitivity bias, list experiment sample size]
preguntas: ["¿Conviene una lista o preguntar directo?", "¿Con qué tamaño vale la pena un experimento de lista?"]
respuesta: "La lista quita el sesgo de callar, pero agrega mucho azar. Conviene solo cuando la gente calla bastante y la muestra es grande."
formula: |
  $$n^*=\frac{\n{1}{2\bigl(2\sigma^2+\pi(1-\pi)\bigr)}-\n{2}{p(1-p)}}{\n{3}{\delta^2}}$$
  1 arriba | azar de la lista
  2 arriba | azar de la pregunta directa
  3 abajo | parte que calla, al cuadrado
  lee | el azar que agrega la lista, dividido entre el cuadrado de la parte que calla. Con más personas que esa cifra, gana la lista.
figura: lista-directa
apuesta:
  p: "Lo hace el 20 %, pero solo el 15 % lo admite. Hay 1000 entrevistas. ¿Qué método suele quedar más cerca del 20 %?"
  o: ["La pregunta directa", "El experimento de lista", "Los dos igual"]
  x: "Con 1000 personas, el azar de la lista pesa más que los 5 puntos que se callan."
confunde:
  - [sensible, "**\"Si el tema es delicado, la lista siempre es mejor.\"** Es falso. Con pocas entrevistas puede fallar más que preguntar directo. En la otra ficha está cómo se hace una lista. Aquí, desde qué tamaño conviene."]
---
## Notación
Un estudio inventado pregunta si alguien pagó una coima. A la mitad se le lee una lista de cuatro frases inofensivas. A la otra mitad, las mismas cuatro y la de la coima. Cada persona dice cuántas se le aplican.

- $\pi$ | **Parte que lo hizo de verdad.** | $0.20$
- $p$ | **Parte que lo admite si se le pregunta directo.** | $0.15$
- $\delta$ | **Parte que calla:** $\pi-p$. | $0.05$
- $\sigma^2$ | **Varianza de la cuenta de frases inofensivas.** | $0.75$
- $n^*$ | **Entrevistas desde las que gana la lista.** | $1277$

### Símbolos de fichas anteriores
- $n$ | **Entrevistas en total.** | $1000$, y $500$ por lista
- $V$ | **Varianza:** cuánto cambia una estimación de una muestra a otra. | $0.00332$ con la lista

## Definición y supuestos
El **error cuadrático medio** (*mean squared error*) es el promedio del error al cuadrado. Junta el sesgo y el azar. Aquí sirve para comparar los dos métodos.

1. La lista que oye cada persona se decide por sorteo, mitad y mitad.
1. Con la lista, todos cuentan bien y nadie miente.
1. Agregar la frase delicada no cambia lo que se contesta de las otras.
1. La cuenta de frases inofensivas no depende de haber pagado una coima.
1. Con la pregunta directa, quien no lo hizo dice que no.

## Teorema
### a. El azar de la lista
:::anota
$$V(\hat\pi)=\frac{\n{1}{2}}n\Bigl(\n{2}{2\sigma^2}+\pi(1-\pi)\Bigr)$$
1 arriba | cada lista la oye la mitad
2 abajo | las frases inofensivas de los dos grupos
:::
La lista no tiene sesgo, así que este es todo su error.
### b. El error de preguntar directo
:::anota
$$ECM=\n{1}{\delta^2}+\n{2}{\frac{p(1-p)}n}$$
1 arriba | sesgo, que no baja con más gente
2 abajo | azar
:::
### c. Desde cuántas entrevistas gana la lista
$$n>n^*=\frac{2\bigl(2\sigma^2+\pi(1-\pi)\bigr)-p(1-p)}{\delta^2}$$

## Demostración
**El plan.** Se calcula cuánto varía una respuesta en cada lista. La estimación es una resta de dos promedios, y sus varianzas se suman. Para la pregunta directa se separa el error en sesgo y azar. Al final se comparan los dos.

### 1. Una respuesta de la lista larga
Es la cuenta de frases inofensivas más un 1 si pagó una coima. Como no dependen una de la otra, las varianzas se suman:
:::anota
$$\n{1}{\sigma^2}+\n{2}{\pi(1-\pi)}$$
1 abajo | las cuatro frases
2 arriba | haber pagado o no
:::
:::usa covarianza ficha
Si dos cantidades no varían juntas, la varianza de su suma es la suma de sus varianzas.
:::
:::cuenta En el estudio
$0.75+0.20\cdot0.80=0.91$.
:::
### 2. La resta de los dos promedios
Cada lista la contestan $n/2$ personas. La varianza de cada promedio se divide entre ese número:
:::anota
$$V(\hat\pi)=\n{1}{\frac{\sigma^2+\pi(1-\pi)}{n/2}}+\n{2}{\frac{\sigma^2}{n/2}}$$
1 abajo | lista larga
2 abajo | lista corta
:::
Al juntar queda $\frac2n(2\sigma^2+\pi(1-\pi))$. **Queda probado (a).**
:::usa dos-medias ficha
Al restar dos promedios independientes, sus varianzas se suman.
:::
:::cuenta Con 1000 entrevistas
$\frac{0.91}{500}+\frac{0.75}{500}=0.00332$. El error estándar es 5.8 puntos.
:::
### 3. El error de la pregunta directa
Lo que se ve en la muestra se escribe $\hat p$, y gira alrededor de $p$. La distancia al valor real se separa en dos:
$$\hat p-\pi=(\hat p-p)-\delta$$
Al elevar al cuadrado y promediar, el producto cruzado se anula, porque $\hat p-p$ vale cero en promedio. Queda la varianza de $\hat p$ más $\delta^2$. **Queda probado (b).**
:::usa sesgo-varianza ficha
El error cuadrático medio es la varianza más el sesgo al cuadrado.
:::
:::cuenta Con 1000 entrevistas
$0.0025+\frac{0.15\cdot0.85}{1000}=0.00263$. Su raíz es 5.1 puntos.
:::
### 4. La comparación
La lista gana cuando (a) es menor que (b):
$$\frac{2(2\sigma^2+\pi(1-\pi))}n<\delta^2+\frac{p(1-p)}n$$
Se pasa el último término a la izquierda, se multiplica por $n$ y se divide entre $\delta^2$. **Queda probado (c).**
:::usa sesgo-varianza
El azar baja al dividirse entre $n$. El sesgo queda igual con cualquier tamaño.
:::
:::cuenta En el estudio
$\dfrac{3.32-0.1275}{0.0025}=1277$.
:::

## Un ejemplo resuelto
El mismo estudio con dos tamaños. El error es la raíz del error cuadrático medio, en puntos:

| Entrevistas | Lista | Directa |
|:--|--:|--:|
| 1000 | 5.8 | 5.1 |
| 2000 | 4.1 | 5.1 |

:::anota
$$\sqrt{\n{1}{0.0025}+\n{2}{0.000064}}=0.0506$$
1 arriba | lo que se calla
2 abajo | el azar, con 2000
:::
**Con 1000 conviene preguntar directo. Con 2000, la lista.** Duplicar la muestra casi no mejora la pregunta directa, porque su error es lo que la gente calla.

**Lo que pasó en estudios reales.** Una revisión de 30 años de listas encontró que, en general, la gente calla menos de 10 puntos. En compra de votos callaba 8 en promedio. De 264 estudios, 98 eran tan pequeños que habría sido mejor preguntar directo.

## Problemas
### Error estándar de una lista
Se entrevista a 800 personas, 400 con cada lista. La cuenta de frases inofensivas tiene varianza 0.5. La conducta la tiene el 10 %. ¿Cuál es el error estándar de la estimación, en puntos?
:::respuesta 5.22 0.05 puntos
Correcto.
:::
:::si 3.69
Dividiste entre las 800. Cada lista la contestó la mitad.
:::
:::si 3.84
Contaste el azar de las frases inofensivas una sola vez. Está en los dos grupos.
:::
:::pista
$2\cdot0.5+0.1\cdot0.9=1.09$.
:::
:::solución
$$\sqrt{\frac2{800}\cdot1.09}=0.0522$$
:::
### Error de una pregunta directa
Lo hace el 30 % y lo admite el 24 %. Hay 900 entrevistas. ¿Cuánto es la raíz del error cuadrático medio de la pregunta directa, en puntos?
:::respuesta 6.17 0.05 puntos
Correcto.
:::
:::si 1.42
Ese es solo el azar. Faltan los 6 puntos que se callan.
:::
:::si 7.42
Sumaste el sesgo y el error estándar. Se suman sus cuadrados y al final se saca la raíz.
:::
:::pista
El sesgo es 0.06. La varianza es $0.24\cdot0.76/900$.
:::
:::solución
$$\sqrt{0.0036+0.000203}=0.0617$$
Casi todo es sesgo. Con más entrevistas apenas cambia.
:::
### Entrevistas necesarias para una lista
En un tema, $2(2\sigma^2+\pi(1-\pi))$ es 3.2 y $p(1-p)$ es 0.2. La gente calla 10 puntos. ¿Desde cuántas entrevistas conviene la lista?
:::respuesta 300
Correcto.
:::
:::si 30
Dividiste entre 0.10. Va al cuadrado.
:::
:::si 320
Falta restar el azar de la pregunta directa.
:::
:::pista
$\delta^2=0.01$.
:::
:::solución
$$\frac{3.2-0.2}{0.01}=300$$
Si callaran 5 puntos, serían 1200. La mitad de sesgo pide cuatro veces más gente.
:::
### Lista y pregunta parecidas
La lista da 12 %, con error estándar de 6 puntos. La pregunta directa da 10 %, con 1 punto. ¿Se puede escribir que la gente contesta la verdad?
:::opciones
- No. Con ese error pudieron callar muchos puntos y no se vería :: Correcto. La diferencia es 2, con un error de 6. Entra desde que nadie calle hasta que calle más de la mitad de quienes lo hacen.
- Sí, los dos métodos coinciden :: Se parecen los números, pero el de la lista pudo salir 6 puntos más arriba o más abajo solo por azar.
- Sí, porque la lista no tiene sesgo :: No tener sesgo no la hace precisa en una sola muestra.
:::
:::pista
¿Qué diferencias entran en $2\pm12$?
:::
:::solución
La primera. Se escribe el intervalo de la diferencia: de 10 puntos menos a 14 más.
:::

## Cuándo no vale
- **Muchas personas cumplen todas las frases, o ninguna.** Quien cumple todas revela su respuesta, y calla una. Se eligen frases que casi nadie cumpla a la vez.
- **Las frases van juntas.** Si se eligen dos que casi nunca coinciden en la misma persona, $\sigma^2$ baja y la lista mejora.
- **La frase delicada cambia el tono.** La gente cuenta distinto las demás. Una prueba es comparar cuántos dicen 0, 1, 2 en cada grupo.
- **Interesa proteger a la persona.** Ahí la lista puede valer la pena aunque tenga más error.
- **Hay otra salida.** Contestar a solas, en papel o en una pantalla, protege la respuesta y no agrega este azar.

**Una combinación.** También se hace la pregunta directa a quienes oyeron la lista corta. Los que lo admiten ya se conocen, y la lista se usa solo para los demás. Exige que nadie admita algo que no hizo.

## En R
```r
lista <- function(n, s2, pi) sqrt(2 / n * (2 * s2 + pi * (1 - pi)))
directa <- function(n, pi, p) sqrt((pi - p)^2 + p * (1 - p) / n)
round(100 * c(lista(1000, .75, .2), directa(1000, .2, .15)), 1)      # 5.8 5.1
round(100 * c(lista(2000, .75, .2), directa(2000, .2, .15)), 1)      # 4.1 5.1
(2 * (2 * .75 + .16) - .15 * .85) / .05^2                            # 1277
```

## Para el informe
:::anota
"Con un experimento de lista, la conducta alcanza {1:20 % (EE 4.1)}. En la pregunta directa la admite {2:15 % (EE 0.8)}. {3:La diferencia no se distingue del azar}."
1 arriba | siempre con su error
2 abajo | se informan las dos
3 abajo | 5 puntos con un error de 4
:::

## Dónde leerlo
- @lohr(16.3), sobre preguntas delicadas.
- <a href="https://alexandercoppock.com/blair_coppock_moor_2020.pdf" target="_blank" rel="noreferrer">Blair, Coppock y Moor (2020)</a>, abierto y en inglés. Treinta años de listas y desde qué tamaño convienen.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5589210" target="_blank" rel="noreferrer">Aronow y otros (2015)</a>, abierto y en inglés. Cómo juntar la lista con la pregunta directa.

## Explícalo sin mirar
1. Por qué la lista tiene más azar que una pregunta directa.
1. Por qué más entrevistas no arreglan la pregunta directa.
1. Qué tres datos deciden cuál conviene.
1. Por qué dos resultados parecidos no prueban que la gente diga la verdad.
:::modelo Por qué la lista tiene más azar que una pregunta directa.
La respuesta trae mezcladas las frases inofensivas, que varían de una persona a otra sin relación con el tema.
- Ese azar entra dos veces, una por cada grupo.
- La frase delicada la oye solo la mitad de la gente.
- La pregunta directa la contestan todos y mide solo eso.
falta | Decir que la lista confunde a la gente. Aunque todos cuenten bien, tiene más azar.
:::
