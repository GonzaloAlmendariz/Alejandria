---
en: exponential growth and the number e
simbolos: ["e", "V₀"]
alias: [crecimiento exponencial, número e, tiempo de duplicación, regla del 70, interés compuesto, exponential growth, doubling time, rule of 70]
preguntas: ["Si algo crece 5 % al año, ¿en cuánto tiempo se duplica?", "¿Qué es el número e y de dónde sale?"]
respuesta: "Crecer un porcentaje fijo es multiplicar siempre por lo mismo. Se duplica en unos 70 entre el porcentaje, sin importar de dónde parta."
formula: |
  $$\frac{\n{1}{70}}{\n{2}{5}}=\n{3}{14}$$
  1 arriba | sale del logaritmo de 2
  2 abajo | crece 5 % al año
  3 abajo | años para duplicarse
  lee | setenta entre cinco es catorce años.
figura: crece-porcentaje
calculadora: crece-porcentaje
apuesta:
  p: "Una ciudad crece 3 % al año. ¿En cuánto tiempo se duplica?"
  o: ["Unos 23 años", "Unos 33 años", "Unos 50 años"]
  x: "Cien entre tres da 33. Olvida que los nuevos habitantes también crecen."
confunde:
  - [crecimiento, "Esa ficha calcula la tasa a partir de dos censos. Aquí se ve qué pasa cuando una tasa se repite."]
  - [porcentajes-cadena, "Es la misma multiplicación, con porcentajes distintos en cada paso."]
---
## Notación
Una ciudad de 100 000 personas crece 5 % cada año. Son datos inventados.
- $V_0$ | **El valor del comienzo.** | $100\,000$
- $r$ | **La tasa,** escrita como decimal. | $0.05$
- $t$ | **Cuántos años pasan.** |
- $D$ | **El tiempo de duplicación.** |
- $m$ | **En cuántas partes se divide el año.** |
- $e$ | **Un número fijo,** como $\pi$: $2.71828$. |

### Símbolos de fichas anteriores
- $\ln x$ | **El logaritmo natural de $x$:** a cuánto hay que elevar $e$ para obtenerlo. |

## Definición y supuestos
1. La tasa es la misma en todos los periodos.
1. Lo que se agrega también crece desde el periodo siguiente.

## Teorema
### a. Después de $t$ periodos
:::anota
$$V_t=\n{1}{V_0}\,\n{2}{(1+r)}^{\n{3}{t}}$$
1 abajo | el comienzo
2 arriba | el mismo factor
3 arriba | una vez por año
:::
### b. Tiempo de duplicación
:::anota
$$D=\frac{\n{1}{\ln2}}{\ln(1+r)}\approx\n{2}{\frac{0.70}{r}}$$
1 arriba | 0.693
2 abajo | si $r$ es chica
:::
No depende de $V_0$.
### c. El número $e$
Si la tasa se reparte en $m$ partes y $m$ crece sin límite,
$$\Bigl(1+\frac rm\Bigr)^m\longrightarrow e^{\,r}$$

## Demostración
**El plan.** (a) es repetir la misma multiplicación. (b) es despejar el exponente con un logaritmo. Para (c) se encierra al logaritmo entre dos números que terminan juntos.

### 1. Repetir el factor
Tras un año, $V_1=V_0(1+r)$. Tras otro, $V_2=V_1(1+r)=V_0(1+r)^2$. Cada año agrega un factor. **Queda probado (a).**
:::usa porcentajes-cadena
Subir $r$ es multiplicar por $1+r$, y los cambios seguidos se multiplican.
:::
:::cuenta La ciudad en 14 años
$100\,000\cdot1.05^{14}=198\,000$: casi el doble.
:::
### 2. Despejar el tiempo
Se busca $D$ tal que $V_0(1+r)^D=2V_0$. El $V_0$ se cancela:
$$(1+r)^D=2\;\Rightarrow\;D\ln(1+r)=\ln2$$
:::usa logaritmos
El logaritmo baja el exponente y lo deja multiplicando.
:::
Se divide y queda la fórmula. Con $r$ chica, $\ln(1+r)$ es casi $r$, y el resultado es $0.693/r$. Como $\ln(1+r)$ es algo menor que $r$, se redondea hacia arriba, a $0.70$. **Queda probado (b).**
:::cuenta Al 5 %
$0.693/0.0488=14.2$ años. La regla da $70/5=14$.
:::
### 3. Partir la tasa
$\ln(1+x)$ es el área debajo de $1/u$ entre $1$ y $1+x$. Ese tramo mide $x$ de ancho, y su altura baja de 1 a $\frac1{1+x}$:
:::anota
$$\n{1}{\frac x{1+x}}\le\ln(1+x)\le\n{2}{x}$$
1 abajo | rectángulo bajo
2 abajo | rectángulo alto
:::
:::usa pedacitos
Un área queda entre el rectángulo que cabe adentro y el que la cubre.
:::
Con $x=r/m$ y multiplicando por $m$:
$$\frac r{1+r/m}\le m\ln\Bigl(1+\frac rm\Bigr)\le r$$
Cuando $m$ crece, $r/m$ se va a cero y los dos extremos llegan a $r$. Lo de en medio no tiene otra salida: $\ln\bigl(1+\frac rm\bigr)^m\to r$, o sea que la potencia se acerca a $e^r$. **Queda probado (c).**
:::cuenta Con una tasa de 100 %
$m=1$: 2. $m=2$: 2.25. $m=12$: 2.613. $m=365$: 2.715. Se acerca a $e=2.718$ y no pasa.
:::

## Un ejemplo resuelto
Cuánto tarda en duplicarse:

| Crece al año | Exacto | Regla del 70 | Sin contar el crecimiento sobre lo nuevo |
|--:|--:|--:|--:|
| 1 % | 69.7 | 70 | 100 |
| 3 % | 23.4 | 23.3 | 33.3 |
| 5 % | 14.2 | 14 | 20 |
| 10 % | 7.3 | 7 | 10 |

:::anota
$$100\,000\cdot\n{1}{1.05}^{\n{2}{28}}=\n{3}{392\,000}$$
1 abajo | 5 % por año
2 arriba | dos duplicaciones
3 abajo | cuatro veces el comienzo
:::

**La intuición falla hacia abajo.** La mayoría de la gente calcula como si cada año se agregara lo mismo. En un estudio con adultos de Estados Unidos, cerca de un tercio ignoró por completo el crecimiento sobre lo nuevo.

## Problemas
### Ahorro en tres años
Un ahorro de 200 soles crece 10 % al año. ¿Cuánto hay después de tres años?
:::respuesta 266.2 0.1 soles
Correcto.
:::
:::si 260
Agregaste 20 soles cada año. El 10 % se calcula también sobre lo ganado.
:::
:::pista
$200\cdot1.1^3$.
:::
:::solución
$200\cdot1.331=266.2$.
:::
### Precios que se duplican
Los precios suben 7 % al año. ¿En cuántos años se duplican?
:::respuesta 10.2 0.4 años
Correcto. La regla del 70 da 10.
:::
:::si 14.3
Dividiste 100 entre 7. Falta la subida sobre lo ya subido.
:::
:::pista
$70/7$.
:::
:::solución
$\ln2/\ln1.07=10.2$.
:::
### Tasa mensual y anual
Un préstamo cobra 1 % al mes. ¿Cuánto cobra al año, si no se paga nada?
:::respuesta 12.68 0.05 %
Correcto.
:::
:::si 12
Sumaste los doce meses. El interés del primero también cobra interés.
:::
:::pista
$1.01^{12}$.
:::
:::solución
$1.01^{12}=1.1268$. Con 5 % al mes la diferencia ya es grande: 79.6 %, y no 60 %.
:::
### Mitad en lugar del doble
Algo baja un porcentaje fijo $r$ cada periodo. Demuestra que el tiempo en que se reduce a la mitad es $\dfrac{\ln2}{-\ln(1-r)}$ y que no depende del valor inicial.
:::pista
El factor es $1-r$, y se busca que valga $1/2$.
:::
:::solución
$(1-r)^D=1/2$. Con logaritmos, $D\ln(1-r)=-\ln2$. Se divide. Como $1-r$ es menor que 1, su logaritmo es negativo y $D$ sale positivo. $V_0$ se canceló al comienzo. Con $r=0.10$ son 6.6 periodos.
:::

## Cuándo no vale
- **Nada crece así para siempre.** Una epidemia se queda sin personas y un negocio, sin clientes. La curva se dobla.
- **La regla del 70** falla con tasas grandes: al 50 % da 1.4 y lo exacto es 1.7.
- **Si la tasa cambia cada año,** se multiplican los factores uno por uno.

## En R
```r
r <- c(0.01, 0.03, 0.05, 0.10)
round(log(2) / log(1 + r), 1)            # 69.7 23.4 14.2 7.3
m <- c(1, 2, 12, 365); round((1 + 1 / m)^m, 3)    # 2.000 2.250 2.613 2.715
100000 * 1.05^c(14, 28)                  # 197993.2 392012.9
round(100 * (1.01^12 - 1), 2)            # 12.68
```

## Para el informe
"A la tasa actual de 5 % anual, la población del distrito se duplicaría en 14 años. Es una proyección: supone que la tasa no cambia."

## Dónde leerlo
- Un <a href="https://mbernste.github.io/posts/eulers_number" target="_blank" rel="noreferrer">texto de Matthew Bernstein</a> explica el número $e$ por dos caminos, el interés y la curva que es su propia pendiente. En inglés.
- El estudio sobre la intuición es de <a href="https://personal.lse.ac.uk/levymr/papers/LevyTasoff.pdf" target="_blank" rel="noreferrer">Levy y Tasoff</a>.

## Explícalo sin mirar
1. Por qué el tiempo de duplicación no depende del comienzo.
1. Por qué cien entre la tasa se pasa.
1. De dónde sale el número $e$.
:::modelo Por qué el tiempo de duplicación no depende del comienzo.
Crecer un porcentaje fijo es multiplicar por el mismo factor cada año. Para duplicar, el producto de los factores debe valer 2. El valor inicial está a los dos lados de la igualdad y se cancela. Un pueblo y una ciudad con la misma tasa tardan lo mismo.
- Cada año se multiplica por el mismo factor.
- Se busca que el producto sea 2.
- El valor inicial se cancela.
falta | Decir que una ciudad grande se duplica antes porque agrega más gente.
:::
