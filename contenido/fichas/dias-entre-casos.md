---
en: t chart, g chart
simbolos: []
alias: [días entre casos, tiempo entre sucesos raros, g chart, t chart, días sin accidentes, gráfico de sucesos raros]
preguntas: ["Llevamos 200 días sin accidentes. ¿Ya mejoramos?", "Casi todos los meses hay cero casos. ¿Cómo hago seguimiento?"]
respuesta: "Cuando el problema es raro, contar por mes da casi puros ceros. Se cuentan los días entre un caso y el siguiente, que cambian con cada caso."
confunde:
  - [exponencial, "Es la distribución de esas esperas. Aquí se usa para saber si la última fue rara."]
  - [ningun-caso, "Allí se pone un tope a la tasa cuando no hubo casos. Aquí se compara con la tasa que había antes."]
---
## La idea
Si hay tres caídas graves al año, el gráfico mensual es una fila de ceros. Un mes con un caso parece terrible y uno con cero no dice nada.

**Se cambia la pregunta: cuántos días pasaron desde el caso anterior.** Cada caso da un dato. Si se alargan, el problema se está volviendo más raro.

Cuando los casos ocurren a un ritmo parejo de uno cada $T$ días, la probabilidad de pasar más de $d$ días sin ninguno es
:::anota
$$e^{-\n{1}{d}/\n{2}{T}}$$
1 arriba | días sin casos
2 abajo | promedio de días entre casos
:::

**Las esperas son muy desiguales.** Más de la mitad dura menos que el promedio, y unas pocas son larguísimas. Dos casos con pocos días de diferencia son comunes sin que nada haya cambiado.

**Una regla para recordar:** tres veces el promedio sin casos ocurre por azar el 5 % de las veces.

## Un ejemplo resuelto
Un centro tuvo una caída grave cada 60 días en promedio. Son cifras inventadas. Se cambió el piso y van 100 días sin caídas.
:::anota
$$e^{-\n{1}{100}/60}=0.19$$
1 arriba | días que lleva
:::

**Todavía no es evidencia:** pasa una de cada cinco veces con el piso viejo. Con 180 días sería 5 %, y con 276, 1 %.

Al revés, dos caídas separadas por 5 días ocurren el 8 % de las veces. Con seis caídas al año, un par así no sorprende.

## Problemas
### Días sin casos
Hay un accidente cada 50 días en promedio. ¿Cuál es la probabilidad de pasar 100 días sin ninguno, si nada cambió?
:::respuesta 0.135 0.001
Correcto.
:::
:::si 0.5
La probabilidad no es la división entre los dos números. Baja de forma exponencial.
:::
:::pista
$e^{-2}$.
:::
:::solución
$e^{-100/50}=0.135$. Una de cada siete veces.
:::
### Espera para tener una señal
Un problema ocurre cada 40 días en promedio. ¿Cuántos días sin casos hacen falta para que por azar ocurra solo el 5 % de las veces?
:::respuesta 119.8 0.5 días
Correcto. Tres veces el promedio.
:::
:::si 38
Con 38 días sin casos, la probabilidad es 39 %: es de lo más común.
:::
:::pista
$\ln(0.05)=-3$.
:::
:::solución
$40\cdot3=120$. Es el precio de seguir algo raro: las señales tardan.
:::
### Cartel de días sin accidentes
Una planta pone un cartel con los días sin accidentes y premia al turno que llegue a 200. ¿Qué riesgo tiene?
:::opciones
- Que se dejen de reportar los accidentes chicos :: Correcto. El número mejora y la seguridad no. Conviene seguir también los casi accidentes.
- Ninguno, porque el dato es objetivo :: Depende de que alguien avise, y avisar cuesta el premio.
- Que 200 días sean muy pocos para un premio :: El problema no es la cifra sino lo que se premia.
:::
:::pista
¿Quién reporta los accidentes?
:::
:::solución
Es un caso de [[trampas-meta|efectos de premiar una meta]].
:::

## Cuándo no vale
- **Si hay épocas de más riesgo,** los días entre casos cambian con ellas.
- **Si la actividad creció,** más atenciones traen más casos. Entonces se cuentan atenciones entre casos, no días.
- **El promedio de antes también es una estimación.** Con cuatro o cinco casos previos, se conoce mal.

## En R
```r
round(exp(-c(100, 180, 276) / 60), 2)       # 0.19, 0.05 y 0.01
round(1 - exp(-5 / 60), 2)                  # 0.08
qexp(.95, 1 / 40)                           # 119.8
```

## Para el informe
"Van 100 días sin caídas graves. Con el ritmo anterior, una cada 60 días, eso ocurre una de cada cinco veces. Se necesitan unos 180 días para hablar de una mejora."

## Dónde leerlo
La <a href="https://anhoej.github.io/qicharts2/articles/qicharts2.html" target="_blank" rel="noreferrer">guía del paquete qicharts2</a> muestra los gráficos para sucesos raros, con días y con número de atenciones. En inglés.
