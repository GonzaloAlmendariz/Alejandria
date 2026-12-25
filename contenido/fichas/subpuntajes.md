---
en: added value of subscores
simbolos: []
alias: [subpuntajes, subscores, puntaje por tema, resultados por competencia, puntajes parciales, PRMSE, valor agregado de un subpuntaje, informe por áreas]
preguntas: ["¿Informo también el puntaje de cada tema?", "El alumno salió bajo en fracciones. ¿Es verdad?"]
respuesta: "Un puntaje por tema solo vale la pena si predice lo que se sabe de ese tema mejor que el puntaje total. Con pocas preguntas y temas parecidos, casi nunca lo hace."
figura: subpuntajes
confunde:
  - [fiabilidad, "Un subpuntaje puede ser fiable y aun así repetir lo que dice el total."]
  - [validez, "Que el tema exista en el programa no garantiza que la prueba lo mida por separado."]
---
## La idea
Los colegios piden resultados por tema: fracciones, geometría, medidas. Con 40 preguntas y cuatro temas, cada uno tiene diez. Dos cosas lo complican:

- **Diez preguntas miden mal.** El resultado de un tema tiene mucho más error que el total.
- **Los temas se parecen.** Quien sabe fracciones suele saber geometría. El total, con cuarenta preguntas, ya dice bastante sobre las fracciones.

**La regla es comparar.** ¿Qué predice mejor lo que el alumno sabe de fracciones: sus diez preguntas de fracciones, o las cuarenta? Si ganan las cuarenta, el subpuntaje resta información aunque parezca un detalle útil.

Para $k$ temas del mismo tamaño, con fiabilidad $r$ cada uno y correlación $c$ entre lo que se sabe de un tema y otro:
:::anota
$$\text{subpuntaje: }\n{1}{r}\qquad\text{total: }\n{2}{\frac{r\,\bigl(1+(k-1)c\bigr)^2}{k\,\bigl(1+(k-1)c\,r\bigr)}}$$
1 arriba | lo que predice de su propio tema
2 abajo | lo que predice el total de ese mismo tema
:::
Son partes de la varianza que se explican. Se informa el subpuntaje si la primera es mayor.

## Un ejemplo resuelto
Cuatro temas de diez preguntas. Cada uno tiene una fiabilidad de 0.6 y los temas se correlacionan 0.9. Son datos inventados.
:::anota
$$\frac{0.6\cdot\n{1}{3.7}^2}{4\cdot\n{2}{2.62}}=0.78$$
1 arriba | $1+3\cdot0.9$
2 abajo | $1+3\cdot0.9\cdot0.6$
:::

El total predice 78 % de lo que se sabe de fracciones, y el puntaje de fracciones, 60 %. **No conviene informar por tema.**

**Con pruebas más largas y temas más distintos** cambia. Con fiabilidad de 0.85 y correlación de 0.7, el total predice 73 % y el subpuntaje, 85 %. Ahí sí.

## Problemas
### Dos secciones de una prueba
Una prueba tiene dos secciones iguales de largo, cada una con fiabilidad de 0.7. La correlación entre lo que miden es 0.9. ¿Qué parte de lo que se sabe de una sección predice el total?
:::respuesta 0.775 0.006
Correcto. Más que el 0.7 de la propia sección.
:::
:::si 0.7
Eso predice la sección sola.
:::
:::pista
Arriba, $0.7\cdot1.9^2$. Abajo, $2\cdot(1+0.63)$.
:::
:::solución
$0.7\cdot3.61/3.26=0.775$. No conviene informar las secciones por separado.
:::
### Error de un tema corto
Un tema tiene diez preguntas, una desviación de 2 aciertos y una fiabilidad de 0.5. ¿Cuál es su error de medición?
:::respuesta 1.41 0.01 aciertos
Correcto.
:::
:::si 1
Falta la raíz de $1-0.5$.
:::
:::pista
$2\sqrt{1-0.5}$.
:::
:::solución
$2\cdot0.707=1.41$. Un alumno que sacó 5 de 10 puede saber para un 3 o para un 8.
:::
### Pedido de un cliente
Una red de colegios quiere el puntaje de cada alumno en doce competencias, con una prueba de 48 preguntas. ¿Qué se le propone?
:::opciones
- El puntaje total por alumno, y las competencias solo como promedio de cada colegio :: Correcto. En el promedio de cien alumnos, el error de cada uno casi desaparece.
- Las doce por alumno, con una nota al pie sobre el error :: Cuatro preguntas por competencia no miden a nadie. La nota no lo arregla.
- Ninguna competencia, en ningún nivel :: Por colegio sí se puede, y es útil para decidir qué reforzar.
:::
:::pista
¿En qué nivel se van a tomar las decisiones?
:::
:::solución
Si de verdad hacen falta por alumno, la prueba tiene que ser mucho más larga o medir menos competencias.
:::

## Cuándo no vale
- **La fórmula supone temas del mismo largo** y con la misma relación entre ellos. Con datos reales se calcula tema por tema.
- **Ganar por poco no alcanza.** Algunos autores piden, además, que el perfil completo del alumno sea fiable, y casi nunca lo es.
- **Se puede combinar el tema con el total.** Esa mezcla predice mejor que cualquiera de los dos, y es más difícil de explicar a una familia.

## En R
```r
total <- function(k, r, c) r * (1 + (k - 1) * c)^2 / (k * (1 + (k - 1) * c * r))
total(4, .6, .9)      # 0.78, más que 0.6
total(4, .85, .7)     # 0.73, menos que 0.85
total(2, .7, .9)      # 0.775
```

## Para el informe
"Se informa solo el puntaje total de cada alumno. Los resultados por tema se dan por colegio, porque con diez preguntas el error de un alumno es demasiado grande."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6291891" target="_blank" rel="noreferrer">Jiang y Raymond, 2018</a>, comparan las maneras de decidir si un subpuntaje se informa, con simulaciones y un caso real. En inglés.
