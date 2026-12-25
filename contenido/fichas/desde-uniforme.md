---
en: inverse transform sampling
simbolos: ["u"]
alias: [transformada inversa, inverse transform sampling, simular una distribución, generar números al azar, transformación integral de probabilidad, valor p uniforme]
preguntas: ["¿Cómo hace la computadora para sortear de cualquier distribución?", "¿Por qué los valores p se reparten parejo si no hay efecto?"]
respuesta: "Con números al azar entre 0 y 1 se puede simular cualquier variable: el número dice qué puesto ocupa el caso, y se busca el valor de ese puesto."
formula: |
  $$x=\n{1}{F^{-1}}(\n{2}{u})$$
  1 arriba | qué valor deja esa parte por debajo
  2 abajo | al azar, entre 0 y 1
  lee | equis es la inversa de efe, evaluada en u.
figura: desde-uniforme
confunde:
  - [cuantiles, "Buscar el cuantil 0.3 es el mismo paso. Aquí el 0.3 sale al azar, una y otra vez."]
  - [simulacion-montecarlo, "Esa ficha usa las simulaciones para resolver un problema. Esta explica de dónde sale cada número."]
---
## La idea
Una computadora solo sabe sortear números entre 0 y 1, todos con la misma probabilidad. ¿Cómo saca de ahí ingresos, esperas o respuestas de una encuesta?

**Con puestos.** Si sale 0.30, se busca el valor que deja a 30 % de la población por debajo. Si sale 0.99, el que deja a 99 %. Como los puestos salen parejos, los valores salen con la frecuencia que les toca: muchos donde hay mucha gente.

**Al revés también funciona.** Si a cada persona se le pone su puesto, de 0 a 1, los puestos quedan repartidos parejo. Siempre, tenga la forma que tenga la variable.

**De ahí sale algo que sorprende:** un [[valor-p]] es un puesto. Mide qué parte de los resultados sin efecto son más extremos. Entonces, **si no hay efecto, el valor p puede ser cualquier número entre 0 y 1 con la misma probabilidad.** Uno de cada veinte cae por debajo de 0.05, solo por azar.

## Un ejemplo resuelto
**Una espera** de 5 minutos en promedio, con la forma [[exponencial]]. La parte que espera menos de $x$ es $1-e^{-x/5}$. Se despeja:
:::anota
$$x=\n{1}{-5}\,\log(1-\n{2}{u})$$
1 arriba | el promedio
2 abajo | el número al azar
:::

| Sale | Espera |
|--:|--:|
| 0.10 | 0.5 minutos |
| 0.50 | 3.5 |
| 0.90 | 11.5 |

**Una respuesta** con 50 % de A, 30 % de B y 20 % de C: hasta 0.50 es A, hasta 0.80 es B, y lo demás, C. Si sale 0.62, es B.

**Así se inventan bases para practicar,** como las de esta app, y así se calcula cuánta muestra hace falta cuando no hay fórmula.

## Problemas
### Una espera al azar
La espera promedio es 10 minutos, con la forma exponencial, y el número al azar es 0.80. ¿Qué espera corresponde?
:::respuesta 16.1 0.05 minutos
Correcto.
:::
:::si 2.23
Usaste el logaritmo de 0.80. Va el de 0.20, lo que queda por encima.
:::
:::si 8
La espera no crece en línea recta con el puesto.
:::
:::pista
$-10\log(1-0.80)$.
:::
:::solución
$-10\log0.20=16.1$. El 80 % espera menos que eso.
:::
### Mil pruebas sin efecto
Se hacen 1000 pruebas donde no hay ningún efecto. ¿Cuántos valores p se esperan entre 0.40 y 0.50?
:::respuesta 100 0.5
Correcto. Lo mismo que entre 0 y 0.10.
:::
:::si 50
Esos son los que caen por debajo de 0.05.
:::
:::si 450
Tomaste el centro del tramo. Cuenta su ancho.
:::
:::pista
El tramo mide 0.10.
:::
:::solución
$1000\cdot0.10=100$.
:::
### Sortear una opción
Una pregunta tiene 35 % de sí, 40 % de no y 25 % de no sabe, en ese orden. El número al azar es 0.62. ¿Qué respuesta se anota?
:::opciones
- No :: Correcto. De 0.35 a 0.75 es no.
- Sí :: Sí llega solo hasta 0.35.
- No sabe :: Empieza en 0.75.
:::
:::pista
Suma los porcentajes en orden.
:::
:::solución
Los cortes son 0.35, 0.75 y 1. El 0.62 está entre 0.35 y 0.75, que es no.
:::

## Cuándo no vale
- **Si no se puede despejar la inversa,** como en la campana, se usan aproximaciones u otros métodos. Los programas ya los traen.
- **Los valores p no son parejos con datos de conteo chicos:** toman pocos valores y suelen quedar altos.
- **Dos variables relacionadas** no se simulan por separado. Primero una, y después la otra según lo que salió.

## En R
```r
u <- c(0.1, 0.5, 0.9); round(-5 * log(1 - u), 1)       # 0.5 3.5 11.5
qexp(u, 1 / 5)                                         # lo mismo, ya hecho
set.seed(1); p <- replicate(5000, t.test(rnorm(20))$p.value)
round(table(cut(p, 0:5 / 5)) / 5000, 2)                # cerca de 0.2 en cada tramo
```

## Para el informe
"Se simularon 5000 encuestas sin efecto. El 5 % dio un valor p menor que 0.05, como corresponde a una prueba bien calculada."

## Dónde leerlo
<a href="https://en.wikipedia.org/wiki/Inverse_transform_sampling" target="_blank" rel="noreferrer">Wikipedia</a> da el método con sus pasos y varios ejemplos. En inglés.
