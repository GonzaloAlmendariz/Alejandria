---
en: call attempts, contact strategy
simbolos: ["c_k"]
alias: [número de visitas, cuántas veces volver a una casa, intentos de contacto, hora de la visita, callbacks, call attempts, mejor hora para encuestar, casa sin nadie]
preguntas: ["¿Cuántas veces vuelvo a una casa?", "¿A qué hora encuentro a la gente?"]
respuesta: "Cada visita a otra hora encuentra a parte de los que faltaban. Con cuatro queda sin contacto cerca de una de cada diez casas."
formula: |
  $$\text{sin contacto}=\n{1}{(1-c_1)}\,\n{2}{(1-c_2)}\cdots\n{3}{(1-c_k)}$$
  1 abajo | no estaban la primera vez
  2 arriba | tampoco la segunda
  3 abajo | ni la última
  lee | la parte de casas donde nadie abrió en ninguna de las visitas.
figura: visitas-contacto
confunde:
  - [reemplazos, "**\"Si no hay nadie, se pasa a la casa de al lado.\"** Es falso. Así la muestra se llena de gente que para en su casa. En la otra ficha se ve qué reemplazos se aceptan. Aquí, cómo hacer que falten pocos."]
---
## La idea
Tocas y nadie abre. No es un rechazo: trabajan. **Si no vuelves, la encuesta sale con más jubilados y menos gente que trabaja.**

**Volver a la misma hora no sirve de mucho.** Quien trabaja de día no está el martes a las 10 ni el miércoles a las 10.

**Datos de Gran Bretaña,** primera visita, parte de las casas donde se halló a alguien:

| | Mañana | Tarde | Noche |
|:--|--:|--:|--:|
| Martes | 45 % | 52 % | **67 %** |
| Sábado | 50 % | 53 % | 61 % |
| Domingo | 57 % | 60 % | 65 % |

**Cada visita rinde menos.** En ese estudio, la primera halló a alguien en el 52 % de las casas, la segunda en el 42 % de las que quedaban, la tercera en el 38 % y la cuarta en el 33 %. Las que quedan son las más difíciles.

**En el Perú las horas pueden ser otras.** En una zona rural la gente sale a la chacra temprano. Se mira en los registros de campo de estudios anteriores, y se pregunta al dirigente.

## Un ejemplo resuelto
Con esas cuatro cifras:
:::anota
$$0.48\cdot0.58\cdot0.62\cdot\n{1}{0.67}=0.116$$
1 arriba | la cuarta vez, 67 de cada 100 tampoco
:::
**Después de cuatro visitas quedan sin contacto 12 de cada 100 casas.** Con una sola, 48.

**Cuánto trabajo es.** De 100 casas, todas reciben la primera visita, 48 la segunda, 28 la tercera y 17 la cuarta. Son **193 visitas**, casi dos por casa. El presupuesto se calcula con ese número y no con 100.

**Una regla escrita.** "Hasta cuatro visitas, en al menos dos días distintos, una de noche y una en fin de semana." Se anota la fecha, la hora y el resultado de cada una.

## Problemas
### Casas sin contacto
En la primera visita se halla a alguien en el 60 % de las casas. En la segunda, en el 50 % de las que quedaban. ¿Qué porcentaje queda sin contacto?
:::respuesta 20 %
Correcto.
:::
:::si 50
Ese es el 50 % de las que quedaban. Falta pasarlo a todas las casas.
:::
:::si 30
Calculaste la mitad de las 60 que ya se habían hallado. Se vuelve a las otras 40.
:::
:::pista
Quedan 40 de cada 100 después de la primera.
:::
:::solución
$$0.40\cdot0.50=0.20$$
:::
### Visitas para el presupuesto
Se sortean 200 casas. En la primera visita se halla a alguien en la mitad. Se vuelve una sola vez a las demás. ¿Cuántas visitas son en total?
:::respuesta 300
Correcto.
:::
:::si 400
Contaste dos visitas a todas. Solo se vuelve donde no hubo nadie.
:::
:::si 200
Falta la segunda vuelta.
:::
:::pista
A 100 casas hay que volver.
:::
:::solución
$$200+100=300$$
:::
### Regla de visitas
Un equipo dice que hizo cuatro visitas a cada casa. Los registros muestran que fueron el mismo día, entre las 9 y las 12. ¿Vale?
:::opciones
- No, cuenta casi como una sola visita :: Correcto. Si la familia trabaja de día, las cuatro fallan por la misma razón.
- Sí, cumplió con cuatro :: La regla busca encontrar a la gente. Cuatro toques en una mañana no la encuentran.
- Sí, si la casa parecía habitada :: Eso muestra que faltó volver.
:::
:::pista
¿Qué tienen en común las cuatro horas?
:::
:::solución
La primera. La regla fija días y horas distintas, y se revisa con la hora del equipo.
:::

## Cuándo no vale
- **La casa está vacía o es un negocio.** No se vuelve. Se averigua con un vecino y se anota.
- **Volver es peligroso.** De noche en ciertas zonas no se visita. Se busca el fin de semana, y se dice en el informe.
- **Abrieron y dijeron que no.** Eso es un rechazo, y se trata de otra manera. Ve [[presentacion-puerta|presentación en la puerta]].
- **Llegar cuesta un día de viaje.** El equipo se queda en el pueblo dos noches en vez de volver.

## En R
```r
c4 <- c(.52, .42, .38, .33)
round(cumprod(1 - c4), 3)                        # 0.480 0.278 0.173 0.116
round(100 * sum(c(1, cumprod(1 - c4)[1:3])))     # 193
c(100 * .4 * .5, 200 + 200 * .5)                 # 20 300
```

## Para el informe
:::anota
"Se hicieron {1:hasta cuatro visitas por vivienda, en días y horas distintas}. En el {2:11 % no se halló a nadie}. {3:De las entrevistas completas, el 38 % se logró después de la primera visita}."
1 arriba | la regla
2 abajo | lo que quedó
3 abajo | lo que se habría perdido
:::

## Dónde leerlo
- <a href="https://www.scb.se/contentassets/ca21efb41fee47d293bbee5bf7be7fb3/interviewers-calling-strategies-on-face-to-face-interview-surveys.pdf" target="_blank" rel="noreferrer">Un estudio sobre las horas de visita en Gran Bretaña</a>, abierto y en inglés. De ahí salen las dos series de cifras.
