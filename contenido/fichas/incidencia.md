---
en: incidence rate, prevalence, person-years
simbolos: ["P/(1-P)"]
alias: [incidencia, prevalencia, tasa de incidencia, personas-año, tiempo en riesgo, densidad de incidencia, casos nuevos, incidence, prevalence, person-time]
preguntas: ["¿Qué diferencia hay entre casos nuevos y casos existentes?", "¿Cómo calculo una tasa si no observé a todos el mismo tiempo?"]
respuesta: "La incidencia cuenta casos nuevos por unidad de tiempo. La prevalencia, cuántos están en esa situación en un momento. La une la duración."
formula: |
  $$\frac{\n{1}{P}}{1-P}=\n{2}{I}\cdot\n{3}{D}$$
  1 arriba | prevalencia: la parte que está hoy en esa situación
  2 abajo | incidencia: entradas por persona y por mes
  3 arriba | cuántos meses dura
  lee | la prevalencia entre los que no están es la incidencia por la duración.
figura: incidencia
confunde:
  - [supervivencia, "**\"La prevalencia bajó, así que hay menos casos nuevos.\"** Es falso si cambió la duración. Un tratamiento que acorta la enfermedad baja la prevalencia sin evitar un solo caso."]
  - [empleo, "La tasa de desempleo es una prevalencia: gente sin trabajo en una semana. No dice cuántos lo perdieron este mes."]
---
## La idea
Dos preguntas parecidas piden dos cuentas distintas:
- **¿Cuántos hay hoy?** Es la **prevalencia**: los que están en esa situación entre todos. Se obtiene con una encuesta.
- **¿Cuántos empiezan?** Es la **incidencia**: los casos nuevos entre el tiempo en que la gente estuvo en riesgo. Hace falta seguir a las personas o tener un registro.

Una tina sirve de imagen. El chorro es la incidencia, el nivel del agua es la prevalencia y el desagüe es la salida. El nivel puede subir porque entra más o porque sale menos.

**Cuando no todos se observan el mismo tiempo,** se suma el tiempo de cada uno. Diez personas seguidas medio año aportan 5 **personas-año**, igual que cinco seguidas un año.
:::anota
$$\text{incidencia}=\frac{\n{1}{\text{casos nuevos}}}{\n{2}{\text{personas-año en riesgo}}}$$
1 arriba | quien ya era un caso no cuenta
2 abajo | el tiempo de cada uno, hasta que enferma o se va
:::

Si entradas y salidas se igualan, la prevalencia no se mueve. En un mes entran $I(1-P)$ y salen $P/D$, porque cada caso dura $D$ meses en promedio. Al igualarlas y despejar sale la fórmula de arriba.

## Un ejemplo resuelto
Cada mes pierde el empleo el 2 % de los que trabajan, y buscar otro toma 5 meses en promedio.
:::anota
$$\frac{P}{1-P}=0.02\times5=0.10,\qquad P=\frac{0.10}{\n{1}{1.10}}=\n{2}{9.1\,\%}$$
1 abajo | 0.10 sin empleo por cada 1 con empleo
2 arriba | la tasa de desempleo
:::

Un programa que ayuda a buscar trabajo baja la espera a 4 meses. La tasa pasa a $0.08/1.08=7.4\,\%$. Se pierden los mismos empleos que antes: lo que cambió es cuánto se tarda en encontrar otro.

## Problemas
### Tasa con tiempos distintos
Se sigue a 200 jóvenes de un programa. En total suman 160 personas-año y 24 lo dejan. ¿Cuál es la tasa de abandono por cada 100 personas-año?
:::respuesta 15
Correcto.
:::
:::si 12
Dividiste entre los 200 jóvenes, como si a todos se les hubiera seguido un año.
:::
:::pista
$24/160$.
:::
:::solución
$24/160=0.15$: 15 abandonos por cada 100 personas-año. Al dividir entre 200 se supone que quienes entraron hace dos meses ya tuvieron un año para irse.
:::
### Prevalencia en equilibrio
Una enfermedad tiene 3 casos nuevos por cada 100 personas al año y dura 4 años. ¿Cuál es su prevalencia, en porcentaje?
:::respuesta 10.7 0.06 %
Correcto.
:::
:::si 12
Ese es el cociente entre enfermos y sanos. Falta dividirlo entre 1.12.
:::
:::pista
$0.03\times4=0.12$ enfermos por cada sano.
:::
:::solución
$0.12/1.12=10.7\,\%$. Con una prevalencia muy baja los dos números casi coinciden, y por eso se suele escribir $P\approx I\cdot D$.
:::
### Tratamiento que alarga la vida
Un tratamiento nuevo no cura ni previene, pero quienes tienen la enfermedad viven el doble. ¿Qué pasa con la prevalencia?
:::opciones
- Sube, porque cada caso dura más :: Correcto. Es una buena noticia que en la tabla parece mala.
- Baja, porque el tratamiento sirve :: Nadie deja de estar enfermo. Hay más personas vivas con la enfermedad.
- No cambia, porque no hay más casos nuevos :: Eso vale para la incidencia. La prevalencia también depende de la duración.
:::
:::pista
En la tina, ¿se cerró el chorro o el desagüe?
:::
:::solución
La prevalencia sirve para saber cuánta atención hace falta. Para saber si se está previniendo, se mira la incidencia.
:::

## Cuándo no vale
- **La igualdad supone equilibrio.** Con un brote o una crisis, el nivel va detrás de las entradas.
- **Una persona-año no siempre vale igual.** Seguir a 100 personas un año o a 10 durante diez da 100 en los dos casos, y el riesgo puede crecer con los años.
- **Una encuesta ve más los casos largos.** Quienes consiguieron trabajo en una semana casi no aparecen. Por eso la espera promedio de los que buscan hoy no es la espera promedio de todos.
- **El denominador es gente en riesgo.** En una tasa de deserción no van los que ya terminaron.
- **Un aumento de casos registrados puede ser de búsqueda,** no de enfermedad: [[notificacion]].

## En R
```r
24 / 160 * 100                                 # 15 por 100 personas-año
poisson.test(24, 160)$conf.int * 100           # 9.6 a 22.3
o <- 0.02 * c(5, 4); round(100 * o / (1 + o), 1)   # 9.1 y 7.4
```

## Para el informe
"Abandonaron 24 jóvenes en 160 personas-año de seguimiento: 15 por cada 100 al año (intervalo al 95 %: de 10 a 22). El tiempo de cada joven se contó desde su inscripción."

## Dónde leerlo
<a href="https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html" target="_blank" rel="noreferrer">Principles of Epidemiology, lección 3</a>, del CDC de Estados Unidos, en inglés: proporción de incidencia, tasa por tiempo observado y prevalencia, con sus límites.
