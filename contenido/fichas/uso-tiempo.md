---
en: time use survey, 24-hour diary
simbolos: [T, P, H]
alias: [uso del tiempo, diario de actividades, ENUT, trabajo no remunerado, trabajo doméstico, cuidado, tiempo social, tiempo efectivo, tasa de participación, time use, time diary]
preguntas: ["¿Cómo mido las horas de trabajo en casa?", "¿Basta con preguntar por un solo día?", "¿Por qué hay dos promedios de horas?"]
respuesta: "Es el registro de lo que hizo una persona durante un día. Un solo día basta para el promedio del grupo, no para describir a cada una."
formula: |
  $$\n{1}{T}=\n{2}{P}\cdot\n{3}{H}$$
  1 abajo | horas en promedio, contando a todos
  2 arriba | qué parte lo hizo ese día
  3 abajo | horas de quienes lo hicieron
  lee | el promedio de todos es la parte que lo hizo, por las horas de quienes lo hicieron.
figura: uso-tiempo
apuesta:
  p: "Preguntas a mil personas qué hicieron ayer, y 40 % no trabajó. ¿Qué parte de esas mil no trabaja nunca?"
  o: ["No se puede saber", "40 %", "Más de 40 %"]
  x: "Ayer pudo ser su día libre. Con un solo día no se distingue a quien no trabaja de quien descansó."
confunde:
  - [recuerdo, "**\"Es mejor preguntar cuántas horas cocina a la semana.\"** Es falso para actividades repartidas en ratos. La persona tiene que sumar de memoria y suele equivocarse. El diario pregunta por ayer, tramo por tramo."]
---
## Notación
Cuatro personas y dos días. Las horas de trabajo en casa son: Ana 0 y 0, Beto 0 y 4, Carla 4 y 4, Dina 6 y 6.

- $y_{it}$ | **Las horas** de la persona $i$ en el día $t$. |
- $\mu_i$ | **El promedio de esa persona** entre todos sus días. Se lee "mu sub i". | $0,2,4,6$
- $T$ | **Tiempo social:** el promedio de todos, con los ceros. | $3$
- $P$ | **Participación:** qué parte de los días tiene algo de esa actividad. | $\tfrac58$
- $H$ | **Tiempo efectivo:** el promedio de los días en que sí hubo. | $4.8$
- $\sigma_E^2$ | **Cuánto varían las personas** entre sí. | $5$
- $\sigma_D^2$ | **Cuánto varían los días** de una misma persona, en promedio. | $1$

### Símbolos de fichas anteriores
- $E,\ V$ | **Esperanza y varianza** al sortear una persona y un día. |

:::anota
$$H=\frac{\n{1}{24}}{\n{2}{5}}=4.8$$
1 arriba | todas las horas de la tabla
2 abajo | los días con algo de trabajo en casa
:::

## Definición y supuestos
Se sortea a la persona y también **el día que le toca contar**. En la encuesta peruana de 2024 fue el día anterior a la entrevista, en tramos de 10 minutos desde las 4 de la mañana.

Se supone que:
1. El día se asigna al azar. No lo elige la persona ni quien entrevista.
1. Todos los días tienen su probabilidad: si se visitan más domingos, los domingos pesan menos.
1. La persona recuerda bien el día anterior.

## Teorema
### a. Los dos promedios
:::anota
$$T=P\cdot\n{1}{H}$$
1 abajo | sin los ceros
:::
### b. Un día basta para el promedio
:::anota
$$E(y_{it})=\n{1}{T}$$
1 abajo | aunque cada persona cuente un solo día
:::
### c. Un día exagera las diferencias
:::anota
$$V(y_{it})=\n{1}{\sigma_E^2}+\n{2}{\sigma_D^2}$$
1 abajo | lo que se quiere conocer
2 arriba | solo por qué día le tocó
:::

## Demostración
**El plan.** (a) es separar los ceros de una suma. (b) y (c) salen de mirar primero a la persona y después el día. Es la regla del promedio de promedios, y la partición de la varianza.

### 1. Separar los ceros
Hay $M$ días contados y $K$ con algo de la actividad. Los otros suman cero:
:::anota
$$\frac{\text{suma}}{M}=\n{1}{\frac KM}\cdot\n{2}{\frac{\text{suma}}K}$$
1 abajo | la participación
2 arriba | las horas de quienes participaron
:::
**Queda probado (a).**
:::cuenta Con las cuatro personas
$\tfrac58\cdot\tfrac{24}5=\tfrac{24}8=3$ horas.
:::
### 2. Primero la persona, después el día
Si ya salió la persona $i$ y el día se sortea, el promedio de lo que contará es $\mu_i$. Al promediar entre personas queda $T$. **Queda probado (b).**
:::usa promedio-grupo ficha
El promedio de los promedios de cada persona es el promedio general.
:::
:::cuenta Con las cuatro personas
$(0+2+4+6)/4=3$.
:::
### 3. Dos fuentes de variación
Las respuestas varían porque las personas son distintas y porque los días lo son. Las dos partes se suman:
:::anota
$$V(y_{it})=\n{1}{V(\mu_i)}+\n{2}{E\bigl(V(y_{it}\mid i)\bigr)}$$
1 abajo | entre personas
2 arriba | entre los días de una misma persona
:::
**Queda probado (c).** Con un solo día por persona se ve la suma, y no hay manera de separar las partes.
:::usa entre-dentro
La varianza total es la de los promedios más el promedio de las varianzas.
:::
:::cuenta Con las cuatro personas
Entre personas: $(9+1+1+9)/4=5$. Entre días, solo Beto varía: $4/4=1$. La suma es 6, y los ocho valores de la tabla dan una varianza de 6.
:::

## Un ejemplo resuelto
Son datos inventados. Mil hombres cuentan un día cada uno: un tercio, un día de semana; un tercio, un sábado; un tercio, un domingo. Horas de trabajo pagado:

| Día | Lo hizo | Horas de quienes lo hicieron | Promedio de todos |
|:--|--:|--:|--:|
| De lunes a viernes | 80 % | 10 | 8 |
| Sábado | 50 % | 8 | 4 |
| Domingo | 20 % | 5 | 1 |

:::anota
$$\n{1}{5\cdot8}+\n{2}{4+1}=45\text{ horas a la semana}$$
1 abajo | cinco días como ese
2 arriba | sábado y domingo
:::
**Sin pesos sale mal.** El promedio simple de los tres grupos es 4.33 horas al día, 30 a la semana. Los fines de semana son dos tercios de la muestra y dos séptimos de la vida.

**En el Perú,** la encuesta de 2024 da para un día de semana 4 horas con 48 minutos de trabajo no remunerado para las mujeres y 1 hora con 35 minutos para los hombres. Son promedios de todos, con los ceros.

## Problemas
### Tiempo promedio de todos
Un 60 % cocinó ayer, en promedio 3 horas. ¿Cuántas horas cocinó en promedio la población completa?
:::respuesta 1.8 horas
Correcto.
:::
:::si 3
Ese es el promedio de quienes cocinaron. Falta contar los ceros.
:::
:::si 5
Dividiste entre la participación. Eso hace lo contrario: va de todos a quienes participan.
:::
:::pista
El 40 % restante cuenta como cero.
:::
:::solución
$$0.60\cdot3=1.8$$
:::
### Horas a la semana
Una actividad toma 2 horas en un día de semana, 3 el sábado y 4 el domingo. ¿Cuántas horas son a la semana?
:::respuesta 17 horas
Correcto.
:::
:::si 21
Promediaste los tres y multiplicaste por siete. Los días de semana son cinco.
:::
:::si 9
Sumaste los tres días. Falta que el primero ocurre cinco veces.
:::
:::pista
¿Cuántas veces ocurre cada tipo de día?
:::
:::solución
$$5\cdot2+3+4=17$$
:::
### Personas que nunca lo hacen
En una encuesta de un día, 55 % de los hombres no hizo nada de trabajo en casa. ¿Qué se puede escribir?
:::opciones
- "En un día cualquiera, 55 % de los hombres no hizo trabajo en casa" :: Correcto. Habla del día y no de la persona.
- "El 55 % de los hombres nunca hace trabajo en casa" :: Algunos lo hacen otros días. Uno que cocina solo los domingos aparece aquí casi siempre con cero.
- "Los hombres hacen trabajo en casa el 45 % de su tiempo" :: El 45 % son personas en un día, no horas.
:::
:::pista
¿De cuántos días de cada persona se sabe algo?
:::
:::solución
La primera. Para saber quién no lo hace nunca haría falta más de un día por persona, u otra pregunta.
:::
### Actividades al mismo tiempo
Entre las 7 y las 8, una madre cocinó mientras cuidaba a su hijo. ¿Cómo se cuenta esa hora?
:::opciones
- Se anotan las dos y se publica la regla que se usó :: Correcto. Si solo cuenta la principal, el cuidado casi desaparece. Si cuentan enteras las dos, el día pasa de 24 horas.
- Solo la cocina, que es lo que estaba haciendo :: El cuidado se hace muchas veces junto con otra cosa. Así quedaría escondido.
- Dos horas, una por actividad, sin decir nada :: Puede ser válido, pero quien lea sumará más de 24 horas y no sabrá por qué.
:::
:::pista
¿Qué pasa con la suma del día en cada caso?
:::
:::solución
La primera. Antes de comparar dos encuestas se revisa que usen la misma regla.
:::

## Cuándo no vale
- **El día no se sorteó.** Si cada quien contó "el último día que se acuerde", quedan fuera los días comunes.
- **Todo el campo fue en un mes.** Vacaciones, cosecha y colegio cambian el día. Conviene repartir la muestra por el año.
- **La distribución de un día no es la de las personas.** Los porcentajes de "más de 60 horas a la semana" sacados de un solo día están inflados, por el resultado (c).
- **El cuidado se cuenta de menos** cuando es estar pendiente y no hacer algo. Se pregunta aparte.
- **Un cuestionario con lista de actividades y un diario** dan cifras distintas. No se comparan entre sí.
- **Se quiere saber qué pasa al cambiar una actividad por otra.** El día no crece, y hay que decir de dónde sale la hora: [[partes-explican]].

## En R
```r
h <- rbind(ana = c(0, 0), beto = c(0, 4), carla = c(4, 4), dina = c(6, 6))
c(T = mean(h), P = mean(h > 0), H = mean(h[h > 0]))          # 3 0.625 4.8
v <- function(x) mean((x - mean(x))^2)
c(todo = v(h), entre = v(rowMeans(h)), dias = mean(apply(h, 1, v)))   # 6 5 1
sum(c(5, 1, 1) * c(8, 4, 1))                                 # 45 horas a la semana
```

## Para el informe
:::anota
"En un día de semana, el {1:80 % trabajó por un pago, 10 horas en promedio}. Contando a todos son {2:8 horas}. Las cifras describen días y no permiten saber cuántos no trabajan nunca."
1 arriba | participación y horas de quienes lo hicieron
2 abajo | el promedio con los ceros
:::

## Dónde leerlo
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib2010/libro.pdf" target="_blank" rel="noreferrer">INEI, Encuesta Nacional de Uso del Tiempo 2024</a>, abierta y en español. Trae el diario, las definiciones y los resultados.
- @lohr(5.3) trata las muestras en dos etapas. Aquí la segunda etapa es el día.

## Explícalo sin mirar
1. Por qué el promedio de todos es menor que el de quienes participan.
1. Por qué un día por persona basta para el promedio.
1. Por qué no basta para saber quién no lo hace nunca.
1. Qué pasa si se visitan más domingos y no se corrige.
:::modelo Por qué un día por persona basta para el promedio.
Si el día se elige al azar, unas personas cuentan un día cargado y otras uno tranquilo. En un grupo grande eso se compensa, y el promedio es el mismo que si cada una contara todos sus días.
- El día se sortea, no se elige.
- Los días altos de unos se compensan con los bajos de otros.
- Sirve para el grupo y no para cada persona.
falta | Decir solo que la muestra es grande. Si el día lo elige la gente, una muestra grande sigue desviada.
:::
