---
en: acquiescence bias
simbolos: [a, "P₊", "P₋"]
alias: [aquiescencia, decir que sí, sesgo de asentimiento, acquiescence, yea-saying, de acuerdo o en desacuerdo, preguntas invertidas, ítems invertidos, estilo de respuesta]
preguntas: ["¿Por qué tanta gente dice que está de acuerdo?", "¿Para qué sirven las preguntas invertidas?"]
respuesta: "Es la tendencia a decir que sí sin importar qué se afirma. Se mide preguntando a la mitad por la frase y a la otra mitad por su contraria."
formula: |
  $$\n{1}{\hat a}=\n{2}{P_+}+\n{3}{P_-}-1\qquad\n{4}{\hat\theta}=\frac{P_+-\hat a}{1-\hat a}$$
  1 arriba | la parte que dice que sí a todo
  2 abajo | de acuerdo con la frase
  3 arriba | de acuerdo con la frase contraria
  4 abajo | lo que piensan los demás
  lee | si los dos porcentajes suman más de cien, lo que sobra es gente que dijo que sí a todo.
figura: aquiescencia
confunde:
  - [sensible, "**\"Si el 64 % está de acuerdo, es la opinión de la mayoría.\"** Es falso si muchos también estarían de acuerdo con lo contrario. En un tema delicado la gente oculta algo que sabe. En la aquiescencia no oculta nada: contesta sin decidir."]
---
## La idea
Lees una frase y preguntas "¿está de acuerdo?". Una parte de la gente dice que sí por cortesía, por cansancio o porque la pregunta es difícil. Diría que sí también a la frase contraria.

**Para medirlo se sortean dos versiones.** A una mitad le toca "La posta atiende bien" y a la otra, "La posta atiende mal". Si nadie dijera que sí por costumbre y todos tuvieran opinión, los dos porcentajes de acuerdo sumarían 100.

Llama $a$ a la parte que siempre dice que sí y $\theta$ a lo que piensa el resto. Entonces
:::anota
$$P_+=\n{1}{a}+(1-a)\,\n{2}{\theta}\qquad P_-=a+(1-a)(\n{3}{1-\theta})$$
1 arriba | dicen que sí a las dos
2 abajo | a los demás les convence la frase
3 arriba | o les convence la contraria
:::
Al sumarlos, $\theta$ desaparece y queda $P_++P_-=1+a$.

**Es frecuente.** Una revisión de ocho estudios encontró, en promedio, 14 % más de acuerdo con este formato que con una pregunta que obliga a elegir entre las dos posiciones. Es mayor entre quienes tienen menos escolaridad, y por eso puede inventar diferencias entre grupos.

## Un ejemplo resuelto
De quienes oyeron "La posta atiende bien", 64 % está de acuerdo. De quienes oyeron "La posta atiende mal", 52 %.

:::anota
$$\hat a=\n{1}{0.64+0.52}-1=\n{2}{0.16}$$
1 arriba | suman más de 1
2 abajo | uno de cada seis dice que sí a todo
:::
:::anota
$$\hat\theta=\frac{\n{1}{0.64-0.16}}{\n{2}{1-0.16}}=\frac{0.48}{0.84}=\n{3}{57\,\%}$$
1 arriba | los que sí lo piensan
2 abajo | los que decidieron su respuesta
3 arriba | menos que el 64 % que se habría publicado
:::

**Mejor evitarlo que corregirlo.** "¿Cómo atiende la posta: muy bien, bien, mal o muy mal?" no tiene un "sí" al cual acogerse.

## Problemas
### Parte que dice que sí a todo
"El trámite es fácil" recibe 70 % de acuerdo. En la otra mitad, sorteada, "El trámite es difícil" recibe 45 %. ¿Qué porcentaje dice que sí a cualquiera de las dos?
:::respuesta 15 %
Correcto.
:::
:::si 25
Esa es la diferencia entre los dos porcentajes. Lo que importa es cuánto pasan de 100 al sumarse.
:::
:::pista
Si nadie dijera que sí por costumbre, ¿cuánto sumarían los dos?
:::
:::solución
$$0.70+0.45-1=0.15$$
:::
### Opinión sin la costumbre de asentir
Una frase recibe 70 % de acuerdo y 15 % de la gente dice que sí a cualquier frase. Entre los demás, ¿qué porcentaje está de acuerdo?
:::respuesta 64.7 0.4 %
Correcto.
:::
:::si 55
Restaste a quienes asienten siempre. Falta dividir entre los que quedan, que son 85 de cada 100.
:::
:::pista
De cada 100 personas, 15 asienten siempre. ¿Cuántas de las otras 85 están de acuerdo?
:::
:::solución
:::anota
$$\frac{\n{1}{70-15}}{\n{2}{100-15}}=0.647$$
1 arriba | de acuerdo de verdad
2 abajo | los que decidieron
:::
:::
### Índice con frases en un solo sentido
Un índice de confianza suma ocho frases, todas favorables a las instituciones. Los de primaria salen con más confianza que los universitarios. ¿Qué se debe revisar primero?
:::opciones
- Si los de primaria asienten más a cualquier frase :: Correcto. Con las ocho en el mismo sentido, asentir y confiar dan el mismo puntaje.
- Si faltan más frases favorables :: Agregar más en el mismo sentido aumenta la confusión.
- Si la muestra es pequeña :: El tamaño da más o menos ruido. Aquí la diferencia puede ser un sesgo.
:::
:::pista
¿Qué puntaje saca alguien que dice que sí a todo?
:::
:::solución
La primera. Con cuatro frases favorables y cuatro contrarias, quien asiente siempre queda en el medio.
:::

## Cuándo no vale
- **La frase contraria tiene que serlo de verdad.** "Atiende mal" no es lo contrario exacto de "atiende bien", porque se puede pensar que atiende regular. Entonces los dos porcentajes suman menos.
- **La fórmula supone que todos contestan** y que nadie dice siempre que no. Si hay "no sabe", se trabaja con las tres respuestas.
- **Las frases con "no" confunden.** "La posta no atiende bien" agrega errores de comprensión. Es mejor una frase contraria sin negación.
- **En cada mitad hay error de muestreo.** La $\hat a$ junta el de las dos, y con 300 personas por versión su margen es de unos 8 puntos.

## En R
```r
mas <- .64; menos <- .52; n <- 300                 # personas por versión
a <- mas + menos - 1
c(asiente = a, opina = (mas - a) / (1 - a))        # 0.16 0.571
1.96 * sqrt(mas * (1 - mas) / n + menos * (1 - menos) / n)   # 0.078
```

## Para el informe
:::anota
"Cada frase se presentó en {1:dos versiones contrarias, asignadas por sorteo}. El 16 % asiente a ambas. {2:Descontado ese grupo, el 57 % opina que la posta atiende bien.}"
1 arriba | así se puede medir
2 abajo | la cifra que se interpreta
:::

## Dónde leerlo
- @lohr(1.5) trata el diseño del cuestionario.
- El promedio de 14 % es de la revisión de Krosnick y Presser en el <a href="https://web.stanford.edu/dept/communication/faculty/krosnick/docs/2009/2009_handbook_krosnick.pdf" target="_blank" rel="noreferrer">Handbook of Survey Research</a>. <a href="https://www.cambridge.org/core/services/aop-cambridge-core/content/view/36461392CC22A6AC6813767D64490A64/S1047198722000286a.pdf/acquiescence-bias-inflates-estimates-of-conspiratorial-beliefs-and-political-misperceptions.pdf" target="_blank" rel="noreferrer">Hill y Roberts (2023)</a> sortearon 53 frases con su contraria en Estados Unidos y China: en 52 la versión afirmativa tuvo más acuerdo. Los dos textos están en inglés.
