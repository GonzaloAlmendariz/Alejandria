---
en: sampling weight
simbolos: [w, "wᵢ", "1/π"]
alias: [peso, ponderación, factor de expansión, pesos muestrales, ponderador, weights, total estimado]
preguntas: ["¿Tengo que ponderar mi base?", "¿Cuántas personas representa cada encuestado?"]
respuesta: Es a cuántas unidades de la población representa cada persona de tu muestra.
formula: 'w_i=\frac1{\pi_i}'
figura: peso-idea
calculadora: peso
---
## La idea
Sorteas 8 casas de 40. Cada una sale con probabilidad $\pi=8/40=1/5$. Entonces cada casa visitada habla por 5: por ella y por otras 4 que no visitaste. Ese 5 es su **peso**, y es el inverso de su probabilidad de salir.

Con los pesos puedes estimar un total. Multiplica cada dato por su peso y suma:
$$\hat t=\sum_{i\in\mathcal S}w_i\,y_i$$
Si todos pesan igual, el promedio de siempre ya es correcto y el peso solo hace falta para los totales. Cuando no todos tuvieron la misma probabilidad, el promedio también los necesita:
$$\hat{\bar y}=\frac{\sum_{i\in\mathcal S}w_i\,y_i}{\sum_{i\in\mathcal S}w_i}$$
**Por qué acierta en promedio.** Escribe la suma con las indicadoras. Como $E(Z_i)=\pi_i$, cada $\pi_i$ se cancela con su peso:
$$E(\hat t)=\sum_{i=1}^{N}\frac1{\pi_i}\,y_i\,E(Z_i)=\sum_{i=1}^{N}y_i$$
No importa que las probabilidades sean distintas. Solo que ninguna sea cero y que las conozcas.

## Problemas
### Un total
De 2400 hogares sorteas 60, todos con la misma probabilidad. Entre los 60 hay 78 niños. ¿Cuántos niños estimas en total?
:::respuesta 3120
Correcto: 40 × 78.
:::
:::si 1.3
Ese es el promedio por hogar. Falta pasar al total.
:::
:::si 4680
Multiplicaste por 60. El peso es 2400/60.
:::
:::pista
¿A cuántos hogares representa cada uno?
:::
:::solución
Cada hogar pesa $2400/60=40$, y $40\cdot78=3120$.
:::
### Pesos distintos
Entrevistas a dos hogares urbanos, que pesan 50 cada uno y gastan 10 y 14, y a uno rural, que pesa 200 y gasta 6. ¿Cuál es el gasto promedio estimado?
:::respuesta 8
Correcto.
:::
:::si 10
Ese es el promedio sin pesos. Trata al hogar rural como si representara a tan pocos como los urbanos.
:::
:::si 2400
Ese es el total. Divide entre la suma de los pesos.
:::
:::pista
Multiplica cada gasto por su peso, suma y divide entre la suma de los pesos.
:::
:::solución
$$\frac{50\cdot10+50\cdot14+200\cdot6}{50+50+200}=\frac{2400}{300}=8$$
:::

## Cuándo no vale
- **Un peso no arregla una probabilidad cero.** Si un grupo no podía salir, nadie habla por él.
- **Los pesos de una encuesta real llevan más pasos:** ajustes por quienes no respondieron y por totales conocidos. Ve [[no-responde|ajustar por no respuesta]] y [[calibracion|calibrar]].
- **Pesos muy desiguales aumentan el error estándar:** [[desiguales|el costo de pesos desiguales]].

## En R
```r
y <- c(10, 14, 6)
w <- c(50, 50, 200)
sum(w * y)            # 2400
weighted.mean(y, w)   # 8
```

## Dónde leerlo
@lohr(2.4) presenta los pesos en la muestra aleatoria simple.
