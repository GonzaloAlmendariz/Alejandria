---
en: synthetic control method
simbolos: [w]
alias: [control sintético, una política en una sola región, synthetic control, abadie, donantes, donor pool, placebo en el espacio, un solo caso tratado, estudio de caso comparado, perú sintético, velasco]
preguntas: ["¿Cómo evalúo una política que se aplicó en un solo lugar?", "¿Qué es un control sintético?"]
respuesta: "Si ningún lugar se parece al tuyo, arma uno con pedazos de otros: el promedio ponderado que mejor copió su historia antes del cambio."
formula: '\hat\tau_t=Y_{1t}-\sum_jw_jY_{jt}'
figura: sintetico
apuesta:
  p: "Una política se aplicó en una sola región. Hay 14 regiones para comparar. ¿Cuál es el valor p más chico que puedes obtener repitiendo el cálculo con cada una?"
  o: ["0.067", "0.05", "Tan chico como quieras, si el efecto es enorme"]
  x: "Son 15 regiones contando la tuya. Lo mejor que puede pasar es que la tuya sea la más extrema: 1 de 15."
confunde:
  - [did, "Allá el grupo de comparación se elige y pesa parejo. Aquí los pesos se buscan para copiar el pasado."]
  - [emparejar, "Emparejar busca personas parecidas en variables. Aquí se busca copiar una trayectoria."]
---
## Notación
- $Y_{1t}$ | **La región con la política,** en el año $t$. | $20,22,25$
- $Y_{jt}$ | **Los donantes,** las que no la tuvieron. | A: $10,14,20$. B: $30,30,30$
- $w_j$ | **El peso del donante $j$.** Ninguno es negativo y suman 1. | $\tfrac12$ y $\tfrac12$
- $\hat Y^0_{1t}=\sum_jw_jY_{jt}$ | **La región sintética.** |
- $\hat\tau_t$ | **La brecha:** el efecto estimado en $t$. |
- $\delta_t,\;\lambda_t,\;\mu_j$ | **Lo que afecta a todas, un factor que cambia en el tiempo y cuánto le pega a cada una.** |

## Definición y supuestos
Los pesos se eligen para que la sintética copie a la real **antes** de la política. Después se comparan.

Para entender cuándo funciona, se supone que sin política
$$Y_{jt}(0)=\delta_t+\lambda_t\mu_j+\varepsilon_{jt}$$
donde los $\varepsilon$ son ruido independiente, con promedio cero y varianza $\sigma^2$. Si $\lambda_t$ no cambiara, serían tendencias paralelas. Aquí se permite que un mismo golpe, como el precio del cobre, afecte más a unas que a otras.

Se supone además que la política no tocó a los donantes.

## Teorema
### a. Qué debe calzar
Si los pesos suman 1,
$$\begin{aligned}\hat\tau_t&=\tau_t+\lambda_t\Bigl(\mu_1-\sum_jw_j\mu_j\Bigr)\\&\quad+\varepsilon_{1t}-\sum_jw_j\varepsilon_{jt}\end{aligned}$$
### b. Copiar el pasado sirve
Si no hubiera ruido, calzar **un** año con $\lambda_t\ne0$ bastaría para que el paréntesis sea cero, y la brecha sería exactamente el efecto.
### c. El ruido que queda
Con pesos fijos y el paréntesis en cero,
$$V(\hat\tau_t)=\sigma^2\Bigl(1+\sum_jw_j^2\Bigr)$$

## Demostración
### 1. Restar
$$\begin{aligned}Y_{1t}-\sum_jw_jY_{jt}&=\tau_t+\delta_t\Bigl(1-\sum_jw_j\Bigr)\\&\quad+\lambda_t\Bigl(\mu_1-\sum_jw_j\mu_j\Bigr)\\&\quad+\varepsilon_{1t}-\sum_jw_j\varepsilon_{jt}\end{aligned}$$
Los pesos suman 1 y $\delta_t$ se va. **Queda probado (a).**
:::usa did
Con un solo donante y $\lambda_t$ fija es la doble resta.
:::
### 2. Un año sin ruido
Antes de la política $\tau_t=0$. Si la brecha es cero y no hay ruido, $\lambda_t(\mu_1-\sum w_j\mu_j)=0$. Con $\lambda_t\ne0$, el paréntesis es cero, y lo es para siempre porque no depende de $t$. **Queda probado (b).**
:::nota Con ruido hacen falta muchos años
En pocos años se puede calzar el ruido por casualidad. Por eso el método pide un pasado largo y bien copiado.
:::
### 3. La varianza
Los $\varepsilon$ son independientes: el de la región aporta $\sigma^2$ y cada donante, $w_j^2\sigma^2$. **Queda probado (c).** Repartir entre varios donantes baja el ruido, pero nunca de $\sigma^2$: hay una sola región con política.
:::usa varianzas
Constantes al cuadrado y suma de varianzas.
:::

## Un ejemplo resuelto
Una región cambia su política de impuestos después del año 3.

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| La región | 20 | 22 | 25 | 24 | 23 |
| Donante A | 10 | 14 | 20 | 22 | 26 |
| Donante B | 30 | 30 | 30 | 32 | 32 |
| Donante C | 12 | 13 | 13 | 14 | 14 |

**Pesos.** Con mitad de A y mitad de B: 20, 22 y 25. Copia el pasado sin error. C no entra.

**Después,** la sintética vale 27 y 29. Las brechas son −3 y −6.

**¿Y si comparabas con el promedio de los tres?** Daba 17.3, 19 y 21 antes: ni el nivel ni la subida.

**¿Es azar?** Repite todo como si la política hubiera sido en A, luego en B, luego en C. Si las otras brechas son mucho más chicas, la tuya llama la atención. Con 3 donantes, el valor p más chico posible es $\tfrac14$.

:::nota El Perú sintético
Martinelli y Vega (2019) armaron un Perú con otros países de la región para estudiar el gobierno de Velasco. La brecha del PIB por habitante es de 10 % en 1975 y 30 % en 1980. Estiman en 0.13 la probabilidad de ver algo así por azar.
:::

## Problemas
### Una brecha
Los pesos son 0.6 y 0.4. En el año 5 los donantes valen 50 y 40, y la región, 52. ¿Cuál es la brecha?
:::respuesta 6
Correcto.
:::
:::si 7
Usaste el promedio simple de los donantes.
:::
:::pista
La sintética vale $30+16$.
:::
:::solución
$52-46=6$.
:::
### Encontrar el peso
Antes de la política la región valía 34. Los donantes valían 30 y 40. ¿Qué peso le toca al primero para calzar?
:::respuesta 0.6
Correcto.
:::
:::si 0.4
Ese es el del segundo.
:::
:::pista
$30w+40(1-w)=34$.
:::
:::solución
$40-10w=34$, $w=0.6$.
:::
### El ruido
$\sigma=2$ y hay cuatro donantes con peso 0.25 cada uno. ¿Cuál es el error típico de la brecha de un año?
:::respuesta 2.236 0.01
Correcto. Con un solo donante sería 2.83.
:::
:::si 1
Contaste solo a los donantes.
:::
:::pista
$4\,(1+4\cdot0.0625)$.
:::
:::solución
$\sqrt{4\cdot1.25}=\sqrt5=2.24$.
:::
### La región más rica
Tu región siempre fue más rica que cualquier donante. ¿Puede el control sintético copiarla?
:::opciones
- No, un promedio con pesos positivos queda entre los donantes :: Correcto. Se puede intentar con los cambios, en vez de los niveles, y decirlo.
- Sí, con pesos grandes :: Los pesos suman 1.
- Sí, con más años previos :: Más años no agregan donantes más ricos.
:::
:::pista
¿Entre qué valores cae un promedio?
:::
:::solución
La primera.
:::
### Adelantar la fecha
¿Cómo usarías solo los años previos para revisar si el método sirve en tu caso?
:::pista
Finge que la política ocurrió antes.
:::
:::solución
Supón que la política fue en la mitad del período previo. Busca los pesos con la primera mitad y mira la brecha en la segunda. Como no hubo política, debe quedar cerca de cero. Si no, tampoco le creas a la brecha verdadera. Otra revisión: quita los donantes de uno en uno y mira si el resultado depende de alguno.
:::

## Cuándo no vale
- **Si el pasado no se copia bien,** no hay nada que comparar después. No sigas.
- **Si a un donante le pasó algo grande** en los mismos años, la brecha también lo recoge.
- **Hay un solo caso.** Si en tu región pasó otra cosa el mismo año, el método no puede separarla.

## En R
```r
y1 <- c(20, 22, 25, 24, 23)
Y0 <- cbind(A = c(10, 14, 20, 22, 26), B = c(30, 30, 30, 32, 32))
y1 - Y0 %*% c(0.5, 0.5)            # 0 0 0 -3 -6

library(tidysynth)                 # busca los pesos y hace los placebos
```

## Para el informe
"La región sintética combina a partes iguales dos regiones y reproduce sin error los tres años previos. Dos años después de la política, la región está 6 puntos por debajo de su versión sintética."

## Dónde leerlo
- <a href="https://revistas.pucp.edu.pe/index.php/economia/article/download/21589/21221" target="_blank" rel="noreferrer">Martinelli y Vega (2019)</a>, el Perú sintético y el gobierno de Velasco, en Economía PUCP.
- Cunningham tiene un capítulo en <a href="https://mixtape.scunning.com/" target="_blank" rel="noreferrer">Causal Inference: The Mixtape</a>, gratis y en inglés.

## Explícalo sin mirar
1. De dónde salen los pesos y qué deben copiar.
1. Por qué hacen falta muchos años previos.
1. Cómo se calcula un valor p con un solo caso.
1. Una reforma peruana que se podría estudiar así, y qué países pondrías.
