---
en: M-bias
simbolos: []
alias: [sesgo M, M-bias, colisionador previo al tratamiento, control pretratamiento que daña]
preguntas: ["¿Puede dañar una variable medida antes del programa?", "Si es anterior, ¿siempre la controlo?"]
respuesta: "Puede dañar si es consecuencia de dos causas que nadie midió: una del programa y otra del resultado. El daño suele ser chico."
figura: control-antes
confunde:
  - [malos, "Allí el mal control ocurre después de la causa. Aquí ocurre antes, y por eso engaña más."]
  - [omitida, "Es el error contrario. Dejar fuera una causa común suele costar bastante más que esto."]
---
## La idea
La regla "lo medido antes del programa se puede controlar" casi siempre funciona. La excepción tiene forma de M:
:::anota
$$T\leftarrow\n{1}{A}\to\n{2}{Z}\leftarrow\n{3}{B}\to Y$$
1 abajo | sin medir
2 abajo | medida, y antes de $T$
3 abajo | sin medir
:::
En $Z$ chocan dos flechas. El camino está cerrado sin hacer nada. **Controlar $Z$ lo abre.**

Con todas las flechas de tamaño $c$, en desviaciones, el sesgo que aparece es
:::anota
$$\frac{\n{1}{-c^4}}{\n{2}{1-c^4}}$$
1 arriba | cuatro flechas seguidas
2 abajo | por fijar $Z$
:::
Como hay que recorrer cuatro flechas, suele quedar poco. Las flechas no pueden pasar de 0.71: con dos causas de ese tamaño, $Z$ ya queda explicada por completo.

**Si $Z$ además causa $T$ o $Y$,** hay dos caminos: uno pide controlarla y el otro no. Casi siempre conviene controlarla, y decirlo.

## Un ejemplo resuelto
Se estudia si una charla mejora el ahorro. Antes se midió si la persona tenía cuenta de banco. Tenerla depende del trabajo formal, que también facilita ir a la charla, y de que los padres enseñaran a ahorrar, que influye en el ahorro.

| Tamaño de las flechas | Sesgo por controlar la cuenta |
|--:|--:|
| 0.3 | $-0.01$ |
| 0.5 | $-0.07$ |
| 0.65 | $-0.22$ |

Con relaciones de 0.5, que ya son fuertes en ciencias sociales, el sesgo es 0.07. **Dejar fuera una causa común con las mismas flechas costaría** $0.5\cdot0.5=0.25$.

Ante la duda entre "puede ser causa común" y "puede ser un choque", se controla. Y se muestra el resultado de las dos formas.

## Problemas
### Sesgo con flechas de 0.7
Las cuatro flechas valen 0.7. ¿Qué sesgo aparece al controlar $Z$?
:::respuesta -0.316 0.001
Correcto.
:::
:::si -0.24
Falta dividir entre $1-0.7^4$.
:::
:::pista
$0.7^4=0.2401$.
:::
:::solución
$-0.2401/0.7599=-0.316$.
:::
### Comparación de dos errores
Con flechas de 0.5, dejar fuera una causa común cuesta 0.25 y controlar un choque previo, 0.0667. ¿Cuántas veces mayor es el primero?
:::respuesta 3.75 0.01 veces
Correcto.
:::
:::si 0.18
Es la resta.
:::
:::pista
Divide.
:::
:::solución
$0.25/0.0667=3.75$.
:::
### Controlar o no una variable previa
Una variable se midió antes del programa. Influye en el resultado y puede ser también un choque de dos causas sin medir. ¿Qué conviene?
:::opciones
- Controlarla, y mostrar el resultado de las dos formas :: Correcto. El camino directo suele pesar más que el de cuatro flechas.
- No controlarla nunca :: Se dejaría abierto el camino más corto.
- Controlarla y no decir nada :: El lector debe saber que hay una duda.
:::
:::pista
¿Cuál de los dos caminos tiene menos flechas?
:::
:::solución
Si las dos formas dan parecido, la duda deja de importar.
:::

## Cuándo no vale
- **La muestra se eligió por $Z$.** Si solo se encuestó a personas con cuenta, el camino ya está abierto y no hay forma de no controlarla.
- **Las flechas son muy fuertes.** El sesgo deja de ser chico: con 0.65 ya es más del triple que con 0.5.
- **Hubo un sorteo.** Nada previo influye en quién recibió, y controlar $Z$ no tuerce el resultado.

## En R
```r
m <- function(c) -c^4 / (1 - c^4)
round(m(c(0.3, 0.5, 0.65, 0.7)), 3)      # -0.008, -0.067, -0.217 y -0.316
set.seed(2); n <- 1e6; a <- rnorm(n); b <- rnorm(n); e <- sqrt(1 - 0.25)
z <- 0.5 * a + 0.5 * b + sqrt(0.5) * rnorm(n); x <- 0.5 * a + e * rnorm(n); y <- 0.5 * b + e * rnorm(n)
round(c(coef(lm(y ~ x))[2], coef(lm(y ~ x + z))[2]), 2)   # 0 sin controlar y -0.07 al controlar
```

## Para el informe
"La tenencia de cuenta puede ser consecuencia de factores no medidos. El resultado es 0.21 al controlarla y 0.24 sin controlarla, y la conclusión no cambia."

## Dónde leerlo
La <a href="https://ftp.cs.ucla.edu/pub/stat_ser/r493-reprint.pdf" target="_blank" rel="noreferrer">guía de Cinelli, Forney y Pearl sobre buenos y malos controles</a> recorre dieciocho diagramas. Este es el séptimo. En inglés.
