---
en: zeros in compositional data
simbolos: []
alias: [ceros en datos composicionales, reemplazo multiplicativo, multiplicative replacement, cero verdadero, cero por redondeo, essential zeros, rounded zeros]
preguntas: ["¿Qué hago con las partes en cero si necesito el logaritmo?", "¿Puedo sumar 1 a todo?"]
respuesta: "Primero se averigua qué significa el cero. Si es algo muy chico que no se registró, se pone un valor pequeño y se bajan las demás en proporción."
confunde:
  - [perdidos, "Un dato perdido no se conoce. Un cero se anotó, y puede ser verdadero."]
  - [regresion-proporcion, "Ese método acepta ceros sin tocarlos. Aquí el problema es que hace falta un logaritmo."]
---
## La idea
Hay dos clases de cero:

- **Verdadero.** El hogar no tiene hijos y no gasta en colegio. Ponerle un número sería inventar un gasto.
- **Por redondeo o por registro corto.** Compró fósforos, pero no en la semana de la encuesta, o salió 0.04 % y se anotó 0.

**Para el segundo** se reemplaza el cero por un valor chico $\delta$, menor que lo mínimo que se registra. A las demás partes se les quita en proporción:
:::anota
$$p_j^{\text{nueva}}=\n{1}{p_j}\cdot\left(1-\frac{\n{2}{\delta}}{100}\right)$$
1 abajo | cada parte que no era cero
2 arriba | lo que se le dio al cero
:::
Así la suma sigue en 100 y **las razones entre las demás no cambian.** Sumar 1 a todas las partes sí las cambia.

**Para el primero** no se reemplaza. Se separan los grupos, se juntan dos rubros o se usa un método que acepte ceros, como [[reparto-resultado]].

## Un ejemplo resuelto
Un hogar con partes 60, 40 y 0. Se elige $\delta=1$:

| | Comida | Vivienda | Limpieza | Comida entre vivienda |
|:--|--:|--:|--:|--:|
| Registrado | 60 | 40 | 0 | 1.5 |
| Bajar en proporción | 59.4 | 39.6 | 1 | 1.5 |
| Sumar 1 a todas y ajustar | 59.2 | 39.8 | 1 | 1.49 |

**El valor elegido pesa mucho en el logaritmo:**
:::anota
$$\ln\frac{39.6}{\n{1}{1}}=3.7\qquad\ln\frac{39.96}{\n{2}{0.1}}=6.0$$
1 abajo | con $\delta=1$
2 abajo | con $\delta=0.1$
:::
Un número que nadie midió movió el resultado en 2.3. **Se repite el análisis con dos o tres valores** y se dice si la conclusión aguanta. Si hay muchos ceros, no conviene este camino.

## Problemas
### Parte ajustada
Las partes son 80, 20 y 0. Se reemplaza el cero por 2. ¿Cuánto queda la primera?
:::respuesta 78.4 0.001
Correcto.
:::
:::si 78
Le quitaste los 2 puntos solo a la primera. Se reparten en proporción.
:::
:::pista
$80\cdot0.98$.
:::
:::solución
$80\cdot(1-0.02)=78.4$. La segunda queda en 19.6.
:::
### Efecto de un valor más chico
Se cambia $\delta$ de 0.5 a 0.05. ¿Cuánto cambia el logaritmo de la razón que lo tiene abajo, sin contar el ajuste de las otras partes?
:::respuesta 2.303 0.003
Correcto. Depende de cuántas veces cambió, no de cuánto.
:::
:::si 0.45
Es la resta de los dos valores. El logaritmo mira cuántas veces es uno del otro.
:::
:::pista
$\ln(0.5/0.05)$.
:::
:::solución
$\ln10=2.303$.
:::
### Gasto en tabaco
En una encuesta, 85 % de los hogares tiene 0 % de gasto en tabaco. ¿Qué se hace?
:::opciones
- Analizar aparte quién compra y cuánto gasta quien compra :: Correcto. Casi todos esos ceros son verdaderos.
- Reemplazar todos por 0.1 :: Se le inventaría un gasto a la mayoría.
- Quitar a los hogares con cero :: El resultado describiría solo a quienes fuman.
:::
:::pista
¿Cuántos de esos hogares fuman?
:::
:::solución
Si no interesa el tabaco, se junta con otro rubro y el problema desaparece.
:::

## Cuándo no vale
- **No se necesita logaritmo.** Promedios, porcentajes y regresiones en puntos aceptan ceros sin arreglo.
- **Los ceros son muchos.** Todo depende del valor elegido.
- **Los conteos son chicos.** Cero de 5 y cero de 500 no son el mismo cero. Un modelo de conteos lo tiene en cuenta: [[multinomial]].

## En R
```r
ajusta <- function(p, d) ifelse(p == 0, d, p * (1 - sum(p == 0) * d / 100))
ajusta(c(60, 40, 0), 1)                        # 59.4, 39.6 y 1
round(100 * c(61, 41, 1) / 103, 1)             # 59.2, 39.8 y 1
round(log(c(39.6 / 1, 39.96 / 0.1)), 1)        # 3.7 y 6
```

## Para el informe
"El 4 % de los hogares no registró gasto en limpieza. Se reemplazó por 0.5 %, la mitad del mínimo registrado. Con 0.25 % y 0.75 % la conclusión es la misma."

## Dónde leerlo
El <a href="https://leg.ufpr.br/lib/exe/fetch.php/pessoais:abtmartins:dealingwithzerosandmissingvalues.pdf" target="_blank" rel="noreferrer">artículo de Martín-Fernández y otros</a> compara tres formas de reemplazar ceros y muestra cuál respeta las razones. En inglés.
