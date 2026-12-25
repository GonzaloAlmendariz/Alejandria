---
en: self-efficacy scale
simbolos: []
alias: [autoeficacia, confianza en uno mismo, sentirse capaz, bandura, escala de confianza, self-efficacy]
preguntas: ["¿Cómo mido si alguien se siente capaz de hacer algo?", "¿La capacitación dio confianza?"]
respuesta: "Es cuánto cree una persona que puede hacer algo concreto. Se pregunta por tareas cada vez más difíciles, y se contesta de 0, no puedo, a 100, seguro que puedo."
formula: |
  $$A=\frac{\n{1}{\sum c}}{\n{2}{g}}$$
  1 arriba | confianza en cada tarea, de 0 a 100
  2 abajo | número de tareas
  lee | la autoeficacia es la suma de las confianzas entre el número de tareas.
figura: autoeficacia
confunde:
  - [intencion-compra, "**\"Le pregunté si piensa hacerlo, y dijo que sí: se siente capaz.\"** Es falso. Pensar hacerlo es intención, y de eso trata la otra ficha. Se puede querer y no sentirse capaz, o al revés."]
---
## La idea
Una capacitación enseña a hacer un presupuesto familiar. Al salir, todos aprueban la prueba. Tres meses después, pocos lo hacen. **Entre saber y hacer está creerse capaz,** sobre todo cuando se complica.

Albert Bandura propuso medirlo así:
- **Concreto.** "Hacer un presupuesto del mes", y no "manejar bien el dinero".
- **"Puede", y no "va a".** Lo primero es capacidad. Lo segundo, intención.
- **Con obstáculos de menos a más.** Si todos ponen 100, la escala no distingue a nadie.

**No es autoestima.** Alguien puede quererse mucho y saber que no puede con las cuentas.

**Mientras más se parece a lo que se quiere predecir, mejor predice.** En un estudio con 172 alumnos, la confianza en resolver unos problemas de matemática tuvo una correlación de 0.57 con los que resolvieron. Esa misma confianza, con la nota del curso, 0.34.

## Un ejemplo resuelto
Son datos inventados. "¿Qué tan seguro está de que **puede** hacer el presupuesto del mes...?"

| Situación | Antes | Después |
|---|--:|--:|
| Con tiempo y los recibos a la mano | 70 | 95 |
| Con ingresos que cambian cada semana | 40 | 80 |
| Si su pareja no quiere participar | 25 | 50 |
| En el mes en que se enferma un hijo | 10 | 15 |

:::anota
$$\frac{\n{1}{95+80+50+15}}{\n{2}{4}}=60$$
1 arriba | después del taller
2 abajo | cuatro situaciones
:::
Antes era 36.25. **El promedio sube, y la última fila casi no se mueve.** Ahí está el tema del próximo taller.

## Problemas
### Autoeficacia de una persona
Alguien contesta 90, 70, 40, 20 y 5 en cinco situaciones. ¿Cuál es su autoeficacia?
:::respuesta 45
Correcto.
:::
:::si 225
Falta dividir entre las cinco.
:::
:::si 40
Esa es la del medio. Aquí se usa el promedio.
:::
:::pista
Suma y divide entre 5.
:::
:::solución
$$\frac{225}5=45$$
:::
### Cuánto predice
La confianza en unos problemas tiene una correlación de 0.57 con los problemas resueltos. ¿Qué porcentaje de la variación van juntos?
:::respuesta 32.5 0.2
Correcto. Con la nota del curso, 0.34, sería solo 11.6 %.
:::
:::si 57
Esa es la correlación. Se eleva al cuadrado.
:::
:::si 11.6
Ese es el cuadrado de 0.34, el de la nota del curso.
:::
:::pista
$0.57^2$.
:::
:::solución
$$0.57^2=32.5\,\%$$
:::
### Todos se sienten capaces
Antes del taller, 9 de cada 10 personas marcan 100 en todas las tareas. ¿Qué se cambia?
:::opciones
- Se agregan obstáculos reales, sacados de entrevistas :: Correcto. "¿Y si llega cansada del trabajo?" separa a unas de otras.
- Nada: ya no necesitan el taller :: Puede que no sepan aún lo difícil que es.
- Se usa una escala de 0 a 10 :: Marcarían 10.
:::
:::pista
¿Las tareas son demasiado fáciles?
:::
:::solución
La primera. Si después del taller la confianza baja, puede ser que ahora entiendan la tarea. Se pregunta también por el "antes" al final, como en [[antes-recordado|antes recordado]].
:::

## Cuándo no vale
- **Como prueba de que saben hacerlo.** Es lo que creen. La práctica se observa.
- **Una pregunta general.** "¿Se considera capaz?" predice poco de una tarea concreta.
- **Quedar bien con el instructor.** Se contesta sin nombre, y no lo recoge quien dictó el taller.
- **Obstáculos que no dependen de la persona.** Si no hay agua, sentirse capaz de lavarse las manos no alcanza.

## En R
```r
antes <- c(70, 40, 25, 10); despues <- c(95, 80, 50, 15)
c(mean(antes), mean(despues))               # 36.25 60.00
despues - antes                             # 25 40 25 5
round(100 * c(0.57, 0.34)^2, 1)             # 32.5 11.6
```

## Para el informe
:::anota
"La confianza para hacer el presupuesto pasó de {1:36 a 60, sobre 100}. {2:Subió 40 puntos con ingresos variables y 5 en un mes con enfermedad}. {3:Mide lo que las personas creen que pueden hacer. No se observó si lo hacen}."
1 arriba | el promedio y su escala
2 abajo | por situación
3 abajo | el límite
:::

## Dónde leerlo
- <a href="https://files.eric.ed.gov/fulltext/ED395264.pdf" target="_blank" rel="noreferrer">Pajares, 1996, cómo medir la autoeficacia</a>, abierto, en inglés. Por qué la pregunta tiene que parecerse a lo que se quiere predecir.
- <a href="https://www.imperial.ac.uk/education-research/evaluation/what-can-i-evaluate/self-efficacy/" target="_blank" rel="noreferrer">Imperial College, autoeficacia</a>, abierto, en inglés. "Puedo" frente a "voy a", y a la medida de cada tarea.
