---
en: optimal cluster size
simbolos: ["b*"]
alias: [cuántas encuestas por manzana, entrevistas por punto, tamaño óptimo de conglomerado, submuestra óptima, optimal subsampling, alumnos por aula, costo de campo]
preguntas: ["¿Cuántas encuestas hago por manzana?", "¿Cuántos alumnos por aula?"]
respuesta: "Depende de cuánto cuesta llegar y de cuánto se parecen los vecinos. En hogares suele estar entre 5 y 15 por manzana."
formula: 'b^*=\sqrt{\frac{c_1}{c_2}\cdot\frac{1-\rho}\rho}'
figura: cuantos-manzana
confunde:
  - [deff, "El efecto de diseño dice cuánto pierdes con un $b$ dado. Aquí se elige el $b$ con el costo en la mano."]
---
## La idea
Llegar a una manzana cuesta $c_1$: pasajes, permisos, el tiempo de ubicarse. Cada entrevista cuesta $c_2$. Pocas entrevistas por manzana gastan todo en pasajes. Muchas repiten información.

Con $c$ manzanas y $b$ entrevistas en cada una, el costo es $c(c_1+bc_2)$ y la varianza, $\sigma^2[1+(b-1)\rho]/(cb)$. Multiplícalos: la $c$ se cancela, y con un presupuesto fijo basta con hacer lo más chico posible ese producto,
$$\frac{(c_1+bc_2)(1-\rho+b\rho)}b=\underbrace{c_1\rho+c_2(1-\rho)}_{\text{no depende de }b}+bc_2\rho+\frac{c_1(1-\rho)}b$$
Quedan dos sumandos cuyo producto es siempre $c_1c_2\rho(1-\rho)$. Dos números positivos con producto fijo suman lo menos posible cuando son iguales. Iguala $bc_2\rho=c_1(1-\rho)/b$, despeja $b$ y sale la fórmula.

La curva es plana cerca del mínimo. No hace falta acertar: importa no estar lejísimos.

## Un ejemplo resuelto
La ICC es 0.08.
- **Llegar cuesta como 10 entrevistas:** $\sqrt{10\cdot0.92/0.08}=10.7$. Unas 11 por manzana.
- **Llegar cuesta como 100:** 33.9. En una encuesta autoaplicada en aulas, donde un alumno más casi no cuesta, conviene encuestar al aula completa.

Con las mismas 500 encuestas en aulas, 20 de 25 valen por 171 y 50 de 10 valen por 291. Lo que hay que cuidar es el número de aulas.

## Problemas
### Tu presupuesto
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
$180/20=9$ y $(1-0.1)/0.1=9$.
:::
:::solución
$\sqrt{9\cdot9}=9$.
:::
### Si se parecen más
Los costos son los mismos y la ICC pasa de 0.05 a 0.30. ¿Qué haces?
:::opciones
- Menos entrevistas por manzana y más manzanas :: Correcto. Cada vecino más aporta menos información nueva.
- Más entrevistas por manzana, para compensar :: Eso repite lo que ya sabes. El techo es $c/\rho$.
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
- **Si solo puedes ir a muy pocas manzanas,** el problema no es $b$. Con menos de unas 30, el error mismo se estima mal.
- **El costo no siempre es una recta.** Un equipo que ya viajó tiene que terminar el día.

## En R
```r
optimo <- function(c1, c2, icc) sqrt(c1 / c2 * (1 - icc) / icc)
optimo(180, 20, 0.10)          # 9
optimo(c(10, 100), 1, 0.08)    # 10.7 33.9
```

## Para el informe
"Se eligieron 10 viviendas por manzana, cerca del óptimo para una correlación intraclase de 0.08 y el costo de traslado previsto."

## Dónde leerlo
@lohr(5.4) trata cómo diseñar una muestra por conglomerados. La misma cuenta con derivadas está en el capítulo 17.
