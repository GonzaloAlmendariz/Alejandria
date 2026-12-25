---
en: mixed methods, nested analysis, joint display
simbolos: ["e_i", "Ŷ_i"]
alias: [métodos mixtos, diseño mixto, cualitativo y cuantitativo, integración de métodos, diseño secuencial, diseño convergente, análisis anidado, joint display, mixed methods]
preguntas: ["¿Cómo uno encuestas y entrevistas?", "¿Qué va primero, lo cualitativo o la encuesta?", "¿Qué hago si no coinciden?"]
respuesta: "Es un estudio que usa números y relatos para la misma pregunta y dice, desde el diseño, en qué momento uno alimenta al otro."
formula: |
  $$\n{1}{e_i}=\n{2}{Y_i}-\n{3}{\hat Y_i}$$
  1 abajo | cuánto se aparta: por aquí se eligen los casos
  2 arriba | lo que pasó en la comunidad
  3 abajo | lo que se esperaba por sus características
  lee | lo que pasó en cada lugar, menos lo que se esperaba en un lugar como ese.
figura: metodos-mixtos
confunde:
  - [residuos, "**\"Hicimos una encuesta y además entrevistas: es un estudio mixto.\"** Es falso si cada parte va en su capítulo y ninguna cambió a la otra. Lo mixto está en la unión. El residuo de una regresión es una manera de unirlas: dice qué lugares visitar."]
---
## La idea
Un número dice cuánto y dónde. Un relato dice cómo y por qué. Hay tres maneras de juntarlos:

| Diseño | Orden | Sirve para |
|:--|:--|:--|
| **Exploratorio** | Entrevistas y después encuesta | Saber qué preguntar y con qué palabras |
| **Explicativo** | Encuesta y después entrevistas | Entender un resultado raro o importante |
| **Convergente** | Las dos a la vez | Mirar lo mismo desde dos lados |

**La unión se planea.** Puede estar en quiénes se entrevista (salen de la encuesta), en qué se pregunta (sale de las entrevistas) o en una tabla que pone los dos resultados lado a lado.

**Cuando se juntan** pasan tres cosas:

- **Coinciden.** Aumenta la confianza, si cada parte pudo haber dicho lo contrario.
- **Se completan.** Cada una responde una parte distinta.
- **Se contradicen.** Primero se revisa si hablan de la misma gente, el mismo tiempo y la misma pregunta. Si la contradicción sigue, se informa. Suele ser lo más útil del estudio.

## Un ejemplo resuelto
Son datos inventados. En 24 comunidades se midió qué parte de los niños tiene sus vacunas al día. Una [[recta|recta]] con la distancia al centro de salud predice 88 % al lado del centro y 6 puntos menos por cada hora de camino.

La comunidad A está a 3 horas y tiene 88 %:
:::anota
$$e_A=88-\n{1}{(88-6\cdot3)}=88-70=\n{2}{18}$$
1 abajo | lo que se espera a tres horas
2 arriba | mucho mejor que sus parecidas
:::
**Qué se visita.** A, que está muy por encima de lo esperado. Otra comunidad a 3 horas que está muy por debajo. Y una cerca de la recta, para saber qué es lo común. En A, las entrevistas cuentan que una promotora avisa casa por casa el día de la campaña. En las demás nadie avisa.

**La tabla conjunta:**

| Encuesta | Entrevistas | Lectura |
|:--|:--|:--|
| Baja 6 puntos por hora | "Perdemos el día entero en ir" | Se completan |
| A está 18 por encima | Aviso casa por casa | Una explicación para probar en otros lugares |

## Problemas
### Lugar inesperado
Una recta predice la asistencia de una escuela con $\hat Y=60+0.5X$, donde $X$ es el porcentaje de docentes con contrato estable. Una escuela tiene $X=40$ y asistencia de 68. ¿Cuánto vale su residuo?
:::respuesta -12
Correcto. Va peor que otras escuelas con los mismos contratos. Es una buena candidata para visitar.
:::
:::si 12
El tamaño está bien y el signo no. Es lo que pasó menos lo que se esperaba.
:::
:::si 8
Restaste 60. Ese es el valor esperado cuando ningún docente tiene contrato estable.
:::
:::pista
Con $X=40$, ¿qué asistencia se esperaba?
:::
:::solución
$$68-(60+0.5\cdot40)=68-80=-12$$
:::
### Resultados que se contradicen
En la encuesta, el 85 % está satisfecho con un comedor. En las entrevistas casi todos se quejan de la comida. ¿Qué haces primero?
:::opciones
- Revisar a quién y qué se preguntó en cada una :: Correcto. Quizá la encuesta preguntó por el servicio en general, o la aplicó gente del comedor. Con eso se sabe si de verdad se contradicen.
- Quedarte con la encuesta, que tiene más gente :: Más gente no arregla una pregunta que se entendió de otra manera, ni el miedo a perder el servicio.
- Quedarte con las entrevistas, que son más profundas :: Puede que los entrevistados se eligieran entre quienes tenían quejas.
:::
:::pista
¿Hablan de lo mismo y con la misma gente?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Un residuo grande también puede ser un error.** Antes de viajar, revisa el dato de ese lugar.
- **Lo que encuentras en un caso raro** es una idea. Se comprueba en otros lugares, o con una variable nueva en la encuesta.
- **Que coincidan prueba poco si comparten un problema.** Si las dos partes dejaron fuera a quienes abandonaron el programa, las dos se equivocan igual.
- **Cuesta más.** Dos equipos, dos permisos y tiempo entre una parte y la otra. Si la primera termina tarde, la segunda sale con lo que ya se sabía.

## En R
```r
dist <- c(1, 2, 3, 3, 4, 5); vac <- c(83, 75, 88, 55, 63, 60)     # seis de las 24
esperado <- 88 - 6 * dist
e <- vac - esperado
rbind(esperado, e)                 # la tercera se aparta 18 y la cuarta, -15
order(-abs(e))[1:2]                # 3 4: las primeras en visitar
which.min(abs(e))                  # 1 (empata con otra a un punto): una típica
```

## Para el informe
:::anota
"Se visitaron {1:las dos comunidades que más se apartaron de lo esperado y una típica}. {2:Las entrevistas sugieren que el aviso casa por casa explica la diferencia}; habría que comprobarlo en otras."
1 arriba | la encuesta eligió los casos
2 abajo | lo que agregó la otra parte
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4097839" target="_blank" rel="noreferrer">Fetters, Curry y Creswell (2013)</a>, abierto y en inglés. Explica los diseños, las maneras de unir y qué hacer cuando no coinciden.
- <a href="https://eprints.lse.ac.uk/107930/1/0049124120986206.pdf" target="_blank" rel="noreferrer">Hertog (2021)</a>, abierto. Discute qué casos conviene visitar después de una regresión y recomienda comparar parejas.
