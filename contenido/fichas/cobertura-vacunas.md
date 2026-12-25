---
en: vaccination coverage survey
simbolos: [c, v]
alias: [cobertura de vacunación, vacunas, carné de vacunación, tarjeta de vacunas, encuesta de vacunación, inmunización, treinta por siete, EPI, vaccination coverage]
preguntas: ["¿Qué hago con los niños que no tienen su carné?", "¿Por qué la encuesta y el registro no coinciden?"]
respuesta: "Es la parte de los niños de cierta edad que recibió una vacuna. Sale de dos fuentes que se muestran por separado: el carné y lo que recuerda la madre."
formula: |
  $$V=\n{1}{c}\,\n{2}{v_c}+\n{3}{(1-c)}\,\n{4}{v_m}$$
  1 abajo | niños con el carné a la vista
  2 arriba | de ellos, vacunados según el carné
  3 abajo | niños sin carné
  4 arriba | de ellos, vacunados según la madre
  lee | los vacunados que constan en el carné, más los que recuerda la madre.
figura: cobertura-vacunas
confunde:
  - [cobertura, "**\"El registro dice 104 %, así que están todos.\"** Es falso. El registro divide las dosis aplicadas entre una población proyectada, y las dos partes pueden fallar. La encuesta busca niños y pregunta uno por uno. En la otra ficha se trata la cobertura de un programa."]
---
## La idea
La encuesta busca a los niños en sus casas. Para cada uno hay tres casos:

- **Muestra el carné** y se copia la fecha de cada dosis. Conviene tomarle una foto.
- **No lo tiene** y la madre recuerda si lo vacunaron. Con muchas vacunas distintas, recordar cuál es difícil.
- **No hay ninguna de las dos.** Se busca en el registro de la posta, si se puede.

**Dejar fuera a los que no tienen carné infla la cifra.** Las familias que lo guardan suelen ser las que más vacunan.

**Contarlos como no vacunados la hunde.** Muchos sí lo están.

**Cómo se eligen las casas.** La encuesta clásica usaba 30 zonas y 7 niños en cada una, para un margen de unos 10 puntos. Quien iba al campo elegía las casas, y por eso no era un sorteo. Desde 2015 la OMS pide otra cosa: listar las viviendas, sortearlas en gabinete, volver si no hay nadie, no reemplazarlas y usar pesos. Cambiar una casa por otra más fácil suele inflar la cobertura.

## Un ejemplo resuelto
Son datos inventados. En una encuesta a niños de 12 a 23 meses, el 70 % muestra el carné. De ellos, el 92 % tiene la tercera dosis. De los que no lo muestran, el 60 % la tiene según la madre.
:::anota
$$\n{1}{0.70\cdot0.92}+\n{2}{0.30\cdot0.60}=0.644+0.18=82.4\,\%$$
1 abajo | comprobado con el carné
2 arriba | por lo que recuerda la madre
:::
**La cobertura es 82.4 %, y 64.4 puntos están comprobados.** Usando solo a los que tienen carné saldría 92 %.

**Lo que se informa:** la cifra total, cuánto viene de cada fuente y qué parte mostró el carné. Si el año pasado lo mostró el 50 % y este el 70 %, la comparación necesita ese dato.

## Problemas
### Cobertura con las dos fuentes
El 60 % muestra el carné y el 90 % de ellos está vacunado. De los demás, la madre dice que lo está el 50 %. ¿Cuál es la cobertura?
:::respuesta 74 %
Correcto.
:::
:::si 90
Esa es solo la de los que muestran el carné.
:::
:::si 54
Contaste como no vacunados a todos los que no lo muestran.
:::
:::si 70
Promediaste los dos porcentajes. Los grupos no son del mismo tamaño.
:::
:::pista
Cada porcentaje por el tamaño de su grupo.
:::
:::solución
$$0.60\cdot0.90+0.40\cdot0.50=0.54+0.20=74\,\%$$
:::
### Casa cerrada
En una casa sorteada no hay nadie. La vecina tiene un niño de la edad y está dispuesta a contestar. ¿Qué haces?
:::opciones
- Vuelvo a la casa sorteada en otro horario :: Correcto. Los padres que trabajan todo el día también tienen menos tiempo para ir a la posta.
- Entrevisto a la vecina, que sí está :: Quien está en casa vacuna más. Cambiar una por otra sube la cobertura.
- La anoto como no vacunado :: No se sabe. Se anota como no encontrada.
:::
:::pista
¿En qué se diferencia quien está en casa de quien no?
:::
:::solución
La primera. Se fija de antemano cuántas veces y a qué horas se vuelve.
:::

## Cuándo no vale
- **La edad importa.** Se mide en un grupo que ya debió recibir todas las dosis, casi siempre de 12 a 23 meses. Mezclar edades baja la cifra sin razón.
- **Vacunado no es protegido.** Una dosis antes de tiempo consta en el carné y puede no contar.
- **Un margen de 10 puntos no distingue 85 de 90 %.** Si la pregunta es si se llegó a una meta, se calcula la muestra para eso.
- **El promedio esconde zonas.** Un 90 % puede tener un barrio con 40 %. Con pocos niños por zona no se publica cada una. Ve [[lotes|clasificación por lotes]].
- **Las zonas que no se visitaron** por lejanas o peligrosas suelen ser las menos vacunadas. Se dice cuáles son.
- **Estar vacunado no es estar protegido.** Cuánto protege la vacuna se mide aparte: [[efectividad-vacuna]].

## En R
```r
cobertura <- function(carne, segun_carne, segun_madre) carne * segun_carne + (1 - carne) * segun_madre
c(ejemplo = cobertura(.70, .92, .60), problema = cobertura(.60, .90, .50))     # 0.824 0.74
# Con la base y sus pesos: survey::svyby(~vacunado, ~fuente, diseno, svymean)
```

## Para el informe
:::anota
"El {1:82.4 % de los niños de 12 a 23 meses recibió la tercera dosis}: 64.4 puntos constan en el carné y 18 según la madre. {2:Mostró el carné el 70 %}."
1 arriba | edad y dosis exactas
2 abajo | lo que permite comparar con otra encuesta
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4967442" target="_blank" rel="noreferrer">Encuestas de cobertura: sesgos y mejoras</a>, abierto y en inglés. Por qué las casas reemplazadas inflan la cifra.
- <a href="https://www.technet-21.org/media/com_resources/trl/2445/multi_upload/survey_WHO%20vaccination%20coverage%20cluster%20surveys%20reference%20manual%20briefing%20note.pdf" target="_blank" rel="noreferrer">Resumen del manual de la OMS</a>, abierto y en inglés. Qué cambió frente al método de 30 por 7.
