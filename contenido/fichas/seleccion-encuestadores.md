---
en: interviewer recruitment and training
simbolos: []
alias: [capacitación de encuestadores, reclutar encuestadores, contratar encuestadores, prueba de encuestadores, interviewer training, entrevistas de práctica]
preguntas: ["¿Cuántos encuestadores convoco para quedarme con los que necesito?", "¿Cuántos días dura la capacitación?"]
respuesta: "Se convoca a más personas de las que hacen falta, se capacita con práctica y se escoge al final con una prueba. Quien no la pasa no sale al campo."
formula: |
  $$\text{convocar}=\frac{\n{1}{G}}{\n{2}{a}\cdot\n{3}{(1-r)}}$$
  1 arriba | personas que hacen falta en el campo
  2 abajo | parte que aprueba
  3 abajo | parte que no renuncia
  lee | las que hacen falta, divididas entre la parte que aprueba por la parte que se queda.
figura: seleccion-encuestadores
confunde:
  - [evaluar-capacitacion, "**\"Quien asistió a la capacitación ya está listo.\"** Es falso: asistir no es saber preguntar. En la otra ficha se evalúa si un curso sirvió. Aquí se escoge a la gente."]
---
## La idea
La capacitación hace dos cosas a la vez: enseña y selecciona. Si se contrata a los justos el primer día, después no se puede dejar fuera a nadie.

**Qué dicen las guías.**

- **Cuántos convocar.** Una guía internacional sugiere de 10 a 15 % más, por las renuncias. Si además hay una prueba, hace falta más.
- **Cuántos días.** Depende de la encuesta. Para un cuestionario de hogares largo, el Banco Mundial calcula 10 días como mínimo. Una encuesta europea de salud agrega dos o tres días a la formación básica.
- **Cuánta práctica.** El Afrobarómetro pide al menos seis entrevistas de práctica, y en cada lengua que se vaya a usar.

**Qué se practica.** Leer la pregunta como está, repreguntar sin sugerir, anotar "No sabe", explicar para qué es la encuesta y aceptar un "no".

**La prueba final es una entrevista completa.** Alguien del equipo hace de encuestado con un libreto que tiene trampas: una respuesta ambigua, un salto difícil, una persona que duda. Se compara lo anotado con el libreto. Un examen escrito solo mide si leyeron el manual.

**Un día de repaso a mitad del campo** corrige las mañas que aparecen después.

## Un ejemplo resuelto
Son datos inventados. Hacen falta 30 encuestadores. En encuestas pasadas aprobó el 80 % y renunció el 10 % de los aprobados.
:::anota
$$\frac{30}{\n{1}{0.80}\cdot\n{2}{0.90}}=41.7$$
1 abajo | aprueban
2 abajo | se quedan
:::
**Se convoca a 42.** Los que aprueban y no salen quedan como reserva, con un pago por los días de capacitación. Pagar esos días a todos evita perder a los mejores, que tienen otra oferta.

## Problemas
### Personas por convocar
Hacen falta 24 encuestadores. Aprueba el 75 % y de ellos renuncia el 20 %. ¿A cuántas personas se convoca?
:::respuesta 40
Correcto.
:::
:::si 32
Falta contar las renuncias.
:::
:::si 30
Falta contar a quienes no aprueban.
:::
:::pista
Se quedan 0.75 por 0.80 de los que llegan.
:::
:::solución
$$\frac{24}{0.75\cdot0.80}=40$$
:::
### Errores en la entrevista de prueba
El libreto tiene 50 respuestas. Una persona anotó 41 bien. La regla es sacar al menos 90 %. ¿Cuántas más debió anotar bien para aprobar?
:::respuesta 4
Correcto. Con 45 llegaba.
:::
:::si 9
Son todas las que falló.
:::
:::si 8
Son los puntos que le faltan: 90 menos 82. La pregunta es por respuestas.
:::
:::pista
El 90 % de 50 son 45.
:::
:::solución
$$45-41=4$$
:::
### La sobrina del jefe
Una persona no pasó la prueba, y la recomendó la municipalidad que presta el local. ¿Qué conviene?
:::opciones
- No sale a entrevistar, y se le ofrece otra tarea si la hay :: Correcto. La regla se escribió y se leyó a todos el primer día, así que se puede sostener.
- Sale con una zona fácil :: Haría decenas de entrevistas mal hechas. Ninguna zona es tan fácil.
- Repite la prueba hasta pasar :: Una segunda oportunidad vale si la tienen todos.
:::
:::pista
¿Qué se había dicho antes de empezar?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El equipo es el mismo de siempre.** Igual se practica el cuestionario nuevo. Se convoca a menos.
- **Las partes de aprobados y renuncias vienen de otro lugar.** En una zona alejada hay menos gente disponible. Se deja un margen.
- **Se escoge solo por estudios.** Un título no asegura saber escuchar. La prueba práctica sí lo muestra.
- **Se capacita a 80 personas en una sala.** Nadie practica. Se hacen grupos y se cuida que todos enseñen lo mismo.

## En R
```r
convocar <- function(g, aprueba, renuncia) g / (aprueba * (1 - renuncia))
c(convocar(30, .80, .10), convocar(24, .75, .20))    # 41.66667 40.00000
c(porcentaje = 100 * 41 / 50, faltan = .90 * 50 - 41)   # 82 4
```

## Para el informe
:::anota
"Se convocó a {1:42 personas y aprobaron 34}. La capacitación duró {2:cinco días, con seis entrevistas de práctica por persona}. {3:Salieron al campo 30}."
1 arriba | hubo selección
2 abajo | cuánta práctica
3 abajo | las demás, en reserva
:::

## Dónde leerlo
- <a href="https://ccsg.isr.umich.edu/chapters/interviewer-recruitment-selection-and-training/" target="_blank" rel="noreferrer">Guía de encuestas entre países, Universidad de Michigan</a>, abierta y en inglés. Convocatoria, práctica, pruebas y pagos, con ejemplos de varias encuestas.
- <a href="https://dimewiki.worldbank.org/Training_Guidelines%3A_Content_and_Structure" target="_blank" rel="noreferrer">Guía del Banco Mundial</a>, abierta y en inglés. Agenda de una capacitación, día por día.
