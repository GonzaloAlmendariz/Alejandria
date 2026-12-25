---
en: question order effects, split-ballot experiment
simbolos: ["Δ"]
alias: [orden de las preguntas, efecto de orden, efecto de contexto, contraste, asimilación, encuesta dividida, split ballot, dos versiones del cuestionario, primacía, question order, context effect]
preguntas: ["¿Importa qué pregunto primero?", "¿Cómo pruebo dos versiones de una pregunta?"]
respuesta: "Una pregunta da contexto a la siguiente y puede cambiar su respuesta. Se mide sorteando dos versiones del cuestionario y comparando las mitades."
formula: |
  $$\hat\Delta\pm\n{1}{1.96}\sqrt{\frac{\n{2}{p_1(1-p_1)}}{\n{3}{n_1}}+\frac{p_2(1-p_2)}{n_2}}$$
  1 abajo | para un intervalo del 95 %
  2 arriba | cuánto varía la respuesta en la primera versión
  3 abajo | las personas que recibieron esa versión
  lee | la diferencia entre las dos versiones, con su margen.
figura: orden-preguntas
confunde:
  - [muchas, "**\"Si las dos mitades difieren, el orden influye.\"** Es falso si la diferencia cabe en el margen, y conviene decidir antes qué preguntas se van a comparar. Aquí se compara una pregunta entre dos versiones. La otra ficha trata qué pasa al comparar muchas."]
---
## La idea
Preguntas por la seguridad del barrio y después por el trabajo del alcalde. Al evaluar al alcalde, la gente tiene los robos en la cabeza. Con el orden contrario, quizá pensaría en los parques.

Hay dos direcciones posibles:

- **Asimilación:** la segunda respuesta se acerca a la primera. Quien acaba de quejarse sigue quejándose.
- **Contraste:** se aleja. Después de evaluar algo muy malo, lo siguiente parece mejor.

**Un caso muy estudiado.** En 1979, en Estados Unidos, se preguntó si una mujer casada que no quiere más hijos debería poder abortar. El apoyo bajó 12.6 puntos cuando antes se había preguntado por el caso de una malformación grave. Al repetirlo décadas después en varios países, la caída fue de 14.4 puntos en Portugal, y en Japón no hubo efecto. **No se puede adivinar cuánto influye el orden en tu población.**

**Cómo medirlo.** Sortea las dos versiones dentro de la misma encuesta (*split ballot*). Como el azar decide a quién le toca cada una, las mitades son comparables y la diferencia se debe a la versión. Es el mismo principio de la [[sorteo|asignación por sorteo]], y sirve también para comparar dos redacciones.

**Reglas prácticas**
1. De lo general a lo particular. Primero la satisfacción con el servicio, después sus partes.
1. Lo delicado y los datos personales, al final, salvo los que hacen falta para filtrar.
1. Lo que se compara entre años va en el mismo lugar y después de las mismas preguntas.
1. En una lista larga, sortea el orden para cada persona.

## Un ejemplo resuelto
Mil personas, 500 por versión. Con la evaluación del alcalde primero, 48 % lo aprueba. Después de la pregunta sobre robos, 38 %.

:::anota
$$\n{1}{48-38}\pm1.96\sqrt{\frac{\n{2}{48\cdot52}}{500}+\frac{38\cdot62}{500}}=10\pm\n{3}{6.1}$$
1 arriba | la diferencia, en puntos
2 abajo | por 100 menos el porcentaje
3 arriba | el intervalo va de 4 a 16: no contiene el cero
:::

El orden influye. ¿Cuál es el valor correcto? Ninguno de los dos por sí solo. Son respuestas a dos preguntas distintas: qué opina la gente del alcalde y qué opina cuando piensa en los robos. Se publica la que corresponde al objetivo y se dice en qué orden se preguntó.

## Problemas
### Margen de la diferencia
Dos versiones de una pregunta, 400 personas en cada una. Una da 60 % y la otra, 50 %. ¿Cuál es el margen de la diferencia, en puntos, al 95 %?
:::respuesta 6.86 0.1 puntos
Correcto. La diferencia de 10 puntos no se explica solo por el azar.
:::
:::si 4.9
Ese es el margen de una sola mitad. La diferencia junta la variación de las dos.
:::
:::si 9.7
Sumaste los dos márgenes. Lo que se suma son las varianzas, y después se saca la raíz.
:::
:::pista
Suma las dos varianzas, $0.6\cdot0.4/400$ y $0.5\cdot0.5/400$.
:::
:::solución
$$1.96\sqrt{\frac{0.24}{400}+\frac{0.25}{400}}=0.0686$$
:::
### Comparación entre dos años
En 2025 la satisfacción general iba al inicio. En 2026 fue después de diez preguntas sobre demoras, y bajó 7 puntos. ¿Qué se puede afirmar?
:::opciones
- Que no se separa el cambio real del cambio de orden :: Correcto. Habría que sortear los dos órdenes en 2026 para medir cuánto se debe al cuestionario.
- Que la satisfacción cayó 7 puntos :: Pudo caer. También pudo bajar porque diez preguntas recordaron las demoras.
- Que la encuesta de 2026 tiene un error de muestreo mayor :: El orden no cambia el error de muestreo. Cambia qué se está midiendo.
:::
:::pista
¿Cuántas cosas cambiaron de un año a otro?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Sin sorteo no se mide el orden.** Si la versión A se usó en Lima y la B en Cusco, la diferencia mezcla el orden con la ciudad.
- **Un efecto cero en una pregunta no vale para las demás.** Cada pareja de preguntas se prueba aparte.
- **En papel o por internet con todo a la vista,** la persona puede volver atrás, y el orden influye menos.
- **La fórmula supone muestra simple.** Con conglomerados se usa el error del diseño.

## En R
```r
p <- c(.48, .38); n <- c(500, 500)
ee <- sqrt(sum(p * (1 - p) / n))
100 * (p[1] - p[2] + c(-1, 1) * 1.96 * ee)     # 3.9 16.1

# con la base, y en una encuesta compleja
library(survey)
svyglm(aprueba ~ version, design = d)
```

## Para el informe
:::anota
"El orden de los bloques {1:se asignó por sorteo}. La aprobación fue de 48 % cuando se preguntó primero y {2:10 puntos menor (IC 95 %: 4 a 16)} después de las preguntas sobre robos."
1 arriba | por eso la diferencia se debe al orden
2 abajo | el tamaño del efecto y su margen
:::

## Dónde leerlo
- @lohr(1.5) advierte sobre el orden de las preguntas.
- Los datos del caso y su repetición en varios países son de <a href="https://repository.essex.ac.uk/21916/1/Stark%20et%20al%202018.pdf" target="_blank" rel="noreferrer">Stark y otros (2018)</a>, en inglés.
