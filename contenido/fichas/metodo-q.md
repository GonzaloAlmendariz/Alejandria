---
en: Q methodology, Q sort
simbolos: []
alias: [metodología q, método q, clasificación q, puntos de vista compartidos, q sort, q methodology, stephenson]
preguntas: ["¿Cuántas formas distintas hay de ver un problema?", "¿Cómo agrupo personas por lo que piensan?"]
respuesta: "Cada persona ordena las mismas frases, de más en desacuerdo a más de acuerdo. Después se agrupa a quienes ordenaron parecido. Cada grupo es una forma de ver el tema."
formula: |
  $$r=1-\frac{\n{1}{\sum d^2}}{2\,\n{2}{s}}$$
  1 arriba | diferencias entre dos personas, al cuadrado
  2 abajo | puestos de la plantilla, al cuadrado y sumados
  lee | la correlación entre dos personas es uno menos sus diferencias al cuadrado entre el doble de la suma de la plantilla.
figura: metodo-q
confunde:
  - [correlacion, "**\"El 40 % de los participantes tiene el punto de vista A: así piensa el 40 % de la población.\"** Es falso. Se eligió a la gente para que fuera variada. En la otra ficha se correlacionan preguntas. Aquí, personas."]
---
## La idea
Un proyecto de pesca divide a un puerto. Una encuesta diría que 55 % está de acuerdo. **No diría cuántas maneras hay de estar en contra.** Unos temen por el empleo, otros por el mar y otros desconfían de quien lo propone.

La **metodología Q** las busca:

1. **Frases.** Se juntan entre 30 y 60 frases que la gente dice sobre el tema, de entrevistas y noticias.
1. **Plantilla.** Cada persona las reparte en una plantilla con forma de campana: pocas en los extremos, muchas en el centro. Tiene que decidir cuáles le importan más.
1. **Personas parecidas.** Se calcula la correlación **entre personas** y se agrupan con un [[componentes|análisis de factores]]. En una encuesta común se agrupan preguntas.
1. **Lectura.** Para cada grupo se arma la plantilla típica y se le pone un nombre, con ayuda de lo que explicaron.

**Bastan pocas personas.** Una revisión de 289 estudios en salud encontró una mediana de 42 frases y entre 30 y 40 participantes. Se eligen por variados, y no al azar.

**La cuenta es simple.** Todas las personas usan los mismos puestos, así que el promedio es 0 y la suma de cuadrados, $s$, es igual para todas. Por eso la correlación depende solo de cuánto difieren.

## Un ejemplo resuelto
Son datos inventados, con nueve frases para que se vea. La plantilla tiene un −2, dos −1, tres 0, dos 1 y un 2, y $s=12$:

| Frase | Ana | Beto | Diferencia² |
|---|--:|--:|--:|
| 1. Habrá empleo | 2 | 1 | 1 |
| 2. El mar se recupera | 1 | 2 | 1 |
| 3. La empresa cumple | 1 | 0 | 1 |
| 4. Se pierde la playa | −2 | −1 | 1 |
| 5. Decide el alcalde | −1 | −2 | 1 |
| 6. Llegará más gente | 0 | 1 | 1 |
| 7 a 9 | 0, 0, −1 | 0, 0, −1 | 0 |

:::anota
$$r=1-\frac{\n{1}{6}}{2\cdot\n{2}{12}}=0.75$$
1 arriba | suma de la última columna
2 abajo | $4+1+1+1+1+4$
:::
**Ana y Beto ven el proyecto de manera parecida.** Con 40 personas se hace esta cuenta para cada pareja, y salen dos, tres o cuatro grupos.

**El resultado se escribe como un retrato.** "Primero el trabajo: pone arriba el empleo y los ingresos, no confía en las promesas ambientales y le da igual quién decide."

## Problemas
### Parecido entre dos personas
Con una plantilla cuya suma de cuadrados es 12, dos personas tienen diferencias al cuadrado que suman 18. ¿Cuánto vale su correlación?
:::respuesta 0.25
Correcto. Se parecen poco.
:::
:::si -0.5
Dividiste entre 12. Va el doble, 24.
:::
:::si 0.75
Esa es la parte que se resta: $18/24$.
:::
:::pista
$1-18/24$.
:::
:::solución
$$1-\frac{18}{24}=0.25$$
:::
### Suma de la plantilla
Una plantilla para 16 frases va de −3 a 3, con 1, 2, 3, 4, 3, 2 y 1 puestos. ¿Cuánto suman los puestos al cuadrado?
:::respuesta 40
Correcto.
:::
:::si 20
Falta un lado de la plantilla: es igual a los dos lados.
:::
:::si 28
Olvidaste cuántas frases hay en cada puesto.
:::
:::pista
De un lado: $9\cdot1+4\cdot2+1\cdot3$.
:::
:::solución
$$2\,(9+8+3)=40$$
:::
### Tres miradas sobre una mina
Un estudio Q con 45 personas halla tres puntos de vista. Con el primero coinciden 25. La empresa quiere anunciar que "la mayoría apoya". ¿Qué se responde?
:::opciones
- Que el estudio dice qué miradas existen, y para saber cuántos tienen cada una hace falta una encuesta :: Correcto. De las frases típicas salen buenas preguntas para esa encuesta.
- Que está bien, 25 de 45 es más de la mitad :: Esas 45 personas se eligieron por ser distintas entre sí, y no por sorteo.
- Que faltan participantes para que valga :: Con más personas elegidas igual, el porcentaje seguiría sin decir nada de la población.
:::
:::pista
¿Cómo se eligió a las 45?
:::
:::solución
La primera. Y que 25 coincidan con una mirada tampoco significa que apoyen: hay que leer qué dice.
:::

## Cuándo no vale
- **Porcentajes de la población.** Es su límite principal.
- **Frases de un solo lado.** Si faltan las del grupo que se opone, ese grupo no aparece.
- **Muchas frases.** Ordenar 60 cansa. Por teléfono no se puede.
- **Análisis sin explicar.** En esa revisión, cuatro de cada diez estudios no contaban completo cómo lo hicieron. Se dice cuántos grupos se sacaron y por qué.

## En R
```r
ana  <- c(2, 1, 1, -2, -1, 0, 0, 0, -1)
beto <- c(1, 2, 0, -1, -2, 1, 0, 0, -1)
c(cor(ana, beto), 1 - sum((ana - beto)^2) / (2 * sum(ana^2)))     # 0.75 0.75
sum((-3:3)^2 * c(1, 2, 3, 4, 3, 2, 1))                            # 40
```
El paquete `qmethod` hace el análisis completo.

## Para el informe
:::anota
"{1:Cuarenta personas, elegidas por sus posiciones distintas}, ordenaron 42 frases. {2:Se hallaron tres puntos de vista, que recogen el 54 % de la variación}. {3:El estudio no estima cuánta gente tiene cada uno}."
1 arriba | cómo se eligieron
2 abajo | cuántos, y cuánto resumen
3 abajo | el límite
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8215808" target="_blank" rel="noreferrer">Churruca y otros, 2021, revisión de estudios Q en salud</a>, abierto, en inglés. Cuántas frases y personas se usan, y una lista de lo que hay que reportar.
