---
en: Atkinson index, equally distributed equivalent income
simbolos: ["A", "\\varepsilon"]
alias: [atkinson, índice de atkinson, aversión a la desigualdad, ingreso igualitario equivalente, equally distributed equivalent, pérdida por desigualdad]
preguntas: ["¿Cuánto bienestar se pierde por la desigualdad?", "¿Cómo doy más importancia a los más pobres?"]
respuesta: "Dice qué parte del ingreso total se podría perder sin que la sociedad esté peor, si lo que queda se repartiera por igual. Depende de cuánto importan los más pobres."
formula: |
  $$1-\frac{\n{1}{4.43}}{\n{2}{5}}=\n{3}{0.11}$$
  1 arriba | ingreso igual para todos que vale lo mismo
  2 abajo | el promedio
  3 arriba | parte que se pierde por la desigualdad
  lee | uno menos cuatro punto cuarenta y tres entre cinco da cero punto once.
figura: atkinson
confunde:
  - [gini, "El Gini también lleva un juicio sobre a quién mirar, y no lo dice. Aquí ese juicio es un número que se elige a la vista."]
---
## La idea
Imagina que puedes cambiar el reparto de hoy por uno donde todos reciben lo mismo. ¿Con cuánto por persona quedarías igual de conforme? Si aceptas menos que el promedio de hoy, la diferencia es lo que te cuesta la desigualdad.

Ese ingreso se llama **equivalente igualitario**. El índice de Atkinson es la parte del promedio que se sacrificaría.

**Cuánto importan los pobres** se elige con un número, épsilon, $\varepsilon$:

| $\varepsilon$ | Ingreso equivalente | Quien gana el doble pierde 1 sol. ¿Cuánto debe llegarle al otro para que valga la pena? |
|:--|:--|--:|
| 0 | el promedio | 1 sol |
| 1 | la media geométrica | 50 céntimos |
| 2 | la media armónica | 25 céntimos |

Con $\varepsilon=2$ se acepta que se pierdan 75 céntimos en el camino con tal de que lleguen 25 a quien gana la mitad. Esa pregunta ayuda a elegir el número.

## Un ejemplo resuelto
Cuatro casas ganan 2, 4, 6 y 8. El promedio es 5.

:::anota
$$\n{1}{\sqrt[4]{2\cdot4\cdot6\cdot8}}=4.43\qquad A=1-\frac{\n{2}{4.43}}{\n{3}{5}}=0.11$$
1 abajo | la media geométrica, con épsilon 1
2 arriba | lo que bastaría si fuera igual para todos
3 abajo | lo que hay hoy en promedio
:::

Con $\varepsilon=2$, la media armónica es $4/(\tfrac12+\tfrac14+\tfrac16+\tfrac18)=3.84$, y $A=0.23$.

**Cómo se lee.** Con $\varepsilon=1$, repartir por igual el 89 % del ingreso de hoy valdría tanto como el reparto actual. Con $\varepsilon=2$ bastaría el 77 %.

## Problemas
### Atkinson de dos ingresos
Dos personas ganan 4 y 9. ¿Cuánto vale el índice con épsilon 1?
:::respuesta 0.077 0.001
Correcto.
:::
:::si 0.923
Esa es la parte que se conserva. El índice es lo que falta para 1.
:::
:::si 0.5
Esa es la diferencia en soles, 6.5 menos 6. Falta dividir entre el promedio.
:::
:::pista
La media geométrica de dos números es la raíz de su producto.
:::
:::solución
$\sqrt{4\cdot9}=6$ y el promedio es 6.5. $1-6/6.5=0.077$.
:::
### Ingreso equivalente
El ingreso promedio de una región es 1200 soles y su índice de Atkinson, 0.25. ¿Qué ingreso igual para todos valdría lo mismo, en soles?
:::respuesta 900 soles
Correcto.
:::
:::si 300
Eso es lo que se pierde. Falta restarlo del promedio.
:::
:::pista
Se conserva el 75 %.
:::
:::solución
$1200\,(1-0.25)=900$.
:::
### Dos países en distinto orden
Con épsilon 0.5, el país A es más desigual que B. Con épsilon 2, B es más desigual que A. ¿Qué se informa?
:::opciones
- Las dos cosas, y en qué parte difieren los dos países :: Correcto. Lo más probable es que A tenga ricos más ricos y B, pobres más pobres. Eso es lo que sirve saber.
- El resultado con épsilon 1, que está en medio :: Escogerlo callaría justo lo interesante: que el orden depende del juicio.
- Que el índice está mal calculado :: Es una propiedad del índice. Cada épsilon mira más a una parte.
:::
:::pista
Al subir épsilon, ¿a quiénes se mira más?
:::
:::solución
Un épsilon alto mira a los más pobres. Que B quede peor ahí indica que su grupo más pobre está más lejos del resto.
:::

## Cuándo no vale
- **No hay un épsilon correcto.** Se elige antes de ver los resultados y se muestran dos o tres.
- **Con un ingreso de cero,** desde $\varepsilon=1$ el índice llega a 1 por una sola persona. Muchos ceros de una encuesta son ingresos no declarados.
- **No se parte en "entre" y "dentro" con una suma** como el [[theil]].

## En R
```r
x <- c(2, 4, 6, 8)
1 - exp(mean(log(x))) / mean(x)                      # 0.115, épsilon 1
1 - 1 / mean(1 / x) / mean(x)                        # 0.232, épsilon 2
1 - mean(sqrt(x))^2 / mean(x)                        # 0.056, épsilon 0.5
# Con el diseño de la encuesta: convey::svyatk(~ingreso, disenio, epsilon = 1)
```

## Para el informe
"Con una preocupación moderada por los más pobres (épsilon 1), la desigualdad equivale a perder el 11 % del ingreso. Con una alta (épsilon 2), el 23 %."

## Dónde leerlo
La Oficina del Censo de Estados Unidos lo publica cada año y <a href="https://www.census.gov/topics/income-poverty/income-inequality/about/metrics/atkinson-index.html" target="_blank" rel="noreferrer">lo define en una página</a>. El <a href="https://www.afd.fr/sites/default/files/2026-01/handbook-on-inequality-measurements-updated-version.pdf" target="_blank" rel="noreferrer">manual de la AFD</a> lo compara con los demás índices. Los dos, en inglés.
