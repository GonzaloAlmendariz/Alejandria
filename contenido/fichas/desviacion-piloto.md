---
en: pilot sample size, uncertainty of the standard deviation
simbolos: []
alias: [tamaño de un piloto, pilot sample size, incertidumbre de la desviación, desviación estándar del piloto, cuántos en el piloto]
preguntas: ["Calculé la muestra con la desviación de un piloto de 20. ¿Es confiable?", "¿De qué tamaño hago el piloto?"]
respuesta: "La desviación de un piloto chico puede fallar por mucho, y la muestra depende de su cuadrado. Se planea con un valor algo mayor que el que salió."
formula: |
  $$\n{1}{12}\cdot\n{2}{1.18}=\n{3}{14.1}$$
  1 arriba | la desviación en el piloto de 20
  2 abajo | margen de prudencia para 20 casos
  3 arriba | la desviación con que se planea
  lee | doce por uno punto dieciocho es catorce punto uno.
figura: desviacion-piloto
confunde:
  - [prueba-piloto, "Esa ficha dice para qué sirve un piloto en el campo. Esta, qué tan en serio tomar los números que deja."]
  - [error-estandar, "El error estándar es la duda sobre el promedio. Aquí la duda es sobre la desviación."]
---
## La idea
Para calcular una muestra hace falta la desviación, y muchas veces sale de un piloto. **Esa desviación también es una estimación,** con su propio margen:

| Casos en el piloto | La real puede ser, veces la que salió | Factor prudente |
|--:|:--|--:|
| 10 | 0.69 a 1.83 | 1.29 |
| 20 | 0.76 a 1.46 | 1.18 |
| 30 | 0.80 a 1.34 | 1.14 |
| 50 | 0.84 a 1.25 | 1.10 |
| 100 | 0.88 a 1.16 | 1.07 |

La muestra crece con el **cuadrado** de la desviación. Si la real es 1.25 veces la del piloto, hace falta 1.56 veces la gente.

El **factor prudente** cubre 80 de cada 100 veces: la desviación real queda por debajo.
:::anota
$$\n{1}{s}\cdot\sqrt{\frac{m-1}{\n{2}{\chi^2_{0.20}}}}$$
1 arriba | la del piloto, con $m$ casos
2 abajo | valor que deja 20 % por debajo
:::

## Un ejemplo resuelto
Un piloto de 20 entrevistas dio una duración con desviación de 12 minutos. Se quiere un margen de 2 minutos para el promedio:

| Con qué desviación | Valor | Muestra |
|:--|--:|--:|
| La del piloto | 12 | 139 |
| Con el factor prudente | 14.1 | 191 |
| La peor creíble | 17.5 | 295 |

:::anota
$$\Bigl(\frac{1.96\cdot\n{1}{14.1}}2\Bigr)^2=\n{2}{191}$$
1 arriba | 18 % más que en el piloto
2 abajo | 37 % más de entrevistas
:::

**Un piloto de 30 a 50 es un buen punto medio.** Menos deja demasiada duda. Más gente en el piloto cuesta casi lo mismo que ponerla en el estudio.

## Problemas
### Factor prudente
Un piloto de 30 casos dio una desviación de 40 soles. ¿Con qué desviación conviene planear?
:::respuesta 45.6 0.2 soles
Correcto.
:::
:::si 40
Esa cifra se queda corta la mitad de las veces.
:::
:::si 53.6
Usaste 1.34, el extremo del intervalo. Es más prudente de lo habitual, y sale caro.
:::
:::pista
Factor de 1.14.
:::
:::solución
$40\cdot1.14=45.6$ soles.
:::
### Muestra que faltó
Se planearon 100 entrevistas con una desviación de 20. En el campo resultó 25. ¿Cuántas hacían falta para el margen prometido?
:::respuesta 156 1
Correcto.
:::
:::si 125
La muestra crece con el cuadrado de la desviación.
:::
:::pista
$100\cdot(25/20)^2$.
:::
:::solución
$100\cdot1.5625=156$.
:::
### Efecto del piloto
En un piloto de 20 por grupo, el programa subió la nota en 0.6 desviaciones. Se planea el estudio para detectar 0.6. ¿Está bien?
:::opciones
- No: con 20 por grupo ese efecto tiene un margen de 0.6, y se elige por importancia :: Correcto. El efecto real pudo ser cero o el doble.
- Sí, porque es el dato más cercano al estudio :: Cercano y muy incierto. Si el real es 0.2, el estudio saldrá chico.
- Sí, si fue significativo :: Los pilotos que salen significativos suelen exagerar.
:::
:::pista
El error de una diferencia es $\sqrt{2/20}=0.32$ desviaciones.
:::
:::solución
$1.96\cdot0.32=0.62$. Del piloto se toman la desviación, la tasa de respuesta y la duración. El efecto se fija por lo que cambiaría una decisión.
:::

## Cuándo no vale
- **Con datos muy inclinados,** como los ingresos, la desviación del piloto es todavía menos confiable. Uno o dos valores altos la cambian.
- **Si el piloto se hizo en un solo barrio,** la desviación de toda la ciudad será mayor.
- **Para un porcentaje** no hace falta: la desviación sale del porcentaje, y 50 % es el peor caso.
- **Una encuesta anterior grande** vale más que un piloto.

## En R
```r
m <- c(10, 20, 30, 50, 100)
round(sqrt((m - 1) / qchisq(0.975, m - 1)), 2)     # 0.69 0.76 0.80 0.84 0.88
round(sqrt((m - 1) / qchisq(0.025, m - 1)), 2)     # 1.83 1.46 1.34 1.25 1.16
round(sqrt((m - 1) / qchisq(0.20, m - 1)), 2)      # 1.29 1.18 1.14 1.10 1.07
ceiling((1.96 * c(12, 14.1, 17.5) / 2)^2)          # 139 191 295
```

## Para el informe
"La muestra se calculó con una desviación de 14.1 minutos, 18 % mayor que la del piloto de 20 casos, para cubrir la incertidumbre de esa estimación."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4876429" target="_blank" rel="noreferrer">artículo de Whitehead y otros</a> compara las reglas para el tamaño de un piloto y cómo corregir la muestra final. En inglés.
