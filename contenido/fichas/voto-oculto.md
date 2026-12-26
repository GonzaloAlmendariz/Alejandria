---
en: shy voter hypothesis, hidden vote
simbolos: []
alias: [voto escondido, voto vergonzante, no dicen por quién votan, votante tímido, shy voter, social desirability in polls]
preguntas: ["¿Existe el voto oculto?", "¿Cómo se prueba que la gente esconde su voto?"]
respuesta: "Es el de quien apoya a alguien y no se lo dice al encuestador. Se busca comparando la pregunta directa con una que protege la respuesta."
formula: |
  $$z=\frac{\n{1}{\hat\ell-\hat d}}{\n{2}{\sqrt{e_\ell^2+e_d^2}}}$$
  1 arriba | con protección menos sin ella
  2 abajo | error de las dos juntas
  lee | la diferencia entre las dos maneras de preguntar, entre su error estándar.
figura: voto-oculto
confunde:
  - [lista-directa, "**\"La encuesta falló, había voto oculto.\"** Es falso como prueba: pudo fallar por a quién encontró. En la otra ficha se combinan las dos preguntas para tener una cifra mejor. Aquí se usan para ver si alguien esconde algo."]
---
## La idea
Cuando una encuesta falla, la explicación más repetida es que "la gente no quiso decir". **Es una hipótesis, y se puede poner a prueba.** Estas son cuatro maneras:

| Si hubiera voto oculto... | Se compara |
|:--|:--|
| Saldría más apoyo sin encuestador | Por internet o con cédula, contra entrevista |
| Saldría más con una pregunta protegida | [[sensible|Lista]] contra pregunta directa |
| Fallaría solo con esa opción | Con otras del mismo partido |
| Habría más "no responde" donde es fuerte | Por zonas |

**Un caso muy estudiado.** En 2016, en Estados Unidos, se habló de votantes que ocultaban su apoyo a Donald Trump. Un estudio con 5290 personas midió el apoyo de las dos maneras:

- directa: 32.5 %
- con lista: 29.6 %

**Con protección salió menos, no más,** y la diferencia cabía en el azar: 2.9 puntos, con un error estándar de 3.4.

La asociación de encuestadores revisó además las otras señales, y casi ninguna apuntó a voto oculto. Encontró explicaciones más simples: gente que decidió al final, y muestras con demasiados universitarios.

**Eso fue ahí.** En un lugar con miedo o con un candidato muy mal visto puede ser distinto. Por eso se mide.

## Un ejemplo resuelto
Son datos inventados. A 1000 personas se les pregunta de forma directa y el 30 % apoya a C, con error estándar de 1.5 puntos. A otras se les pregunta con lista y sale 36 %, con error de 4.

:::anota
$$\frac{\n{1}{36-30}}{\n{2}{\sqrt{4^2+1.5^2}}}=\frac6{4.27}=1.4$$
1 arriba | seis puntos más con la lista
2 abajo | la lista tiene mucho error
:::
**Podría haber voto oculto y también podría ser azar.** Para afirmarlo, la división tendría que pasar de 1.96.

**La lista es cara.** Para bajar su error de 4 a 2 puntos hace falta cuatro veces más gente. Conviene decidirlo antes, porque con una muestra chica casi seguro se termina en "no se sabe".

## Problemas
### Diferencia entre preguntas
Con pregunta directa, 24 %, error 2. Con lista, 35 %, error 4. ¿Cuánto da la diferencia dividida entre su error?
:::respuesta 2.46 0.02
Correcto. Pasa de 1.96: hay señales de que se esconde.
:::
:::si 1.83
Sumaste los errores. Se suman sus cuadrados y se saca la raíz.
:::
:::si 11
Falta dividir entre el error.
:::
:::pista
$11/\sqrt{4+16}$.
:::
:::solución
$$\frac{11}{\sqrt{20}}=2.46$$
:::
### Tamaño para la lista
Una lista con 1200 personas da un error de 4 puntos. ¿Cuántas personas hacen falta para que sea de 2?
:::respuesta 4800
Correcto.
:::
:::si 2400
El error baja con la raíz del tamaño: con el doble de gente queda en 2.8.
:::
:::si 600
Con menos gente el error sube.
:::
:::pista
La mitad del error, cuatro veces la muestra.
:::
:::solución
$$1200\cdot\left(\frac42\right)^2=4800$$
:::
### Encuesta que falló
La encuesta dio 40 % a D y sacó 47 %. Fue con cédula secreta y por internet a la vez, con el mismo resultado en las dos. ¿Qué es lo más probable?
:::opciones
- Que la muestra no encontró a parte de sus votantes, o que decidieron tarde :: Correcto. Si la escondieran, con la cédula secreta habría salido más.
- Que hubo voto oculto, porque la diferencia es grande :: El tamaño del error no dice su causa.
- Que fue azar :: Siete puntos es mucho más que el azar de una muestra de mil.
:::
:::pista
¿Dónde se habría notado el voto escondido?
:::
:::solución
La primera. Se revisa a quién le faltó a la muestra y cuándo decidió la gente.
:::

## Cuándo no vale
- **La lista se responde mal.** Si alguien no la entiende, los errores suben la cifra. Está en [[lista-directa|lista y pregunta directa]].
- **También se puede ocultar hacia el otro lado:** decir que se apoya a quien todos dicen apoyar.
- **La persona no lo sabe.** Quien no decidió no está escondiendo nada.

## En R
```r
z <- function(l, el, d, ed) (l - d) / sqrt(el^2 + ed^2)
round(c(z(36, 4, 30, 1.5), z(35, 4, 24, 2)), 2)                # 1.40 y 2.46
round(-2.9 / 3.4, 2)                                           # -0.85, el estudio de 2016
```

## Para el informe
:::anota
"{1:Con pregunta protegida, el apoyo fue 6 puntos mayor}. {2:La diferencia cabe en el azar}. {3:No se corrige la cifra directa por voto oculto}."
1 arriba | lo que se vio
2 abajo | lo que vale
3 abajo | la decisión
:::

## Dónde leerlo
- <a href="https://alexandercoppock.com/coppock_2017a.pdf" target="_blank" rel="noreferrer">Coppock, votantes tímidos y encuestas de 2016, 2017</a>, abierto, en inglés. El experimento con lista.
- <a href="https://aapor.org/wp-content/uploads/2023/01/AAPOR-2016-Election-Polling-Report.pdf" target="_blank" rel="noreferrer">AAPOR, evaluación de las encuestas de 2016</a>, abierto, en inglés. Todas las pruebas, una por una.
