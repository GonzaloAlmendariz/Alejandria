---
en: differential privacy, Laplace mechanism
simbolos: []
alias: [privacidad diferencial, differential privacy, mecanismo de Laplace, epsilon de privacidad, ruido para proteger datos, garantía de privacidad]
preguntas: ["¿Se puede garantizar que un dato publicado no revele a nadie?", "¿Qué significa el epsilon?"]
respuesta: "Es agregar un azar medido al resultado, de modo que salga casi igual con una persona o sin ella. Un número, épsilon, dice cuánto es casi."
formula: |
  $$\frac{P(\text{resultado con la persona})}{P(\text{resultado sin ella})}\le\n{1}{e^{\varepsilon}}$$
  1 abajo | cerca de 1 si $\varepsilon$ es chico
  lee | ver el resultado casi no ayuda a saber si la persona estaba.
figura: privacidad-diferencial
apuesta:
  p: "Se publica un conteo con un poco de azar. ¿En cuál se nota más ese azar?"
  o: ["En un distrito con 4 casos", "En una región con 4000 casos", "En los dos igual"]
  x: "El azar agregado mide lo mismo en los dos. Sobre 4 casos es enorme y sobre 4000 no se ve."
confunde:
  - [sensible, "Allí cada persona agrega el azar a su propia respuesta. Aquí responde la verdad y el azar se agrega al resultado."]
  - [redondeo-azar, "También cambia el número al azar, pero no da una garantía si se publican muchas tablas."]
---
## Notación
Una oficina publica cuántas personas de un distrito inventado reciben un tratamiento.

- $x$ | **Conteo verdadero.** | $130$
- $Z$ | **Azar que se agrega.** Puede ser positivo o negativo. |
- $\varepsilon$ | **Pérdida de privacidad que se acepta.** Menos es más protección. | $0.5$
- $h(z)$ | **Densidad de $Z$:** qué tan probable es cada valor. |

## Definición y supuestos
Se publica $x+Z$. El azar sigue la distribución de Laplace, con forma de carpa:
:::anota
$$h(z)=\n{1}{\frac{\varepsilon}{2}}\,\n{2}{e^{-\varepsilon|z|}}$$
1 abajo | altura al centro
2 arriba | baja igual a los dos lados
:::

1. **Agregar o quitar a una persona cambia el conteo en 1, como mucho.**
1. El azar se sortea aparte para cada resultado que se publica.
1. No importa qué más sepa quien mira el resultado.

## Teorema
### a. La garantía
Para cualquier resultado, la probabilidad con la persona es a lo más $e^{\varepsilon}$ veces la probabilidad sin ella.
### b. Lo que cuesta
El error agregado tiene desviación $\sqrt2/\varepsilon$, sin importar el tamaño del conteo.
### c. Las pérdidas se suman
Si se publican dos resultados con $\varepsilon_1$ y $\varepsilon_2$, juntos tienen una pérdida de $\varepsilon_1+\varepsilon_2$.

## Demostración
**El plan.** Se compara la altura de dos carpas iguales corridas un paso. El cociente de alturas nunca pasa de $e^{\varepsilon}$.

### 1. Dos conteos vecinos
Con la persona el conteo es $x$ y sin ella, $x-1$. Para publicar un valor $y$ hacen falta $z=y-x$ o $z=y-x+1$. El cociente de densidades es
:::anota
$$\frac{e^{-\varepsilon|y-x|}}{e^{-\varepsilon|y-x+1|}}=e^{\varepsilon(\n{1}{|y-x+1|-|y-x|})}$$
1 abajo | a lo más 1
:::
Dos números que se diferencian en 1 tienen valores absolutos que se diferencian en 1 o menos. El cociente es a lo más $e^{\varepsilon}$. Al sumar sobre un grupo de resultados se mantiene. **Queda probado (a).**
:::cuenta Qué permite saber
Alguien cree que hay 50 % de probabilidad de que su vecino esté en la lista. Con $\varepsilon=0.5$, $e^{0.5}=1.65$. Después de ver el resultado, su creencia sube como mucho a $1.65/2.65=62\,\%$. Con $\varepsilon=5$ podría llegar a 99 %.
:::
### 2. El error
Sin el signo, $Z$ es una [[exponencial]] con promedio $1/\varepsilon$ y varianza $1/\varepsilon^2$. El promedio de su cuadrado es
:::anota
$$\n{1}{\frac1{\varepsilon^2}}+\n{2}{\frac1{\varepsilon^2}}=\frac{2}{\varepsilon^2}$$
1 abajo | varianza
2 arriba | promedio al cuadrado
:::
Como $Z$ es simétrica, su promedio es cero y esa es su varianza. **Queda probado (b).**
:::cuenta Con $\varepsilon=0.5$
$\sqrt2/0.5=2.83$ personas.
:::
### 3. Dos resultados
Los sorteos son independientes, así que la probabilidad de ver los dos resultados es un producto. Cada factor cambia a lo más $e^{\varepsilon_1}$ y $e^{\varepsilon_2}$. El producto cambia a lo más $e^{\varepsilon_1+\varepsilon_2}$. **Queda probado (c).**
:::cuenta Diez tablas
Diez tablas con $\varepsilon=0.5$ cada una tienen una pérdida de 5. La protección que parecía fuerte ya no lo es.
:::

## Un ejemplo resuelto
El mismo azar, con $\varepsilon=0.5$, en tres lugares. El error queda por debajo de 6 personas 95 de cada 100 veces:
:::anota
$$P(|Z|>c)=e^{-\varepsilon c}=0.05\;\Rightarrow\;c=\frac{\n{1}{3.00}}{\n{2}{0.5}}=6$$
1 arriba | $\ln20$
2 abajo | $\varepsilon$
:::

| Lugar | Casos | Error posible |
|:--|--:|--:|
| Región | 4000 | 0.15 % |
| Distrito | 130 | 4.6 % |
| Caserío | 4 | 150 % |

**La protección se paga donde hay poca gente.** En el caserío, el número publicado casi no informa. Es lo que se busca: ahí un dato exacto señalaría a alguien.

## Problemas
### Error para una protección fuerte
Se publica un conteo con $\varepsilon=0.2$. ¿Cuál es la desviación del azar agregado?
:::respuesta 7.07 0.01 personas
Correcto.
:::
:::si 0.28
Multiplicaste. Con un épsilon más chico, el error tiene que ser más grande.
:::
:::si 5
Es $1/\varepsilon$. Falta la raíz de 2.
:::
:::pista
$\sqrt2/\varepsilon$.
:::
:::solución
$1.414/0.2=7.07$.
:::
### Pérdida de tres tablas
Se publican tres tablas sobre las mismas personas, con $\varepsilon$ de 0.3, 0.3 y 0.4. ¿Cuál es la pérdida total?
:::respuesta 1 0.001
Correcto.
:::
:::si 0.4
Es la mayor de las tres. Las pérdidas se suman.
:::
:::si 0.33
Es el promedio. Cada tabla agrega información.
:::
:::pista
Parte (c).
:::
:::solución
$0.3+0.3+0.4=1$.
:::
### Lectura de épsilon
Con $\varepsilon=0.7$, ¿cuántas veces más probable puede ser un resultado si la persona está en la base, como mucho?
:::respuesta 2.01 0.01 veces
Correcto. Casi el doble.
:::
:::si 1.7
Es $1+\varepsilon$, una aproximación que sirve con épsilon muy chico.
:::
:::pista
$e^{0.7}$.
:::
:::solución
$e^{0.7}=2.01$.
:::
### Un conteo negativo
Un caserío con 1 caso sale publicado como $-2$. ¿Se puede poner cero en su lugar?
:::opciones
- Sí, la protección no cambia :: Correcto. Ese arreglo solo usa el número ya publicado.
- No, porque revela que había pocos casos :: El negativo ya lo decía. El arreglo no agrega nada.
- Sí, pero hay que sortear de nuevo hasta que salga positivo :: Repetir el sorteo sí cambia la garantía.
:::
:::pista
¿El arreglo mira los datos verdaderos?
:::
:::solución
Todo lo que se haga con el número publicado, sin volver a los datos, conserva la garantía. Eso sí, si se ponen ceros en muchas celdas, la suma queda sesgada hacia arriba.
:::
### Arreglos después de publicar
Demuestra que si un resultado cumple la garantía, cualquier cálculo hecho solo con ese resultado también la cumple.
:::pista
¿De qué resultados viene cada valor del cálculo?
:::
:::solución
Sea $g$ el cálculo. Que $g$ dé un valor $v$ equivale a que el resultado publicado esté en el grupo de valores que $g$ convierte en $v$. La garantía vale para cualquier grupo de resultados. Entonces la probabilidad de ver $v$ con la persona es a lo más $e^{\varepsilon}$ veces la de verlo sin ella.
:::

## Cuándo no vale
- **Una persona puede cambiar mucho el resultado.** En una suma de ingresos, alguien muy rico pesa más que 1. Primero se pone un tope y el azar crece con ese tope.
- **Épsilon es grande.** Con 10 o 20 la garantía existe en el papel y casi no protege.
- **Se cree que evita todo daño.** Si el estudio muestra que en un oficio hay más enfermedad, eso afecta a quien lo tiene, haya participado o no.
- **Hay que revisar cada programa.** Un error en el código rompe la garantía sin que se note.

## En R
```r
laplace <- function(n, eps) sample(c(-1, 1), n, TRUE) * rexp(n, eps)
set.seed(5); round(sd(laplace(1e5, 0.5)), 1)   # cerca de 2.8
log(20) / 0.5                                  # 5.99: el 95 % queda por debajo
eps <- c(0.5, 1, 5); round(exp(eps) / (1 + exp(eps)), 2)   # 0.62, 0.73 y 0.99
```

## Para el informe
"Los conteos publicados llevan un azar agregado con épsilon de 0.5 por tabla y una pérdida total de 2. El error es menor de 6 personas en 95 de cada 100 cifras, así que no se recomienda usar los conteos menores de 50."

## Dónde leerlo
El instituto de normas de Estados Unidos publicó una <a href="https://csrc.nist.gov/pubs/sp/800/226/final" target="_blank" rel="noreferrer">guía para evaluar estas garantías</a>. Un <a href="https://arxiv.org/html/2411.04710v1" target="_blank" rel="noreferrer">capítulo introductorio en arXiv</a> trae las definiciones, las pruebas y los límites. En inglés.

## Explícalo sin mirar
1. Qué garantiza, sin usar fórmulas.
1. Por qué el error pesa más en los lugares chicos.
1. Qué pasa al publicar muchas tablas.
:::modelo Qué garantiza, sin usar fórmulas.
Que el resultado publicado sería casi igual si una persona cualquiera no hubiera participado. Por eso, quien lo mira no puede saber mucho sobre ella, aunque tenga otras bases. No promete que no se aprenda nada: promete que lo aprendido casi no depende de que esa persona esté.
- Compara con y sin la persona.
- Vale aunque se sepan otras cosas.
- Épsilon mide cuánto es casi igual.
falta | Que cada resultado publicado gasta parte de la protección.
:::
