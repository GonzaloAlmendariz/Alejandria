---
en: forecast accuracy, MAE, RMSE, MAPE, MASE, rolling origin
simbolos: ["MAE", "MASE"]
alias: [error de pronóstico, MAPE, MAE, RMSE, MASE, precisión de un pronóstico, origen móvil, backtesting, forecast accuracy, error absoluto medio]
preguntas: ["¿Cómo sé si un pronóstico es bueno?", "¿Qué error promedio es aceptable?"]
respuesta: "Se esconde el final de la serie, se pronostica y se compara. El modelo sirve si falla menos que repetir el último dato."
formula: |
  $$\text{MASE}=\frac{\n{1}{\text{MAE del modelo}}}{\n{2}{\text{MAE de repetir}}}$$
  1 arriba | su error medio, en los meses escondidos
  2 abajo | el de repetir el dato anterior
  lee | el MASE es el error medio del modelo entre el error medio de repetir el dato anterior.
calculadora: error-pronostico
confunde:
  - [validacion-cruzada, "Es la misma idea, con una regla más: nunca se usa el futuro para pronosticar el pasado. Por eso no se reparten los meses al azar."]
---
## La idea
Que un modelo pase cerca de los datos que usó no dice nada: para eso se ajustó. Hay que probarlo en datos que no vio.

**El origen móvil.** Se corta la serie en un mes y se pronostica lo que sigue. Después se corta un mes más tarde y se repite. El promedio de esos errores es una buena idea de cómo le irá.

**Cuatro medidas,** con el error $e$ igual al dato menos el pronóstico:

| Medida | Cómo se calcula | Cuidado |
|:--|:--|:--|
| MAE | promedio de los errores sin signo | tiene las unidades de la serie |
| RMSE | raíz del promedio de los errores al cuadrado | un error grande pesa mucho |
| MAPE | promedio de los errores como porcentaje del dato | falla con datos cercanos a cero |
| MASE | MAE entre el MAE de repetir el dato anterior | sin unidades; menos de 1 es bueno |

**El MAE con signo** es otra cosa: dice si el modelo se queda corto o se pasa siempre. Los errores de los dos lados se cancelan, así que no mide el tamaño.

## Un ejemplo resuelto
Cuatro meses inventados que el modelo no vio:

| | Mes 1 | Mes 2 | Mes 3 | Mes 4 |
|:--|--:|--:|--:|--:|
| Real | 100 | 110 | 90 | 120 |
| Pronóstico | 104 | 105 | 98 | 110 |
| Error | −4 | 5 | −8 | 10 |

- **MAE:** $(4+5+8+10)/4=6.75$ unidades.
- **RMSE:** $\sqrt{(16+25+64+100)/4}=7.16$.
- **MAPE:** los errores son 4, 4.5, 8.9 y 8.3 % del dato. En promedio, 6.4 %.

En los meses anteriores, repetir el último dato fallaba en 9 unidades en promedio. El MASE es $6.75/9=0.75$: el modelo falla 25 % menos que la alternativa gratis.

## Problemas
### Comparación con el método gratis
El modelo falla en 12 unidades en promedio. Repetir el dato anterior falla en 8. ¿Cuál es el MASE?
:::respuesta 1.5
Correcto.
:::
:::si 0.67
Dividiste al revés. El modelo va arriba.
:::
:::pista
$12/8$.
:::
:::solución
$12/8=1.5$. El modelo es peor que no hacer nada.
:::
### Error medio sin signo
Los errores de cuatro meses fueron 3, −5, −1 y 7. ¿Cuál es el MAE?
:::respuesta 4
Correcto.
:::
:::si 1
Sumaste con signo. Ese promedio dice si el modelo se queda corto, no cuánto falla.
:::
:::pista
Primero se quita el signo de cada uno.
:::
:::solución
$(3+5+1+7)/4=4$.
:::
### Porcentaje con datos chicos
Un hospital pronostica casos de una enfermedad rara. Hay meses con 0, 1 o 2 casos. ¿Por qué no usar el MAPE?
:::opciones
- Se divide entre cero o entre un número muy chico :: Correcto. Pronosticar 2 cuando hubo 1 cuenta como 100 % de error, y con 0 no se puede calcular.
- Porque los porcentajes no se promedian :: Se pueden promediar. El problema es la división.
- Porque hay pocos meses :: Pasaría igual con muchos.
:::
:::pista
¿Entre qué se divide cada error?
:::
:::solución
Se usa el MASE o el MAE. El MAPE además castiga más pasarse que quedarse corto, y premia a los modelos que pronostican de menos.
:::

## Cuándo no vale
- **Con un solo corte,** el resultado depende de ese mes. Se usan varios.
- **El plazo debe ser el que importa.** Si el cliente decide a seis meses, se mide el error a seis meses, no a uno.
- **Si se prueban veinte modelos en los mismos meses,** el mejor gana en parte por suerte. Se guarda un último tramo sin mirar.
- **MAE y RMSE no premian lo mismo.** El primero lleva al valor del medio y el segundo, al promedio. Si faltar cuesta más que sobrar, ninguno de los dos mide lo que interesa.

## En R
```r
y <- c(100, 110, 90, 120); f <- c(104, 105, 98, 110); e <- y - f
round(c(MAE = mean(abs(e)), RMSE = sqrt(mean(e^2)), MAPE = 100 * mean(abs(e / y)), MASE = mean(abs(e)) / 9), 2)
# 6.75 7.16 6.44 0.75
```
Para el origen móvil, `forecast::tsCV(serie, forecastfunction, h = 6)`.

## Para el informe
"El modelo se probó en los últimos 12 meses, pronosticando cada vez tres meses adelante sin usar datos posteriores. Falla en 6.75 unidades en promedio, 25 % menos que repetir el último dato."

## Dónde leerlo
<a href="https://otexts.com/fpp2/toolbox.html" target="_blank" rel="noreferrer">Forecasting: Principles and Practice, capítulo 3</a>, de Hyndman y Athanasopoulos, en inglés: cada medida, sus defectos y cómo se prueba un modelo con datos en el tiempo.
