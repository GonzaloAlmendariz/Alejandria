---
en: ARIMA, autoregressive model, random walk, differencing, stationarity
simbolos: ["φ"]
alias: [ARIMA, modelo autorregresivo, AR(1), paseo aleatorio, caminata aleatoria, estacionariedad, diferenciar una serie, random walk, SARIMA, raíz unitaria]
preguntas: ["¿Qué significa ARIMA(1, 1, 0)?", "¿La serie vuelve a su nivel o se queda donde está?"]
respuesta: "El valor de hoy se explica con los anteriores. Si queda solo una parte de cada golpe, la serie vuelve a su nivel. Si queda todo, no vuelve."
formula: |
  $$y_t=c+\n{1}{\varphi}\,\n{2}{y_{t-1}}+\n{3}{e_t}$$
  1 abajo | cuánto queda del periodo anterior
  2 arriba | el valor de ayer
  3 abajo | lo nuevo de hoy
  lee | el valor de hoy es una constante, más fi por el valor de ayer, más un error.
figura: arima
confunde:
  - [suavizamiento, "El suavizamiento sigue el nivel, la tendencia y la estación. ARIMA describe cómo se parece cada dato a los anteriores. Con muchas series pronostican casi lo mismo."]
---
## La idea
**Dos clases de serie.** El número de turistas de un mes malo suele recuperarse. El precio del dólar, no: si hoy subió, mañana parte de ahí. La diferencia está en $\varphi$:

| $\varphi$ | Qué hace la serie | Nombre |
|:--|:--|:--|
| 0 | cada dato es independiente del anterior | ruido |
| Entre 0 y 1 | se aparta y vuelve poco a poco | estacionaria |
| 1 | se queda donde la dejó el último golpe | paseo aleatorio |

**Una serie estacionaria** tiene el mismo nivel y la misma variación en cualquier año que se mire. Su nivel es
:::anota
$$\mu=\frac{\n{1}{c}}{\n{2}{1-\varphi}}$$
1 arriba | la constante
2 abajo | lo que se pierde en cada paso
:::

y el pronóstico a $h$ periodos se acerca a él:
:::anota
$$\hat y_{t+h}=\mu+\n{1}{\varphi^h}\,\n{2}{(y_t-\mu)}$$
1 abajo | se achica con cada paso
2 arriba | qué tan lejos está hoy
:::

**Diferenciar.** Un paseo aleatorio no tiene nivel, pero sus cambios sí. Por eso se modela $y_t-y_{t-1}$.

**Cómo leer ARIMA(p, d, q):**
- **p:** cuántos valores anteriores se usan.
- **d:** cuántas veces se diferenció.
- **q:** cuántos errores anteriores se usan.

Con estación se agrega otro paréntesis: ARIMA(1, 1, 1)(0, 1, 1)[12] hace lo mismo con el mes del año pasado. El 12 son los meses.

## Un ejemplo resuelto
Las denuncias mensuales de una comisaría inventada siguen $y_t=12+0.7\,y_{t-1}+e_t$. Su nivel es $12/0.3=40$. Este mes hubo 60.
- **El próximo mes:** $12+0.7\cdot60=54$.
- **El siguiente:** $12+0.7\cdot54=49.8$.
- **En un año:** $40+0.7^{12}\cdot20=40.3$.

**Por qué importa.** Si el mes de 60 se lanza un patrullaje y tres meses después hay 47, alguien dirá que funcionó. El modelo esperaba $40+0.343\cdot20=46.9$ sin hacer nada. Es la [[regresion-media|regresión a la media]] en una serie.

Con $\varphi=1$ y sin constante, el pronóstico sería 60 para siempre, con un margen cada vez mayor.

## Problemas
### Nivel de una serie
Una serie sigue $y_t=10+0.8\,y_{t-1}+e_t$. ¿Cuál es su nivel?
:::respuesta 50
Correcto.
:::
:::si 12.5
Dividiste entre 0.8. Se divide entre lo que se pierde en cada paso, 0.2.
:::
:::pista
En su nivel la serie no cambia: $\mu=10+0.8\mu$.
:::
:::solución
$10/(1-0.8)=50$.
:::
### Pronóstico a dos periodos
El nivel es 100, $\varphi=0.5$ y hoy la serie está en 140. ¿Cuál es el pronóstico para dentro de dos periodos?
:::respuesta 110
Correcto.
:::
:::si 120
Ese es el de un periodo.
:::
:::si 140
Eso sería con $\varphi=1$.
:::
:::pista
La distancia de 40 se parte a la mitad dos veces.
:::
:::solución
$100+0.25\cdot40=110$.
:::
### Lectura de un modelo
Un informe dice que el precio del limón sigue un ARIMA(0, 1, 0) sin constante. ¿Cuál es su pronóstico para diciembre?
:::opciones
- El precio de hoy, con un margen ancho :: Correcto. Es un paseo aleatorio: solo se diferenció una vez, y los cambios no se pueden adelantar.
- El promedio histórico :: Eso haría una serie estacionaria.
- Una recta que sube :: Haría falta una constante.
:::
:::pista
¿Qué parte del modelo dice que hay relación entre un cambio y el siguiente?
:::
:::solución
Los dos ceros dicen que ni los cambios ni los errores anteriores ayudan. Queda el último dato.
:::

## Cuándo no vale
- **Si hubo un quiebre,** como una pandemia o un cambio de ley, el modelo mezcla dos series distintas.
- **Con menos de 40 o 50 datos,** $\varphi$ se estima mal y sale más chico que el real.
- **Dos paseos aleatorios parecen relacionados** aunque no lo estén. Se comparan los cambios: [[autocorrelacion|datos en el tiempo]].
- **Los márgenes se quedan cortos.** No cuentan la duda sobre el modelo elegido: [[abanico|incertidumbre de un pronóstico]].
- **Diferenciar de más** agrega ruido. Una vez suele bastar, y otra por la estación.

## En R
```r
mu <- 12 / (1 - .7); round(mu + .7^c(1, 2, 3, 12) * (60 - mu), 1)        # 54.0 49.8 46.9 40.3
set.seed(1); y <- 40 + arima.sim(list(ar = .7), 400, sd = 5)
round(coef(arima(y, order = c(1, 0, 0))), 2)                             # ar1 0.67, nivel 40.70
```
`auto.arima(y)`, del paquete `forecast`, prueba varios y elige con el [[criterios|criterio de Akaike]]. Después se mira que los errores no guarden relación: `checkresiduals()`.

## Para el informe
"Las denuncias se apartan de su nivel de 40 y vuelven en pocos meses. Después de un mes de 60, se esperaban 47 al tercer mes sin ningún cambio. La cifra observada, 46, está dentro de lo esperado."

## Dónde leerlo
<a href="https://otexts.com/fpp2/arima.html" target="_blank" rel="noreferrer">Forecasting: Principles and Practice, capítulo 8</a>, de Hyndman y Athanasopoulos, en inglés: estacionariedad, cómo se elige un modelo y qué forma tiene el pronóstico según $d$ y la constante.
