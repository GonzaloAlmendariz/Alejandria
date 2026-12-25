---
en: Tobit model, censored regression, top coding
simbolos: []
alias: [modelo Tobit, Tobit, censura, regresión censurada, censored regression, top coding, efecto techo, efecto piso, ceiling effect, valor máximo de la escala]
preguntas: ["Muchos sacaron el puntaje máximo. ¿Afecta?", "La base dice 'más de 5000 soles'. ¿Qué hago?"]
respuesta: "Si la medida tiene un máximo y muchos lo alcanzan, las diferencias salen más chicas de lo que son. Un modelo Tobit usa que esos casos valen eso o más."
formula: |
  $$\n{1}{6}\;\text{y}\;\n{2}{3}$$
  1 arriba | diferencia verdadera entre grupos
  2 abajo | diferencia con el tope de 20
  lee | seis puntos de verdad, tres con el tope.
figura: valor-tope
confunde:
  - [muchos-ceros, "Ahí el cero es una respuesta verdadera: no gastó. Aquí el tope tapa un valor mayor."]
  - [cortar-resultado, "**\"Censurado y cortado son lo mismo.\"** Con tope, el caso está en la base con un valor recortado. Cortado, el caso ni siquiera está."]
---
## La idea
Una prueba va de 0 a 20. Dos alumnas sacan 20: una apenas llegó y la otra habría resuelto una prueba mucho más difícil. **En la base son iguales.** Lo mismo pasa con un ingreso anotado como "5000 o más" o una balanza que marca hasta 150 kilos.

Cuando un programa sube a todos, los que ya estaban cerca del máximo no tienen adónde subir. **La mejora existe y la prueba no la ve.**

- **Quitar a los que llegaron al tope** es peor. Se van justo los mejores.
- **Dejar el 20 como si fuera 20** acerca los grupos.
- **El modelo Tobit** le dice a la cuenta la verdad: "este alumno vale 20 o más". Usa el valor de los demás y la probabilidad de pasar el tope en los que llegaron.

A cambio pide un supuesto fuerte: que sin el tope los datos seguirían una campana, con la misma dispersión en todos los grupos.

**Con un cero natural no corresponde.** Quien gastó cero en museos no tiene un "gasto negativo" escondido. Ahí se usa [[muchos-ceros]].

## Un ejemplo resuelto
Cuatro alumnos, y lo que habrían sacado en una prueba sin máximo. La prueba real llega a 20. Son datos inventados.

| Grupo | Sin tope | Con tope | Promedio sin tope | Promedio con tope |
|:--|:--|:--|--:|--:|
| Comparación | 14 y 18 | 14 y 18 | 16 | 16 |
| Programa | 18 y 26 | 18 y 20 | 22 | 19 |

:::anota
$$\n{1}{22-16}=6\qquad\n{2}{19-16}=3$$
1 arriba | lo que logró el programa
2 abajo | lo que dice la prueba
:::

**¿Cuántos deberían llegar al tope?** Si las notas del programa siguen una campana con promedio 18 y desviación 4, pasa de 20 el 31 %: $(20-18)/4=0.5$ desviaciones. Si en la base el 31 % tiene 20, es lo esperado. Si es el 60 %, la prueba fue demasiado fácil.

## Problemas
### Parte que llega al tope
Sin máximo, las notas seguirían una campana con promedio 16 y desviación 4. El tope es 20. ¿Qué porcentaje saca 20?
:::respuesta 15.9 0.3 %
Correcto.
:::
:::si 84
Esos son los que quedan debajo de 20.
:::
:::si 32
Esos son los que se alejan más de una desviación, a los dos lados.
:::
:::pista
20 está a una desviación del promedio.
:::
:::solución
$(20-16)/4=1$, y por encima de una desviación queda el 15.9 %.
:::
### Promedio que se ve
Cuatro alumnos habrían sacado 17, 19, 23 y 25 en una prueba sin máximo. El tope es 20. ¿Qué promedio queda en la base?
:::respuesta 19 0.02
Correcto.
:::
:::si 21
Ese es el promedio sin tope.
:::
:::si 18
Quitaste a los dos que llegaron al tope. Están en la base, con 20.
:::
:::pista
Los que pasan de 20 quedan anotados con 20.
:::
:::solución
$(17+19+20+20)/4=19$. El tope quitó 2 puntos.
:::
### Una prueba fácil
En la línea de base, el 45 % ya tiene el puntaje máximo. ¿Qué conviene antes de repetir la medición final?
:::opciones
- Agregar preguntas más difíciles y mantener las comunes :: Correcto. Ningún modelo recupera del todo lo que la prueba no midió.
- Aumentar la muestra :: Habría más alumnos en el máximo, igual de indistinguibles.
- Usar la misma prueba y un Tobit :: Es un último recurso. Con 45 % en el tope, el resultado depende casi todo del supuesto.
:::
:::pista
¿Qué se puede arreglar antes de medir?
:::
:::solución
Con preguntas comunes se pueden comparar las dos pruebas, como en [[respuesta-item]].
:::

## Cuándo no vale
- **Si la campana es mala descripción,** por ejemplo con ingresos, el Tobit puede dar algo peor que no corregir. Se prueba con el logaritmo.
- **El coeficiente habla del valor sin tope.** En la escala de la prueba, el efecto es menor.
- **La mediana no se mueve** mientras menos de la mitad llegue al tope. Compararla es una alternativa sin supuestos: [[cuantilica]].
- **Si el tope es distinto para cada persona,** como el tiempo de seguimiento, se usa [[supervivencia]].

## En R
```r
comp <- c(14, 18); prog <- c(18, 26)
mean(prog) - mean(comp); mean(pmin(prog, 20)) - mean(comp)    # 6 y 3
round(100 * (1 - pnorm(20, 18, 4)), 0)                        # 31
library(survival); set.seed(8); g <- rep(0:1, each = 5000)
nota <- 16 + 6 * g + rnorm(10000, sd = 4); base <- pmin(nota, 20)
round(coef(lm(base ~ g))[2], 1)                               # 3.6, con el tope
round(coef(survreg(Surv(base, base < 20) ~ g, dist = "gaussian"))[2], 1)   # 6.1, Tobit
```

## Para el informe
"El 31 % del grupo con programa obtuvo el puntaje máximo. La diferencia de 3 puntos es, por eso, menor que la real. Con un modelo que considera el tope, se estima en 6."

## Dónde leerlo
Unas <a href="https://uploads-ssl.webflow.com/5d8e3657fd776a7142924af1/5fda934e3ac8624d94151e13_lecture12_censoring_truncation_selection.pdf" target="_blank" rel="noreferrer">notas de clase de econometría</a> separan los datos con tope de los datos cortados y explican qué efecto informar. En inglés.
