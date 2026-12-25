---
en: reference class forecasting, planning fallacy, optimism bias
simbolos: []
alias: [falacia de planificación, sesgo de optimismo, sobrecosto, retrasos, reference class forecasting, planning fallacy, optimism bias]
preguntas: ["¿Por qué todos los proyectos cuestan más de lo previsto?", "¿Cuánto agrego por imprevistos?"]
respuesta: "En vez de sumar las partes de tu proyecto, mira cuánto se pasaron otros parecidos. Ese porcentaje se agrega a tu cálculo, según el riesgo que aceptes."
confunde:
  - [sensibilidad-supuestos, "La sensibilidad mueve los supuestos que ya escribiste. Los casos parecidos incluyen lo que no se te ocurrió escribir."]
  - [regresion-media, "Un proyecto que hoy va excelente probablemente termine más cerca de lo normal. Los casos parecidos dicen dónde está lo normal."]
---
## La idea
Quien planea un estudio suma sus partes: tantos días de campo, tantos de análisis. Cada parte es razonable y el total sale corto. No por mentir: se planea imaginando que las cosas salen bien. A eso se le llama **falacia de planificación**.

La salida es mirar desde afuera, en tres pasos:
1. **Elegir los casos parecidos.** Suficientes para ver un patrón y no tan distintos que no enseñen nada.
1. **Ver cuánto se pasaron** de lo previsto.
1. **Ubicar el tuyo** en esa lista y agregar lo que corresponde al riesgo que aceptas.

Con grandes obras se ha medido. Estos son los sobrecostos promedio, en precios constantes, y lo que se recomienda agregar:

| | Sobrecosto promedio | Para 50 % de riesgo de pasarse | Para 20 % |
|:--|--:|--:|--:|
| Trenes | 45 % | 40 % | 57 % |
| Puentes y túneles | 34 % | 23 % | 55 % |
| Carreteras | 20 % | 15 % | 32 % |

**"El nuestro es distinto"** es lo que dijeron también los otros. Si de verdad lo es, se escribe por qué y se corrige un poco el porcentaje, no todo.

## Un ejemplo resuelto
Una consultora revisa sus diez últimos estudios. Se pasaron del presupuesto en: 0, 5, 5, 10, 10, 15, 20, 25, 40 y 60 %. Son datos inventados. El nuevo se calcula en 200 mil soles.
:::anota
$$200\times(1+\n{1}{0.25})=\n{2}{250}$$
1 abajo | 8 de cada 10 se pasaron de esto o menos
2 arriba | miles de soles, con 20 % de riesgo
:::

Con la mediana, 12.5 %, serían 225 mil y la mitad de las veces no alcanzaría. Cuál se usa depende de quién paga si falta: eso lo decide la gerencia, no quien calcula.

## Problemas
### Presupuesto con 80 % de seguridad
Ocho de cada diez estudios parecidos se pasaron 25 % o menos. El tuyo se calcula en 300 mil soles. ¿Cuántos miles se piden para aceptar un riesgo de 20 %?
:::respuesta 375
Correcto.
:::
:::si 325
Sumaste 25 mil. Es 25 % del total.
:::
:::si 400
Dividiste entre 0.75. El exceso se mide sobre lo previsto, así que se multiplica por 1.25.
:::
:::pista
$300\times1.25$.
:::
:::solución
$300+75=375$ mil soles.
:::
### Duración con la mediana
Cinco campos anteriores duraron 0, 10, 20, 25 y 50 % más de lo previsto. El nuevo se planea en 12 semanas. ¿Cuántas semanas serían con el retraso mediano?
:::respuesta 14.4 0.05
Correcto.
:::
:::si 14.5
Usaste el promedio, 21 %, que sube por el campo que se atrasó 50 %.
:::
:::si 12.2
Sumaste 0.2 semanas. Es 20 % de 12.
:::
:::pista
El valor del medio es 20 %.
:::
:::solución
$12\times1.20=14.4$ semanas.
:::
### Solo los que salieron bien
Para estimar el plazo, el equipo elige tres estudios "que salieron bien". ¿Qué problema hay?
:::opciones
- Se eligió por el resultado, así que el plazo saldrá corto :: Correcto. Los parecidos se eligen por lo que se sabía al empezar: tema, tamaño y lugar.
- Ninguno, son los mejores ejemplos :: Sirven para aprender cómo hacerlo. No dicen cuánto suele tardar.
- Que tres son pocos :: También. Con treinta elegidos igual, el problema seguiría.
:::
:::pista
¿Podías saber al comienzo cuáles iban a salir bien?
:::
:::solución
La primera. Los estudios que se cancelaron también cuentan, y suelen faltar en los archivos.
:::

## Cuándo no vale
- **Si no hay casos parecidos,** o son dos o tres, se combina con [[rangos-expertos|personas con experiencia]].
- **Los porcentajes de la tabla** son de obras grandes, sobre todo de Europa y Norteamérica. No sirven para una encuesta.
- **No reemplaza el presupuesto detallado,** que hace falta para gestionar. Dice cuánto creerle.
- **Agregar un margen puede volverse excusa** para gastarlo. Se guarda aparte.

## En R
```r
s <- c(0, 5, 5, 10, 10, 15, 20, 25, 40, 60)
c(median(s), sort(s)[8], 200 * (1 + median(s) / 100), 200 * 1.25)        # 12.5, 25, 225 y 250
12 * (1 + median(c(0, 10, 20, 25, 50)) / 100)                            # 14.4
```

## Para el informe
"El cálculo por partidas da 200 mil soles. En nuestros diez últimos estudios, 8 se pasaron 25 % o menos. Recomendamos reservar 250 mil."

## Dónde leerlo
Bent Flyvbjerg, <a href="https://www.pmi.org/learning/library/nobel-project-management-reference-class-forecasting-8068" target="_blank" rel="noreferrer">From Nobel Prize to Project Management</a>, en inglés: de dónde sale la idea y las tablas de sobrecostos.
