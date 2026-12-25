---
en: geometric distribution
simbolos: []
alias: [distribución geométrica, geometric distribution, número de intentos hasta el primer éxito, primer éxito, cuántas puertas tocar]
preguntas: ["¿Cuántas puertas hay que tocar hasta que alguien acepte?", "Van nueve rechazos. ¿Ya toca un sí?"]
respuesta: "Si cada intento resulta con probabilidad fija, en promedio hacen falta uno entre esa probabilidad. Lo más común es menos, y a veces toma muchos más."
formula: |
  $$\n{1}{\frac1{0.20}}=5\qquad\n{2}{0.80^{10}}=11\,\%$$
  1 arriba | puertas en promedio
  2 abajo | tocar diez y que nadie acepte
  lee | uno entre cero punto dos es cinco. Cero punto ocho a la diez es once por ciento.
figura: intentos
calculadora: intentos
confunde:
  - [binomial, "La binomial fija los intentos y cuenta los éxitos. Aquí se fija el éxito y se cuentan los intentos."]
  - [exponencial, "Es la misma idea con el tiempo corrido, en lugar de intentos sueltos."]
---
## La idea
Una de cada cinco viviendas acepta la entrevista. ¿Cuántas hay que tocar para conseguir una?

**En promedio, 5.** Es uno entre la probabilidad. Pero el promedio esconde casi todo lo interesante:
- **Lo más probable es la primera puerta,** con 20 %. La segunda ya tiene 16 %, porque antes tuvo que fallar una.
- **La mitad de las veces bastan 4 o menos.**
- **Una de cada diez veces** se tocan más de 10 sin suerte.

Tardar $n$ intentos o más de la cuenta solo pide fallar todos:
:::anota
$$P(\text{ninguno en }n)=\n{1}{(1-p)^n}$$
1 abajo | fallar una y otra vez
:::

**No tiene memoria.** Después de nueve rechazos, la probabilidad de la siguiente puerta es la misma: 20 %. No "toca". Y se esperan otras 5.

## Un ejemplo resuelto
Un encuestador necesita una entrevista en cada manzana, con 20 % de aceptación:

| Puertas tocadas | Ya consiguió una |
|--:|--:|
| 1 | 20 % |
| 4 | 59 % |
| 10 | 89 % |
| 14 | 96 % |

:::anota
$$1-\n{1}{0.80^{14}}=96\,\%$$
1 abajo | fallar catorce veces seguidas
:::

**Si se le dan 5 viviendas por manzana, porque "en promedio son 5",** en una de cada tres manzanas volverá con las manos vacías: $0.80^5=33\,\%$. Para cubrir 95 % hacen falta 14.

## Problemas
### Ocho llamadas
Una de cada cuatro llamadas contesta. ¿Qué probabilidad hay de que no conteste nadie en 8?
:::respuesta 10 0.1 %
Correcto.
:::
:::si 90
Esa es la de conseguir al menos una.
:::
:::si 12.5
Eso es 1 entre 8. No usa la probabilidad de contestar.
:::
:::pista
$0.75^8$.
:::
:::solución
$0.75^8=0.100$.
:::
### Intentos para estar casi seguro
El 10 % de los hogares tiene un niño menor de un año. ¿Cuántos hogares al azar hay que visitar para encontrar al menos uno con 95 % de probabilidad?
:::respuesta 29 0
Correcto. Casi tres veces el promedio.
:::
:::si 10
Ese es el promedio. Con 10 visitas la probabilidad es 65 %.
:::
:::si 28
Con 28 todavía es 94.8 %.
:::
:::pista
$0.9^n\le0.05$.
:::
:::solución
$n=\log0.05/\log0.9=28.4$, y se redondea hacia arriba. La regla rápida es 3 entre la probabilidad.
:::
### Nueve rechazos
Un encuestador recibió nueve rechazos seguidos, con 20 % de aceptación. Pide cambiar de manzana porque "esta está mala". ¿Qué se le dice?
:::opciones
- Que nueve rechazos ocurren en 13 de cada 100 manzanas, y se sigue :: Correcto. $0.8^9=0.13$. No prueba que la manzana sea distinta.
- Que la décima seguro acepta :: No hay nada que compensar. Sigue siendo 20 %.
- Que cambie, porque es imposible con 20 % :: Es poco común y nada raro en un estudio con cientos de manzanas.
:::
:::pista
¿Cuánto vale $0.8^9$?
:::
:::solución
Cambiar de manzana después de una mala racha deja fuera a los barrios donde cuesta más. Eso sí sesga la encuesta.
:::

## Cuándo no vale
- **Si la probabilidad cambia,** por la hora o porque se insiste con mejor argumento, ya no es la misma cuenta.
- **Volver a la misma vivienda** no es un intento independiente: quien no abrió ayer abre menos hoy.
- **Si los hogares se acaban,** como en una manzana de 12, cada rechazo cambia lo que queda: [[hipergeometrica]].
- **Para varios éxitos** está la [[binomial-negativa]].

## En R
```r
p <- 0.2; n <- c(1, 4, 10, 14)
round(100 * (1 - (1 - p)^n))           # 20 59 89 96
qgeom(0.95, p) + 1                     # 14 puertas para 95 %
ceiling(log(0.05) / log(0.9))          # 29
```

## Para el informe
"Con una aceptación de 20 %, se asignaron 14 viviendas por manzana para asegurar al menos una entrevista en 95 de cada 100."

## Dónde leerlo
El problema del coleccionista se arma con esta distribución: <a href="https://en.wikipedia.org/wiki/Coupon_collector%27s_problem" target="_blank" rel="noreferrer">Wikipedia muestra cómo cada pieza nueva es una espera de este tipo</a>. En inglés.
