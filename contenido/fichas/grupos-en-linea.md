---
en: online focus groups, remote interviews
simbolos: []
alias: [grupo focal virtual, focus group online, entrevista por zoom, entrevista por videollamada, entrevista a distancia, online focus group, cualitativo remoto]
preguntas: ["¿Un grupo focal por Zoom sirve igual?", "¿Qué se pierde en una entrevista por videollamada?"]
respuesta: "Salen casi las mismas ideas que en persona, con menos palabras y sin parte de lo que se ve. Queda fuera quien no tiene conexión ni un cuarto tranquilo."
formula: |
  $$\text{minutos por persona}=\frac{\n{1}{T}-\n{2}{m}}{\n{3}{k}}$$
  1 arriba | duración de la sesión
  2 arriba | saludos, reglas y moderación
  3 abajo | participantes
  lee | los minutos de la sesión, sin los de quien modera, repartidos entre los participantes.
figura: grupos-en-linea
confunde:
  - [grupos-focales, "**\"A distancia se hace igual, con más gente porque no hay límite de sillas.\"** Es falso: en pantalla se habla por turnos y conviene menos gente. La otra ficha explica cómo se arma y se conduce un grupo. Aquí, qué cambia cuando es por internet."]
---
## La idea
**Qué dicen las comparaciones.** Una revisión de 2024 juntó 45 estudios que hicieron grupos de las dos maneras:

- **Ideas:** casi las mismas. No encontró diferencia por grupo ni por persona.
- **Palabras:** en persona, cada uno habló más.
- **Conversación entre ellos:** en más de la mitad de los estudios que lo describen hubo menos en línea.
- **Desvíos:** en línea se fueron menos por las ramas.

En las entrevistas de a uno pasa algo parecido: a distancia salen temas similares y duran menos. **Los temas delicados son la excepción.** Más de un estudio encontró que por pantalla o por teléfono la gente se anima más.

**Lo que hay que cambiar:**

1. **Menos gente:** 4 a 6 en vez de 8 a 10.
2. **Menos tiempo:** más de 90 minutos frente a una pantalla cansan.
3. **Una segunda persona** para los problemas técnicos y el chat.
4. **Llamar por el nombre.** Nadie sabe a quién le toca.
5. **Una prueba de conexión** el día anterior, y pagar los datos del celular.

**El consentimiento cambia también.** Se avisa que se graba y se pregunta si hay alguien más en el cuarto.

## Un ejemplo resuelto
Son datos inventados. Un grupo en sala de 90 minutos con 8 personas, y uno en línea de 75 con 5. En los dos, la moderación ocupa 20.
:::anota
$$\frac{90-20}{8}=8.8\qquad\frac{75-20}{\n{1}{5}}=11$$
1 abajo | menos gente y más tiempo para cada uno
:::
**El grupo en línea es más corto y le da más tiempo a cada persona.** Para escuchar a 40 personas hacen falta 8 grupos y no 5. Se ahorra en pasajes y local, y se gasta en horas de moderación y análisis.

## Problemas
### Minutos por persona
Un grupo dura 80 minutos, la moderación usa 20 y hay 6 participantes. ¿Cuántos minutos tiene cada uno?
:::respuesta 10
Correcto.
:::
:::si 13.3
Falta descontar los minutos de quien modera.
:::
:::si 60
Es el tiempo de todos juntos.
:::
:::pista
Primero se restan los 20.
:::
:::solución
$$\frac{80-20}{6}=10$$
:::
### Invitados que llegan
Se invita a 40 personas a grupos en línea. El 70 % tiene cómo conectarse y, de ellas, asiste el 75 %. ¿Cuántas participan?
:::respuesta 21
Correcto.
:::
:::si 28
Son las que pueden conectarse. No todas asisten.
:::
:::si 30
Olvidaste a las que no tienen conexión.
:::
:::pista
$40\cdot0.70\cdot0.75$.
:::
:::solución
$$40\cdot0.70\cdot0.75=21$$
:::
### Los que no se conectan
En un estudio sobre atención de salud en zonas rurales, todos los grupos fueron por videollamada. ¿Qué se escribe en el informe?
:::opciones
- Que falta la voz de quienes no tienen conexión, que quizá son los que peor se atienden :: Correcto. Y si se puede, se hacen entrevistas por teléfono o en persona con ellos. La falta de conexión va junto con otras que interesan al estudio.
- Nada, salieron las mismas ideas que saldrían en persona :: Las mismas ideas de quienes sí pudieron conectarse.
- Que los resultados no sirven :: Sirven para el grupo que participó, si se dice cuál es.
:::
:::pista
¿Quién vive lejos y sin señal?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Hay que ver el lugar.** Una cocina, una tienda, una chacra. Una cámara enseña lo que la persona elige.
- **Hay algo que tocar o probar.** Un producto, un folleto, un prototipo de papel.
- **La persona no está sola.** En temas de violencia, alguien puede estar escuchando. Se acuerda antes una palabra para cortar.
- **Son niños pequeños o personas que no usan la herramienta.** Se pierde la sesión en explicar botones.

## En R
```r
c(sala = (90 - 20) / 8, linea = (75 - 20) / 5)                 # 8.75 11.00
c((80 - 20) / 6, 40 * .70 * .75, grupos = ceiling(40 / 5))     # 10 21 8
```

## Para el informe
:::anota
"Se hicieron {1:8 grupos por videollamada, de 5 personas cada uno}. {2:De 57 invitados, 14 no tenían cómo conectarse}. {3:A seis de ellos se los entrevistó por teléfono}."
1 arriba | el modo, con el tamaño
2 abajo | quién quedó fuera
3 abajo | qué se hizo
:::

## Dónde leerlo
- <a href="https://diposit.ub.edu/dspace/bitstream/2445/218803/1/870986.pdf" target="_blank" rel="noreferrer">Chai y otros (2024)</a>, abierto y en inglés. La revisión de 45 estudios sobre grupos.
- <a href="https://researchonline.lshtm.ac.uk/id/eprint/4677150/1/Roberts-etal-2025-Comparing-in-person-and-remote-qualitative.pdf" target="_blank" rel="noreferrer">Roberts y otros (2025)</a>, abierto y en inglés. Entrevistas en persona, por teléfono, por video y por chat.
