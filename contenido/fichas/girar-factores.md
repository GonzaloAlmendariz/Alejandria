---
en: factor rotation
simbolos: ["θ"]
alias: [rotación de factores, rotación factorial, factor rotation, varimax, oblimin, promax, rotación oblicua, rotación ortogonal, estructura simple]
preguntas: ["¿Para qué se rotan los factores?", "¿Uso varimax u oblimin?"]
respuesta: "Girar los factores no cambia lo que explican: es mirar los mismos puntos con otros ejes. Se busca el giro donde cada pregunta cargue en un solo factor."
formula: |
  $$\n{1}{0.49^2+0.64^2}=\n{2}{0.8^2+0.1^2}$$
  1 arriba | antes de girar, carga en los dos
  2 abajo | después, casi solo en uno
  lee | la suma de los cuadrados es la misma antes y después.
figura: girar-factores
confunde:
  - [factorial, "Esa ficha explica de dónde salen las cargas. Esta, por qué hay infinitas versiones igual de correctas y cómo se elige una."]
  - [cuantos-factores, "**\"Si giro, explico más.\"** El total explicado no cambia. Lo que cambia es cómo se reparte entre los factores."]
---
## La idea
El programa entrega dos factores y las cuatro preguntas cargan en los dos. No se entiende nada. **El cálculo eligió los ejes por comodidad matemática,** no para que se lean.

Cada pregunta es un punto: su carga en el primer factor y su carga en el segundo. **Girar los ejes no mueve los puntos.** Las correlaciones que el modelo predice son las mismas, y ninguna prueba con los datos puede decir qué giro es el verdadero.

Se busca el giro con **estructura simple**: cada pregunta alta en un factor y cerca de cero en los demás.

| Giro | Los factores | Cuándo |
|:--|:--|:--|
| Varimax | quedan sin relación entre sí | casi nunca es realista en opiniones |
| Oblimin, promax | pueden estar relacionados | lo usual en ciencias sociales |

**Confianza en el alcalde y confianza en el gobernador van juntas.** Obligarlas a no tener relación ensucia las cargas. Con un giro oblicuo se informa además la correlación entre los factores. Si sale cerca de cero, el resultado es casi el de varimax, así que no se pierde nada.

## Un ejemplo resuelto
Cuatro preguntas, dos de confianza en el Estado y dos de confianza en los vecinos. Son datos inventados. Los ejes se giran 45 grados:

| Pregunta | Factor 1 | Factor 2 | Girado 1 | Girado 2 |
|:--|--:|--:|--:|--:|
| Alcalde | 0.49 | 0.64 | 0.80 | 0.10 |
| Policía | 0.49 | 0.49 | 0.70 | 0.00 |
| Vecinos | −0.49 | 0.64 | 0.10 | 0.80 |
| Barrio | −0.49 | 0.49 | 0.00 | 0.70 |

:::anota
$$\n{1}{\frac{0.495+0.636}{\sqrt2}}=0.80$$
1 arriba | la nueva carga del alcalde en el primer eje
:::

**Antes** parecía haber un factor general y otro difícil de nombrar. **Después** se leen solos: Estado y vecinos.

**Lo que no cambió.** La comunalidad del alcalde es $0.65$ en los dos casos. La correlación que se predice entre alcalde y policía es 0.56 en los dos casos.

## Problemas
### Comunalidad después del giro
Antes de girar con ejes en ángulo recto, una pregunta carga 0.6 y 0.3. Después, su carga en el primer factor es 0.65. ¿Cuánto vale su comunalidad después?
:::respuesta 0.45 0.003
Correcto. No cambia con el giro.
:::
:::si 0.42
Esa es solo la parte del primer factor.
:::
:::si 0.9
Se suman los cuadrados, no las cargas.
:::
:::pista
Se calcula con las cargas de antes.
:::
:::solución
$0.36+0.09=0.45$. La segunda carga queda en 0.17, porque $0.65^2+0.17^2=0.45$.
:::
### Correlación que predice el modelo
Con ejes en ángulo recto, una pregunta carga 0.8 y 0.1, y otra 0.7 y 0.2. ¿Qué correlación predice el modelo?
:::respuesta 0.58 0.003
Correcto.
:::
:::si 0.56
Falta la parte del segundo factor: $0.1\cdot0.2$.
:::
:::si 1.8
Las cargas se multiplican por factor y después se suman.
:::
:::pista
$0.8\cdot0.7+0.1\cdot0.2$.
:::
:::solución
$0.56+0.02=0.58$.
:::
### Factores relacionados
Con oblimin, la correlación entre los dos factores es 0.85. ¿Qué sugiere?
:::opciones
- Que quizá son un solo factor :: Correcto. Se compara con la solución de uno.
- Que hay que usar varimax para separarlos :: El giro no crea una diferencia que los datos no tienen.
- Que el análisis falló :: Funcionó, y muestra que los dos temas casi no se distinguen.
:::
:::pista
¿Qué dirías de dos preguntas con correlación de 0.85?
:::
:::solución
Se revisa el número de factores: [[cuantos-factores]].
:::

## Cuándo no vale
- **Con un solo factor** no hay nada que girar.
- **Probar giros hasta que salga el que gusta** es escoger el resultado. Se decide antes y se informa.
- **Los componentes principales** se pueden girar, y dejan de ser los que más varianza explican.
- **Una pregunta que carga en los dos factores con todos los giros** mide dos cosas. Se reescribe o se quita.

## En R
```r
giro <- function(a) matrix(c(cos(a), sin(a), -sin(a), cos(a)), 2)
simple <- rbind(c(0.8, 0.1), c(0.7, 0), c(0.1, 0.8), c(0, 0.7))
L <- simple %*% giro(-pi / 4); round(L, 2)      # cargas antes de girar
G <- varimax(L %*% giro(0.1))$loadings          # justo a 45 grados se traba: se mueve un poco antes
round(unclass(G), 2)                            # casi las del ejemplo
rowSums(L^2); rowSums(G^2)                      # 0.65 0.49 0.65 0.49 en los dos
# psych::fa(base, nfactors = 2, rotate = "oblimin")
```

## Para el informe
"Se usó un giro oblicuo (oblimin), que permite que los factores estén relacionados. La confianza en el Estado y en los vecinos tienen una correlación de 0.35."

## Dónde leerlo
Rogers explica <a href="https://www.redalyc.org/journal/840/84072128005/html/" target="_blank" rel="noreferrer">por qué recomienda un giro oblicuo por defecto</a> y pide una razón teórica para usar varimax. En inglés, acceso abierto.
