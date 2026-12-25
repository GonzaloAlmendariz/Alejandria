---
en: permanent random numbers, sample coordination
simbolos: ["uᵢ", f, s]
alias: [números aleatorios permanentes, coordinación de muestras, muestras coordinadas, coordinación negativa, coordinación positiva, muestra maestra, rotación de la muestra, permanent random numbers, sample coordination]
preguntas: ["¿Cómo evito encuestar siempre a las mismas empresas?", "¿Cómo renuevo un quinto de la muestra cada año?", "¿Cómo hago que dos estudios no caigan en las mismas manzanas?"]
respuesta: "Cada unidad recibe un número al azar una sola vez y lo conserva. Con ese número se decide qué muestras comparten gente y cuáles no."
formula: |
  $$\text{en común}=\frac{\n{1}{f}-\n{2}{s}}{f}$$
  1 arriba | parte de la lista que toma cada muestra
  2 arriba | cuánto se corrió el inicio
  lee | lo que queda en común es lo que no se corrió. Si se corre más de $f$, no queda nadie.
figura: muestras-coordinadas
confunde:
  - [rondas, "**\"Si sorteo de nuevo cada vez, nadie repite.\"** Es falso. Con sorteos sueltos se repite por casualidad, y no se controla cuánto. En la otra ficha se ve qué gana un estudio cuando repite a su gente. Aquí, cómo se logra."]
---
## La idea
Una consultora hace seis estudios al año con el mismo directorio de empresas. Las grandes reciben los seis y dejan de contestar. O al revés: quiere volver a las mismas para medir un cambio.

**Se pone un número entre 0 y 1 a cada empresa, al azar, y queda anotado para siempre.** Una muestra del 20 % es toda empresa con número entre 0 y 0.20. Como los números salieron al azar, es un sorteo de verdad.

| Se quiere | Se hace |
|:--|:--|
| Repetir a las mismas | Mismo inicio: de 0 a 0.20 las dos veces |
| No molestar a las mismas | Otro inicio: de 0.50 a 0.70 |
| Renovar un quinto cada año | Correr el inicio 0.04 por año |

**Empresas nuevas:** reciben un número nuevo, y entran si cae en el tramo. **Las que cierran** se van con el suyo. Así la muestra sigue al directorio sin rehacerse.

**Suecia trabaja así.** Un informe de 1992 cuenta que unas 15 encuestas a empresas compartían los números, sobre un registro de medio millón. Para rotar, cada empresa pertenecía a uno de cinco grupos, y cada año se corrían los números de un grupo.

## Un ejemplo resuelto
Son datos inventados. Diez empresas tienen estos números:

| Empresa | A | B | C | D | E | F | G | H | I | J |
|:--|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Número | 0.03 | 0.11 | 0.24 | 0.29 | 0.38 | 0.47 | 0.56 | 0.68 | 0.81 | 0.94 |

El primer estudio toma de 0 a 0.30: salen A, B, C y D. El año siguiente se corre a 0.10 y toma hasta 0.40: salen B, C, D y E.
:::anota
$$\frac{0.30-\n{1}{0.10}}{0.30}=0.67$$
1 arriba | lo que se corrió
:::
**Se espera que dos tercios se repitan.** Aquí se repiten 3 de 4, porque son pocas empresas. Un segundo estudio que tome de 0.50 a 0.80 no toca a ninguna de las dos.

## Problemas
### Renovación anual
Una muestra toma el 10 % del directorio. Cada año el inicio se corre 0.02. ¿Qué porcentaje de la muestra se repite de un año al siguiente?
:::respuesta 80
Correcto.
:::
:::si 20
Esa es la parte que se renueva.
:::
:::si 98
Restaste 2 de 100. Se compara con lo que toma la muestra, que es 0.10.
:::
:::si 1
Eso saldría con dos sorteos sueltos, contado sobre todo el directorio.
:::
:::pista
$(0.10-0.02)/0.10$.
:::
:::solución
$$\frac{0.10-0.02}{0.10}=0.80$$
En cinco años se ha renovado entera.
:::
### Empresa nueva
Una empresa se inscribe en marzo. La muestra va de 0 a 0.20. ¿Qué número le pones?
:::opciones
- Uno al azar entre 0 y 1 :: Correcto. Tendrá la misma probabilidad de entrar que las demás.
- Uno mayor que todos, para que quede al final :: Nunca saldría, y la muestra dejaría fuera a las nuevas.
- Uno menor que 0.20, para que esté representada :: Entraría seguro, y las nuevas pesarían de más.
:::
:::pista
¿Con qué regla se pusieron los demás números?
:::
:::solución
La primera. No se elige: lo pone el programa.
:::

## Cuándo no vale
- **El tamaño varía.** Con un tramo fijo salen a veces 4 y a veces 3. Si hace falta un número exacto, se toman las primeras $n$ desde el inicio.
- **Las muy grandes entran siempre.** Van en su propio [[limites-estratos|estrato]], y no hay cómo dejarlas descansar.
- **Alguien cambia los números** o los ordena por algún motivo. Deja de ser un sorteo. Se guardan en un archivo que no se edita.
- **El tamaño de la empresa cambia de estrato.** Conserva su número, pero el tramo de su nuevo estrato puede ser otro, y la repetición ya no es la calculada.
- **Dos muestras coordinadas se analizan como independientes.** Si comparten gente, la covarianza cuenta: ve [[rondas|cambio entre dos rondas]].

## En R
```r
u <- c(A=.03, B=.11, C=.24, D=.29, E=.38, F=.47, G=.56, H=.68, I=.81, J=.94)
toma <- function(ini, f) names(u)[(u - ini) %% 1 < f]            # %% 1 da la vuelta al llegar a 1
toma(0, .3); toma(.1, .3); intersect(toma(0, .3), toma(.1, .3))  # se repiten B, C y D
set.seed(1); v <- runif(1e5)
round(mean(v[v < .3] >= .1), 2)                                  # 0.66, casi dos tercios
```

## Para el informe
:::anota
"Las muestras de los dos estudios se tomaron con {1:números aleatorios permanentes} y {2:tramos distintos}, de modo que ninguna empresa recibió ambos cuestionarios."
1 arriba | la técnica
2 abajo | por qué no coinciden
:::

## Dónde leerlo
- <a href="https://scb.se/contentassets/7c4edb581f8745e3a081e1ba9b332eb4/rnd-report-1992-18-green.pdf" target="_blank" rel="noreferrer">Ohlsson, instituto de estadística de Suecia (1992)</a>, abierto y en inglés. El sistema completo, con las maneras de rotar.
