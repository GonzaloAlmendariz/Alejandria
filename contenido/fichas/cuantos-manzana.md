---
en: optimal cluster size
simbolos: ["b*"]
alias: [cuántas encuestas por manzana, entrevistas por punto, tamaño óptimo de conglomerado, submuestra óptima, optimal subsampling, alumnos por aula, costo de campo]
preguntas: ["¿Cuántas entrevistas hago por manzana?", "¿Cuántos alumnos por aula?"]
respuesta: "Depende de cuánto cuesta llegar y de cuánto se parecen los vecinos. En hogares suele estar entre 5 y 15 por manzana."
formula: |
  $$\n{1}{b^*}=\sqrt{\n{2}{\frac{c_1}{c_2}}\cdot\n{3}{\frac{1-\rho}\rho}}$$
  1 abajo | las entrevistas por manzana que convienen
  2 arriba | cuántas entrevistas cuesta llegar
  3 abajo | grande si los vecinos se parecen poco
  lee | si llegar es caro, haz más entrevistas por manzana, y si los vecinos se parecen, menos.
figura: cuantos-manzana
calculadora: cuantos-manzana
confunde:
  - [deff, "**\"Como es barato entrevistar a un vecino más, conviene hacer muchas por manzana.\"** Es falso a partir de cierto número, porque los vecinos se parecen y cada uno agrega menos. El efecto de diseño dice cuánto pierdes con un $b$ dado. Aquí se elige el $b$ según el costo."]
---
## La idea
Llegar a una manzana cuesta $c_1$: pasajes, permisos, el tiempo de ubicarse. Cada entrevista cuesta $c_2$. Pocas entrevistas por manzana gastan todo en pasajes. Muchas repiten información.

Con $c$ manzanas y $b$ entrevistas en cada una:
:::anota
$$\n{1}{c(c_1+bc_2)}\qquad\n{2}{\frac{\sigma^2[1+(b-1)\rho]}{cb}}$$
1 arriba | lo que gastas
2 abajo | lo que varía tu promedio
:::

Multiplícalos: la $c$ se cancela. Con un presupuesto fijo basta con hacer lo más chico posible ese producto, que sin la $\sigma^2$ es
:::anota
$$\frac{(c_1+bc_2)(1-\rho+b\rho)}b=\n{1}{c_1\rho+c_2(1-\rho)}+\n{2}{bc_2\rho}+\n{3}{\frac{c_1(1-\rho)}b}$$
1 abajo | aquí no está $b$: no se puede cambiar
2 arriba | crece con $b$: vecinos que repiten
3 abajo | baja con $b$: pasajes que se reparten
:::
Los dos últimos, multiplicados, dan siempre $c_1c_2\rho(1-\rho)$. Dos números positivos con producto fijo suman lo menos posible cuando son iguales:
:::anota
$$\n{1}{bc_2\rho}=\n{2}{\frac{c_1(1-\rho)}b}\;\Rightarrow\;b^2=\frac{c_1}{c_2}\cdot\frac{1-\rho}\rho$$
1 abajo | lo que pierdes por repetir
2 arriba | lo que pierdes en pasajes
:::

La curva es plana cerca del mínimo. No hace falta usar el valor exacto: basta con estar cerca.

## Un ejemplo resuelto
La ICC es 0.08.
- **Llegar cuesta como 10 entrevistas:** 10.7. Unas 11 por manzana.
- **Llegar cuesta como 100:** 33.9. En una encuesta autoaplicada en aulas, donde un alumno más casi no cuesta, conviene encuestar al aula completa.

:::anota
$$\sqrt{\n{1}{10}\cdot\frac{\n{2}{0.92}}{\n{3}{0.08}}}=10.7$$
1 abajo | llegar cuesta como 10 entrevistas
2 arriba | lo que un vecino tiene de distinto
3 abajo | lo que tiene de parecido
:::

Con las mismas 500 entrevistas en aulas, 20 de 25 equivalen a 171 y 50 de 10 equivalen a 291. La diferencia viene del número de aulas.

:::repite
- Costo de llegar, en entrevistas | 10 | 20 | 15 | 40
- Correlación intraclase | 0.08 | 0.05 | 0.10 | 0.04
- Lo distinto entre lo parecido :: 1 menos la correlación, entre la correlación | 11.5 | 19 | 9 | [24]
- Por el costo de llegar :: lo anterior por el costo | 115 | 380 | [135] | [960]
- Entrevistas por manzana :: la raíz de lo anterior | 10.7 | [19.5] | [11.6] | [31.0]
si Lo distinto entre lo parecido | 0.0870 | 0.0526 | 0.1111 | 0.0417 | Está al revés. Arriba va 1 menos la correlación.
:::

## Problemas
### Entrevistas por comunidad
Llegar a una comunidad cuesta 180 soles y cada entrevista, 20. La ICC es 0.10. ¿Cuántas entrevistas por comunidad convienen?
:::respuesta 9
Correcto.
:::
:::si 81
Falta la raíz.
:::
:::si 3
Usaste solo la razón de costos. Falta el parecido.
:::
:::pista
Influyen dos cosas: cuánto cuesta llegar frente a entrevistar, y cuánto difieren los vecinos frente a cuánto se parecen.
:::
:::pista
$180/20=9$ y $(1-0.1)/0.1=9$.
:::
:::gemelo gemelo-cuantos-manzana
:::
:::solución
:::anota
$$\sqrt{\n{1}{\frac{180}{20}}\cdot\n{2}{\frac{0.9}{0.1}}}=\sqrt{9\cdot9}=9$$
1 arriba | llegar cuesta como 9 entrevistas
2 abajo | nueve partes distintas por una parecida
:::
:::
### Cambio en la correlación intraclase
Los costos son los mismos y la ICC pasa de 0.05 a 0.30. ¿Qué haces?
:::opciones
- Menos entrevistas por manzana y más manzanas :: Correcto. Cada vecino más aporta menos información nueva.
- Más entrevistas por manzana, para compensar :: Eso repite lo que ya sabes. El límite es $c/\rho$.
- Nada, el costo no cambió :: La fórmula también depende de $\rho$.
:::
:::pista
¿Qué le pasa a $(1-\rho)/\rho$?
:::
:::solución
Baja de 19 a 2.3, y $b^*$ se divide entre 2.9.
:::

## Cuándo no vale
- **Con varias variables** cada una pide su propio $b$. Se elige uno intermedio.
- **Si solo puedes ir a muy pocas manzanas,** cambiar $b$ no basta. Con menos de unas 30, el error mismo se estima mal.
- **El costo no siempre es una recta.** Un equipo que ya viajó tiene que terminar el día.

:::anota
$$\text{costo}=c\,(\n{1}{c_1}+\n{2}{b\,c_2})$$
1 arriba | en la sierra, un día de viaje; en la ciudad, un pasaje
2 abajo | la décima del día puede costar una noche más
:::

## En R
```r
optimo <- function(c1, c2, icc) sqrt(c1 / c2 * (1 - icc) / icc)
optimo(180, 20, 0.10)          # 9
optimo(c(10, 100), 1, 0.08)    # 10.7 33.9
```

## Para el informe
:::anota
"Se eligieron {1:10 viviendas por manzana}, cerca del óptimo para {2:una correlación intraclase de 0.08} y el costo de traslado previsto."
1 arriba | la cuenta daba 10.7; un poco menos casi no cuesta
2 abajo | di de dónde la sacaste
:::

## Dónde leerlo
@lohr(5.4) trata cómo diseñar una muestra por conglomerados. La misma cuenta con derivadas está en [[optimo-manzana|Número óptimo por manzana]].
