---
en: live video interviewing, video-mediated interview
simbolos: []
alias: [encuesta por Zoom, entrevista por videollamada, videollamada, entrevista remota, live video interview, CAVI, video-assisted interviewing]
preguntas: ["¿Da lo mismo entrevistar por videollamada que en persona?", "¿Qué se gana con una encuesta por Zoom?"]
respuesta: "Es una entrevista en vivo por videollamada. La persona contesta con más cuidado que sola frente a una página, y se guarda más lo delicado."
formula: |
  $$i=\frac{\n{1}{n}}{\n{2}{a\cdot c\cdot e}}$$
  1 arriba | entrevistas que hacen falta
  2 abajo | aceptan, se conectan y terminan
  lee | los invitados son las entrevistas que hacen falta, entre la parte que acepta, por la que se conecta, por la que termina.
figura: entrevista-video
confunde:
  - [grupos-en-linea, "**\"Es una reunión por internet, como un grupo.\"** Es falso: aquí se hace el mismo cuestionario a cada persona por separado. En la otra ficha se conversa entre varios para entender un tema."]
---
## La idea
Una persona se conecta a la hora acordada y un encuestador le hace el cuestionario, con cara y voz. **Se ahorra el viaje y se conserva a alguien que explica, espera y nota la duda.**

**Qué cambia en las respuestas.** Un estudio de Estados Unidos comparó 1067 entrevistas: por videollamada, en una página web común y con videos grabados de los mismos encuestadores.

| | Videollamada | Página web |
|:--|--:|--:|
| Marcó lo mismo en todo un cuadro | 1.7 % | 7.7 % |
| Redondeó alguna cifra | 86.9 % | 82.0 % |
| Dejó alguna pregunta sin contestar | 4.3 % | 0.5 % |
| Minutos | 9.9 | 6.8 |

**Se gana atención y se pierde un poco de franqueza.** Delante de alguien, la gente contó cosas algo menos delicadas y se saltó más las preguntas sensibles. Para una cifra exacta redondeó más: no quiere hacer esperar mientras busca el recibo.

**La experiencia gustó.** De 1 a 5, la videollamada recibió 4.66 y la página web 4.27.

**Lo difícil fue conseguir gente.** El equipo probó primero con direcciones sorteadas y casi nadie aceptó la videollamada. Terminó con personas de listas de voluntarios. Solo a la mitad no le falló nada técnico.

## Un ejemplo resuelto
Son datos inventados. Se necesitan 270 entrevistas. Acepta una cita el 40 % de los invitados, se conecta el 60 % de ellos y termina el 90 %.

:::anota
$$\frac{270}{\n{1}{0.40}\cdot\n{2}{0.60}\cdot\n{3}{0.90}}=1250$$
1 abajo | dan una hora
2 abajo | aparecen
3 abajo | llegan al final
:::
**Hay que invitar a 1250 personas.** Se agendan 500 citas y 200 quedan vacías.

**La cita vacía cuesta.** El encuestador estuvo esperando. Si un recordatorio el mismo día sube la conexión de 60 a 75 %, bastan 1000 invitados y 400 citas.

**Cuándo elegirla:**

- Entrevistas largas, con láminas o pantallas que mostrar.
- Personas repartidas en muchas ciudades: directores, especialistas, gente que migró.
- Seguimiento de quienes ya conocieron al equipo en persona.

## Problemas
### Invitaciones necesarias
Hacen falta 90 entrevistas. Acepta el 30 %, se conecta el 75 % y todos terminan. ¿A cuántas personas se invita?
:::respuesta 400
Correcto.
:::
:::si 300
Falta contar a los que no se conectan.
:::
:::si 120
Falta contar a los que no aceptan.
:::
:::pista
$90/(0.30\cdot0.75)$.
:::
:::solución
$$\frac{90}{0.225}=400$$
:::
### Tiempo de espera
Se agendaron 80 citas. No se conectó el 35 %, y en cada una el encuestador esperó 15 minutos. ¿Cuántas horas se perdieron?
:::respuesta 7
Correcto.
:::
:::si 20
Contaste las 80 citas. Solo se pierde en las que no se conectaron.
:::
:::si 13
Usaste el 65 %, que son las que sí se conectaron.
:::
:::pista
28 citas de 15 minutos.
:::
:::solución
$$\frac{80\cdot0.35\cdot15}{60}=7$$
:::
### Preguntas delicadas
Una entrevista por videollamada incluye cinco preguntas sobre consumo de drogas. ¿Qué conviene?
:::opciones
- Enviar un enlace en ese momento para que las conteste sola :: Correcto. El encuestador espera en la llamada y no ve las respuestas.
- Hacerlas rápido, al final :: Sigue habiendo alguien mirando.
- Quitarlas :: Se pierde el dato, y hay cómo preguntarlo.
:::
:::pista
¿Qué hace que alguien se guarde una respuesta?
:::
:::solución
La primera. En una entrevista en persona se hace lo mismo pasando la tableta.
:::

## Cuándo no vale
- **Población general.** Hace falta conexión estable, un aparato con cámara y un lugar a solas. En la zona rural eso deja fuera a mucha gente.
- **La casa se ve.** Alguien puede estar escuchando fuera de cámara. Se pregunta si está a solas y se permite apagar el video.
- **Se graba sin avisar.** Grabar exige un permiso aparte, dicho antes de empezar.
- **Las cifras del estudio** son de voluntarios con más estudios que el promedio y de nueve encuestadores. Pueden cambiar en otro lugar.

## En R
```r
invita <- function(n, a, c, e) ceiling(round(n / (a * c * e), 6))
invita(270, 0.40, 0.60, 0.90)                                  # 1250
invita(270, 0.40, 0.75, 0.90)                                  # 1000
80 * 0.35 * 15 / 60                                            # 7 horas
```

## Para el informe
:::anota
"{1:Se hicieron 270 entrevistas por videollamada, de 31 minutos en promedio}. {2:Se invitó a 1250 personas y se conectaron 300}. {3:Las preguntas de salud se contestaron en un enlace aparte}."
1 arriba | qué se hizo
2 abajo | cuánta gente quedó en el camino
3 abajo | cómo se cuidó lo delicado
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10506842" target="_blank" rel="noreferrer">Conrad y otros, video en entrevistas de encuesta, 2023</a>, abierto, en inglés. Calidad de las respuestas y experiencia de quien contesta.
