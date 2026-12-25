---
en: extreme value distribution, Gumbel, annual maxima
simbolos: []
alias: [valores extremos, extreme value theory, Gumbel, distribución de Gumbel, máximos anuales, lluvia máxima, demanda máxima, caudal de diseño]
preguntas: ["¿Qué tan alta puede ser la peor lluvia en 50 años?", "¿Para cuánta gente dimensiono el día más cargado?"]
respuesta: "El mayor valor de cada año sigue una forma inclinada hacia arriba. Con su promedio y su desviación se calcula el nivel que se pasa una vez cada tantos años."
formula: |
  $$\n{1}{80}+\n{2}{2.59}\cdot\n{3}{20}=132$$
  1 arriba | promedio de los máximos de cada año
  2 abajo | el factor para 50 años
  3 arriba | desviación de esos máximos
  lee | ochenta, más dos punto cincuenta y nueve por veinte, son ciento treinta y dos milímetros.
figura: maximos-anuales
calculadora: maximos-anuales
confunde:
  - [normal, "La campana describe los días comunes. Para el peor día del año se queda corta, y ahí el error es caro."]
  - [cola-larga, "Con una cola larga no hay un factor fijo: el máximo puede ser muchas veces el anterior."]
---
## La idea
Para un canal no importa la lluvia promedio. Importa la peor. Lo mismo para el día con más pacientes o la hora con más llamadas.

**Se guarda un solo dato por año: el máximo.** Esos máximos tienen una forma conocida, la de **Gumbel**, cuando los días vienen de una campana o de algo parecido. Es inclinada: baja rápido hacia la izquierda y despacio hacia la derecha.

El nivel que se pasa una vez cada $T$ años sale del promedio y la desviación de los máximos:
:::anota
$$x_T=\n{1}{\bar x}+\n{2}{K_T}\cdot s$$
1 arriba | promedio de los máximos anuales
2 abajo | depende solo de $T$
:::

| $T$, en años | 2 | 10 | 50 | 100 |
|:--|--:|--:|--:|--:|
| $K_T$ | -0.16 | 1.30 | 2.59 | 3.14 |

El de dos años es menor que el promedio, porque unos pocos años enormes lo suben.

## Un ejemplo resuelto
En una estación, la lluvia más fuerte de cada año promedia 80 milímetros, con una desviación de 20. Son datos inventados. ¿Para cuánto se diseña un canal con un periodo de 50 años?

| Forma supuesta | Nivel de 50 años |
|:--|--:|
| Campana | 121 mm |
| Gumbel | 132 mm |

:::anota
$$80+\n{1}{2.59}\cdot20=\n{2}{132}$$
1 arriba | con la campana sería 2.05
2 abajo | 11 milímetros más
:::

Con el canal hecho para 121, la crecida llega cada 25 años, no cada 50. **El error está en la cola,** donde casi no hay datos que avisen.

**Sirve para servicios.** Si el día más cargado de cada mes promedia 90 pacientes con desviación de 10, uno de cada diez meses tendrá un día de más de 103.

## Problemas
### Un nivel de diez años
Los máximos anuales promedian 60, con desviación de 10. El factor para 10 años es 1.305. ¿Qué nivel se pasa una vez cada 10 años?
:::respuesta 73.05 0.1
Correcto.
:::
:::si 72.8
Usaste 1.28, que es el de la campana. En 10 años casi no se nota la diferencia.
:::
:::pista
$60+1.305\cdot10$.
:::
:::solución
$60+13.05=73.05$.
:::
### Cien años
Los máximos promedian 50, con desviación de 15. El factor para 100 años es 3.14. ¿Cuál es el nivel de 100 años?
:::respuesta 97.1 0.2
Correcto.
:::
:::si 84.9
Usaste 2.33, el de la campana. Aquí la diferencia ya es de 12.
:::
:::si 65
Sumaste una sola desviación.
:::
:::pista
$50+3.14\cdot15$.
:::
:::solución
$50+47.1=97.1$.
:::
### Doce años de datos
Con 12 máximos anuales se pide el nivel de 100 años. ¿Qué se entrega?
:::opciones
- El nivel con su margen, que será muy ancho, y la advertencia de que es una extrapolación :: Correcto. Con 12 años no se ha visto casi nada de lo que se quiere predecir.
- El máximo de los 12 años :: Ese se pasa, más o menos, una vez cada 13 años.
- El nivel con un decimal, porque la fórmula es exacta :: La fórmula es exacta. El promedio y la desviación de 12 datos, no.
:::
:::pista
¿Cuántos años de cien se han observado?
:::
:::solución
Ayuda juntar estaciones vecinas con lluvias parecidas, o revisar marcas de crecidas antiguas. Y diseñar con un margen de seguridad.
:::

## Cuándo no vale
- **Si los días tienen cola larga,** los máximos crecen más rápido que con Gumbel. Hay otra forma, con un número más, que lo permite.
- **Si el máximo tiene tope,** como un aforo, tampoco.
- **Si el clima cambia,** los máximos viejos ya no describen los de ahora.
- **Un solo dato por año desperdicia información.** También se usan todos los valores que pasan de un nivel alto.

## En R
```r
K <- function(t) -sqrt(6) / pi * (0.5772 + log(-log(1 - 1 / t)))
round(K(c(2, 10, 50, 100)), 2)                 # -0.16 1.30 2.59 3.14
round(c(80 + 20 * qnorm(0.98), 80 + 20 * K(50)), 1)   # 121.1 131.8
g <- 20 * sqrt(6) / pi; m <- 80 - 0.5772 * g
round(1 / (1 - exp(-exp(-(121.1 - m) / g))))   # 25: cada cuantos anos se pasa 121
```

## Para el informe
"Con 40 años de registro, la lluvia que se supera en promedio una vez cada 50 años es de 132 milímetros. La estimación supone que las lluvias extremas seguirán el patrón observado."

## Dónde leerlo
Un <a href="https://web.ics.purdue.edu/%7Evmerwade/education/rwater/mod7.pdf" target="_blank" rel="noreferrer">módulo de la universidad de Purdue</a> hace la cuenta completa en R con los caudales de un río. En inglés.
