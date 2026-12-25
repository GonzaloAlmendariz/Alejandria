---
en: paradata
simbolos: []
alias: [paradatos, datos del proceso, registro de visitas, marcas de tiempo, paradata, call records, timestamps]
preguntas: ["¿Qué datos guarda la tableta además de las respuestas?", "¿Cómo detecto a un encuestador que va muy rápido?"]
respuesta: "Son los datos de cómo se hizo la entrevista: horas, duración, visitas, lugar. Sirven para vigilar el campo mientras ocurre. Dicen dónde mirar y no prueban nada solos."
formula: |
  $$i=\frac{\n{1}{t_e}}{\n{2}{t}}$$
  1 arriba | duración mediana de un encuestador
  2 abajo | duración mediana de todo el equipo
  lee | el índice es la duración mediana de una persona, dividida entre la del equipo. Uno es lo normal.
figura: paradatos
confunde:
  - [inventadas, "**\"Hizo entrevistas muy cortas, así que las inventó.\"** Es falso como conclusión: pudo tocarle gente que vive sola. En la otra ficha se busca la prueba. Aquí se arma la lista de a quién revisar."]
---
## La idea
La tableta guarda más que las respuestas. Anota a qué hora se abrió cada pantalla, cuántas veces se fue a la casa, si alguien volvió atrás a corregir. **Son datos sobre la encuesta y no sobre la persona.**

| Dato | Para qué sirve |
|:--|:--|
| Hora de inicio y fin | Entrevistas demasiado cortas, o dos a la vez |
| Segundos por pregunta | Preguntas que nadie entiende, o que nadie lee |
| Visitas a cada casa, con hora | Cuándo conviene ir |
| Coordenadas | Si se estuvo ahí |
| Lo que ve el encuestador: rejas, perro, estado de la casa | Quién no contesta |

**Tres usos en el campo:** cada noche, para corregir mañana. A mitad, para mover horarios o gente. Al final, para saber quién no contestó y ajustar pesos.

**Los que escribe una persona fallan más.** Se ha visto que las visitas sin suerte se anotan de menos. La hora que pone el aparato es de más confianza, salvo que tenga mal el reloj.

**También son datos personales.** Las coordenadas llevan a una puerta. Se guardan aparte y no se publican.

## Un ejemplo resuelto
Son datos inventados. La duración mediana del equipo es de 40 minutos. La de Rosa es de 38 y la de Iván, 22.
:::anota
$$\text{Rosa: }\frac{38}{40}=0.95\qquad\text{Iván: }\frac{\n{1}{22}}{\n{2}{40}}=0.55$$
1 arriba | poco más de la mitad
2 abajo | todo el equipo
:::
**A Iván se le revisa primero.** Se mira si sus hogares son más chicos, si contesta mucho "No" en preguntas que abren otras y dónde estaba. Después se vuelve a tres casas. Puede ser que lea muy rápido, y eso se arregla acompañándolo un día.

Se usa la mediana porque una entrevista de tres horas, con almuerzo en medio, movería el promedio.

## Problemas
### Índice de duración
Un encuestador tiene una duración mediana de 27 minutos y el equipo, de 45. ¿Cuánto vale su índice?
:::respuesta 0.6
Correcto.
:::
:::si 1.67
Pusiste al equipo arriba.
:::
:::si 18
Es la diferencia en minutos.
:::
:::pista
27 entre 45.
:::
:::solución
$$\frac{27}{45}=0.6$$
:::
### Tiempo entre dos entrevistas
Una entrevista termina a las 10:12 y la siguiente empieza a las 10:14, a 600 metros. A 5 kilómetros por hora, ¿cuántos minutos toma caminar eso?
:::respuesta 7.2
Correcto. No pudo ser a pie. Se mira la hora de las dos y las coordenadas.
:::
:::si 2
Es el tiempo que pasó según los datos.
:::
:::si 0.12
Son horas. Falta multiplicar por 60.
:::
:::pista
0.6 kilómetros entre 5, por 60.
:::
:::solución
$$\frac{0.6}{5}\cdot60=7.2$$
:::
### Pregunta lenta
La pregunta 14 toma 48 segundos, y las demás, 11. Pasa con todos los encuestadores. ¿Qué se hace?
:::opciones
- Escuchar qué ocurre en esa pregunta y corregirla o explicarla :: Correcto. Si les pasa a todos, el problema está en la pregunta. Una grabación o un acompañamiento lo muestra.
- Quitarla :: Puede ser la más importante. Primero se averigua por qué demora.
- Pedir a los encuestadores que la hagan más rápido :: Se perdería lo que la gente necesita para entenderla.
:::
:::pista
¿Es una persona o son todas?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Se castiga por un número.** El equipo aprende a dejar la tableta abierta para que dure más. Se conversa antes de sancionar.
- **Pocas entrevistas.** Con cuatro, la mediana dice poco.
- **Se compara a quien trabaja en zonas distintas.** Los hogares grandes demoran más. Se compara dentro de la misma zona, o por persona del hogar.
- **Nadie los mira.** Se guardan miles de registros y se abren al terminar, cuando ya no se corrige nada.

## En R
```r
minutos <- data.frame(quien = c("Rosa", "Rosa", "Rosa", "Iván", "Iván", "Iván"), t = c(36, 38, 95, 20, 22, 25))
tapply(minutos$t, minutos$quien, median) / 40        # Iván 0.55, Rosa 0.95
c(27 / 45, .6 / 5 * 60)                              # 0.6 7.2
```

## Para el informe
:::anota
"{1:Cada noche se revisaron la duración, la hora y la ubicación de las entrevistas}. {2:Tres encuestadores quedaron por debajo de 0.6 de la duración del equipo} y {3:se volvió a 15 de sus casas}."
1 arriba | mientras ocurría
2 abajo | la señal
3 abajo | la comprobación
:::

## Dónde leerlo
- <a href="https://ccsg.isr.umich.edu/chapters/paradata-and-other-auxiliary-data/" target="_blank" rel="noreferrer">Guía de encuestas entre países, Universidad de Michigan</a>, abierta y en inglés. Qué se guarda, para qué y con qué cuidado.
- <a href="https://eprints.ncrm.ac.uk/id/eprint/1719/1/Nicolaas_review_paper_jan11.pdf" target="_blank" rel="noreferrer">Nicolaas (2011)</a>, abierto y en inglés. Revisión de los usos, con los errores de cada tipo de dato.
