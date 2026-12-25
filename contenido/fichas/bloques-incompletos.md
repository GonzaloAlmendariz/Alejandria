---
en: balanced incomplete block design
simbolos: ["g", "r", "λ"]
alias: [bloques incompletos, bloques incompletos balanceados, BIBD, balanced incomplete block design, cada persona prueba solo algunas, no caben todas las versiones]
preguntas: ["Tengo siete versiones y cada persona solo puede probar tres. ¿Cómo las reparto?", "¿Por qué no comparo los promedios de cada versión?"]
respuesta: "Cada persona prueba solo algunas versiones, repartidas para que cada pareja coincida las mismas veces. Las versiones se comparan dentro de cada persona, no con promedios sueltos."
formula: |
  $$\n{1}{\lambda}=\frac{\n{2}{r}(k-1)}{\n{3}{g-1}}$$
  1 arriba | veces que coincide cada pareja
  2 arriba | personas que prueban cada versión
  3 abajo | las otras versiones
  lee | lambda es r por k menos uno, entre g menos uno.
confunde:
  - [bloques, "Allí cada persona o lugar prueba todas las versiones, y los promedios se comparan directo. Aquí no."]
  - [cuestionario-dividido, "Reparte preguntas para acortar la encuesta. No busca comparar una pregunta con otra."]
  - [mejor-peor, "Usa este mismo reparto para armar los grupos de opciones que ve cada persona."]
---
## La idea
Se prueban siete platos y nadie puede probar siete sin cansarse. Con tres es suficiente. ¿A quién le toca cada uno?

**La condición es que cada pareja de platos coincida en la misma cantidad de personas.** Así todas las comparaciones quedan con la misma precisión.

- $g$ | **Las versiones.** | $7$
- $k$ | **Las que prueba cada persona.** | $3$
- $r$ | **Las personas que prueban cada versión.** | $3$
- $\lambda$ | **Las personas en que coincide cada pareja.** | $1$

Cada plato está en $r=3$ personas, junto a otros 2 en cada una: 6 compañías para repartir entre los otros 6 platos. Toca una a cada uno. Con siete personas alcanza:

| Persona | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|:--|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| Platos | 1, 2, 4 | 2, 3, 5 | 3, 4, 6 | 4, 5, 7 | 5, 6, 1 | 6, 7, 2 | 7, 1, 3 |

Si $\lambda$ no sale entero, ese reparto no existe. Si sale entero, puede existir o no. Con más gente se repite el mismo grupo de siete.

## Un ejemplo resuelto
Tres versiones, dos por persona, con notas inventadas:

| Persona | A | B | C |
|:--|--:|--:|--:|
| 1 | 6 | 8 | |
| 2 | 1 | | 5 |
| 3 | | 7 | 9 |
| Promedio | 3.5 | 7.5 | 7 |

**Los promedios dicen que B gana.** A C le tocó la persona 2, que pone notas bajas a todo.

**Dentro de cada persona** se ve otra cosa: B le gana a A por 2, C le gana a A por 4 y C le gana a B por 2.
:::anota
$$C-A=\n{1}{4}\qquad\text{y}\qquad\n{2}{2}+\n{3}{2}=4$$
1 arriba | directo, en la persona 2
2 abajo | $B-A$, en la persona 1
3 arriba | $C-B$, en la persona 3
:::

El camino directo y el que pasa por B coinciden. **C es la mejor,** 2 puntos sobre B. Con datos reales los dos caminos no dan igual, y una regresión los combina.

## Problemas
### Veces que coincide cada pareja
Seis envases, tres por persona, y cada envase lo prueban 5 personas. ¿Cuántas veces coincide cada pareja?
:::respuesta 2 0
Correcto.
:::
:::si 3
Usaste los tres envases de cada persona. Cada uno tiene dos compañeros.
:::
:::si 10
Esas son las compañías que tiene un envase en total. Falta repartirlas entre los otros cinco.
:::
:::pista
$5\cdot2/5$.
:::
:::solución
$\lambda=5\,(3-1)/(6-1)=2$.
:::
### Personas para el reparto
En un reparto de seis envases, tres por persona, cada envase lo prueban 5 personas. ¿Cuántas personas hacen falta?
:::respuesta 10 0
Correcto.
:::
:::si 30
Esas son las pruebas en total. Cada persona hace tres.
:::
:::si 5
Esas prueban un envase. Faltan las que prueban los otros.
:::
:::pista
Cuenta las pruebas de dos maneras.
:::
:::solución
Son $6\cdot5=30$ pruebas. A tres por persona, 10 personas. Para 100 personas se repite diez veces.
:::
### Mayor promedio
En un reparto incompleto, el producto D tiene el mayor promedio simple. ¿Se puede decir que es el preferido?
:::opciones
- Todavía no: falta apartar a las personas :: Correcto. Pudieron tocarle personas que ponen notas altas a todo.
- Sí, si probaron todos la misma cantidad de personas :: Eso no evita que unas personas sean más generosas que otras.
- No, porque un reparto incompleto no permite comparar :: Sí permite, dentro de cada persona.
:::
:::pista
¿A todos los productos los probaron las mismas personas?
:::
:::solución
Se estima con la persona y el producto en la misma regresión. Con mucha gente y reparto al azar, los dos resultados se acercan.
:::

## Cuándo no vale
- **Si todas las versiones caben,** conviene probarlas todas: [[bloques]]. Es más preciso con las mismas pruebas.
- **Si no existe un reparto exacto,** se busca uno casi equilibrado con un programa.
- **El orden también cuenta.** Lo primero que se prueba suele puntuar distinto, y se sortea por persona.
- **Con muchas más personas que versiones** se puede sortear qué le toca a cada una y dejar que el azar equilibre.

## En R
```r
d <- data.frame(persona = factor(c(1,1, 2,2, 3,3)), v = factor(c("A","B", "A","C", "B","C")),
                y = c(6,8, 1,5, 7,9))
tapply(d$y, d$v, mean)                  # 3.5 7.5 7.0
coef(lm(y ~ persona + v, d))[c("vB", "vC")]     # 2 y 4 sobre A
```

## Para el informe
"Cada participante probó tres de los siete platos, repartidos de modo que cada pareja coincidiera las mismas veces. Las diferencias se estimaron dentro de cada participante."

## Dónde leerlo
El libro de <a href="https://people.math.ethz.ch/~meier/teaching/anova/incomplete-block-designs.html" target="_blank" rel="noreferrer">Lukas Meier</a> da la condición y analiza una degustación de cuatro recetas. En inglés.
