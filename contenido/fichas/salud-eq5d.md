---
en: EQ-5D, health utility, value set
simbolos: [EQ-5D]
alias: [eq-5d, calidad de vida relacionada con la salud, utilidad en salud, tarifa de valores, perfil de salud, estados de salud, value set, health-related quality of life]
preguntas: ["¿Cómo se mide la calidad de vida en salud?", "¿De dónde sale el número que multiplica los años de vida?"]
respuesta: "El EQ-5D pregunta por cinco aspectos de la salud, con cinco niveles cada uno. Una tarifa convierte las respuestas en un número: 1 es salud completa y 0, la muerte."
formula: |
  $$\text{valor}=\n{1}{1}-\n{2}{(d_1+d_2+d_3+d_4+d_5)}$$
  1 abajo | salud completa
  2 arriba | lo que se descuenta por cada aspecto
  lee | uno, menos el descuento de cada aspecto según el nivel que marcó la persona.
figura: salud-eq5d
confunde:
  - [avad, "**\"Un valor de 0.8 es estar 80 % sano.\"** Es falso: es cuánto prefiere la gente ese estado frente a la salud completa y la muerte. La otra ficha junta esos valores con años de vida. Aquí se ve de dónde sale el valor de un día."]
---
## La idea
Dos tratamientos curan igual, pero con uno la gente camina sin dolor. Para que eso cuente en una decisión hace falta un número. **El EQ-5D lo consigue con cinco preguntas:** movilidad, cuidado personal, actividades de todos los días, dolor o malestar, y ansiedad o depresión. Cada una tiene cinco niveles, de ningún problema a un problema extremo.

**Primero sale un perfil.** Son los cinco niveles seguidos. $11111$ es no tener problemas y $21232$ es tener algunos. Hay $5^5=3125$ perfiles.

**Después, un valor.** Una tarifa dice cuánto se descuenta por cada nivel. Se hace preguntando a la población qué prefiere: vivir más años con problemas o menos años sin ellos.

**La tarifa cambia el resultado.** En el Perú se entrevistó a 1000 adultos en Lima, Arequipa e Iquitos. Con una técnica, el 44 % de los perfiles salió peor que la muerte. Con otra y las mismas personas, el 26 %. **Se elige antes de ver los datos y se dice cuál fue.**

**Hay una pregunta más:** del 0 al 100, qué tan buena es su salud hoy. Esa es la opinión de la persona. El valor de la tarifa es la opinión de la población sobre estados como el suyo.

## Un ejemplo resuelto
Tarifa inventada, con lo que se descuenta en cada nivel:

| Nivel | 1 | 2 | 3 | 4 | 5 |
|:--|--:|--:|--:|--:|--:|
| Movilidad | 0 | 0.05 | 0.08 | 0.20 | 0.30 |
| Cuidado personal | 0 | 0.04 | 0.06 | 0.15 | 0.25 |
| Actividades | 0 | 0.04 | 0.06 | 0.15 | 0.22 |
| Dolor | 0 | 0.05 | 0.09 | 0.25 | 0.35 |
| Ánimo | 0 | 0.04 | 0.08 | 0.22 | 0.30 |

Una persona con el perfil $21232$:
:::anota
$$1-(\n{1}{0.05}+0+0.04+\n{2}{0.09}+0.04)=0.78$$
1 abajo | movilidad, nivel 2
2 arriba | dolor, nivel 3
:::
**El peor perfil, $55555$, da $1-1.42=-0.42$.** Un valor negativo quiere decir que la gente lo considera peor que morir.

## Problemas
### Valor de un perfil
En una tarifa inventada, los descuentos de una persona son 0, 0, 0.06, 0.05 y 0.08. ¿Cuál es su valor?
:::respuesta 0.81
Correcto.
:::
:::si 0.19
Ese es el descuento. Falta restarlo de 1.
:::
:::si 0.16
Eso reparte el valor entre los cinco aspectos. No se promedia.
:::
:::pista
Suma los descuentos y réstalos de 1.
:::
:::solución
$$1-0.19=0.81$$
:::
### Número de perfiles
La versión antigua tenía cinco preguntas con tres niveles. ¿Cuántos perfiles distintos hay?
:::respuesta 243
Correcto.
:::
:::si 15
Multiplicaste 5 por 3. Cada pregunta triplica las combinaciones.
:::
:::si 125
Eso es $5^3$. Son tres niveles, elevados a cinco preguntas.
:::
:::pista
Tres, por tres, cinco veces.
:::
:::solución
$$3^5=243$$
:::
### Tarifa de otro país
Un estudio en Piura usa el EQ-5D con la tarifa de Inglaterra "porque es la más citada". ¿Qué se le recomienda?
:::opciones
- Usar la del Perú, y mostrar aparte si la conclusión cambia con otra :: Correcto. La tarifa recoge lo que prefiere una población.
- Dejar la de Inglaterra, porque las preguntas son iguales :: Las respuestas son iguales y el valor no.
- Usar el promedio de varias tarifas :: Ese número no representa a nadie.
:::
:::pista
¿Quién decidió cuánto pesa el dolor?
:::
:::solución
La primera. Mostrar el resultado con otra tarifa dice si la conclusión aguanta.
:::

## Cuándo no vale
- **Cambios chicos.** Con cinco niveles, mucha gente marca "sin problemas" y ya no puede subir.
- **Enfermedades de la vista, el oído o la piel.** Las cinco preguntas casi no las recogen. Se agrega un cuestionario propio.
- **Promediar los niveles.** Un 3 en dolor y un 3 en cuidado personal no pesan igual.
- **Niños.** Hay una versión aparte.
- **Usarlo sin permiso.** El cuestionario tiene dueño. Se consulta antes con EuroQol.

## En R
```r
tarifa <- rbind(c(0, .05, .08, .20, .30), c(0, .04, .06, .15, .25), c(0, .04, .06, .15, .22),
                c(0, .05, .09, .25, .35), c(0, .04, .08, .22, .30))
valor <- function(perfil) 1 - sum(tarifa[cbind(1:5, perfil)])
c(valor(c(2, 1, 2, 3, 2)), valor(rep(5, 5)), valor(c(1, 1, 3, 2, 3)))      # 0.78 -0.42 0.81
```

## Para el informe
:::anota
"El valor promedio fue {1:0.78, con la tarifa peruana del EQ-5D-5L}. {2:El 41 % informó dolor o malestar}. {3:Con otra tarifa, la conclusión es la misma}."
1 arriba | cuál tarifa
2 abajo | los perfiles, que se entienden solos
3 abajo | si aguanta
:::

## Dónde leerlo
- <a href="https://link.springer.com/chapter/10.1007/978-3-030-47622-9_1" target="_blank" rel="noreferrer">Introducción al EQ-5D</a>, abierto. Las preguntas, los perfiles y qué es una tarifa.
- <a href="https://www.ispor.org/publications/journals/value-in-health/abstract/Volume-23--Issue-7/Peruvian-Valuation-of-the-EQ-5D-5L--A-Direct-Comparison-of-Time-Trade-Off-and-Discrete-Choice-Experiments" target="_blank" rel="noreferrer">La tarifa del Perú</a>, resumen abierto. Dos técnicas con las mismas personas.
