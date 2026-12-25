---
en: lead time bias, length bias, overdiagnosis
simbolos: []
alias: [sesgo de adelanto, lead time bias, length bias, sobrediagnóstico, overdiagnosis, tamizaje, detección precoz, despistaje, alerta temprana]
preguntas: ["La supervivencia subió desde que hay chequeos. ¿Sirven?", "¿Cómo se evalúa una alerta temprana?"]
respuesta: "Encontrar antes un problema alarga el tiempo que se vive sabiéndolo, aunque no cambie el final. Se comparan muertes o abandonos entre todos, no entre los detectados."
formula: |
  $$\n{1}{72-68}=4\qquad\n{2}{72-62}=10$$
  1 arriba | años entre el síntoma y la muerte
  2 abajo | años entre el chequeo y la misma muerte
  lee | cuatro años en un caso y diez en el otro, con la misma muerte a los setenta y dos.
figura: deteccion-temprana
confunde:
  - [tiempo-regalado, "Ahí el tiempo de más está antes del tratamiento. Aquí, antes del diagnóstico."]
  - [prevalencia-tamizaje, "Estima cuántos casos hay con una prueba imperfecta. Aquí se pregunta si detectar sirve."]
---
## La idea
Un país empieza a hacer chequeos y la supervivencia a cinco años pasa de 40 % a 70 %. Puede que los chequeos salven vidas. **También puede subir sin que se salve nadie,** por tres caminos:

| Qué pasa | Por qué sube |
|:--|:--|
| **Se adelanta el reloj** | El problema se encuentra seis años antes, y la persona muere el mismo día |
| **Se encuentran casos que no iban a dañar** | Entran a la cuenta personas que habrían vivido igual sin enterarse |
| **Se encuentran los lentos** | Los casos rápidos aparecen entre un chequeo y otro; los lentos esperan |

El segundo tiene un costo real: esas personas reciben un tratamiento que no necesitaban.

**La medida que no se deja engañar es la mortalidad:** cuántas personas mueren, entre todas las invitadas al chequeo, no entre las diagnosticadas.

**Con programas sociales pasa igual.** Una alerta de abandono escolar que marca a más alumnos incluye a muchos que no iban a irse. El porcentaje de "alumnos en riesgo que se quedaron" sube, y se van los mismos.

## Un ejemplo resuelto
**El reloj.** Una persona tiene síntomas a los 68 y muere a los 72: vivió 4 años con el diagnóstico. Con un chequeo a los 62, y la misma muerte a los 72, vivió 10. En una tabla de supervivencia a cinco años pasa de "no" a "sí".

**Los casos de más.** Son datos inventados.

| | Antes | Con chequeos |
|:--|--:|--:|
| Casos que sí avanzan | 1000 | 1000 |
| Casos que nunca habrían dado problemas | | 1000 |
| Vivos a los cinco años | 400 | 1400 |
| **Supervivencia** | **40 %** | **70 %** |
| **Muertes** | **600** | **600** |

:::anota
$$\frac{400+\n{1}{1000}}{1000+\n{2}{1000}}=70\,\%$$
1 arriba | vivos que no corrían peligro
2 abajo | los mismos, ahora también son casos
:::

**Murieron 600 antes y 600 después.** La supervivencia subió 30 puntos.

## Problemas
### Supervivencia con casos de más
En una región había 500 casos y 200 seguían vivos a los cinco años. Con chequeos se agregan 300 casos que no corrían peligro, todos vivos. ¿Cuánto es ahora la supervivencia, en porcentaje?
:::respuesta 62.5 %
Correcto.
:::
:::si 40
Esa era la de antes, $200/500$.
:::
:::si 100
Agregaste los vivos arriba y no los casos abajo.
:::
:::pista
Suma 300 arriba y 300 abajo.
:::
:::solución
$500/800=62.5\,\%$, y no se salvó nadie.
:::
### Lo que sí se compara
Entre 50 000 personas invitadas por sorteo a un chequeo murieron 45 por la enfermedad. Entre otras 50 000 no invitadas, 60. ¿En qué porcentaje bajó la mortalidad?
:::respuesta 25 %
Correcto.
:::
:::si 15
Esas son las muertes de menos. Falta dividir entre 60.
:::
:::si 33
Dividiste entre 45. Se compara con el grupo sin chequeo.
:::
:::pista
$15/60$.
:::
:::solución
$15/60=25\,\%$. En personas: 15 muertes menos entre 50 000, una por cada 3333 invitadas.
:::
### Una alerta en los colegios
Con una alerta nueva, el porcentaje de alumnos "en riesgo" que no abandona pasó de 50 % a 80 %. ¿Funcionó?
:::opciones
- No se sabe sin el número de abandonos entre todos :: Correcto. La alerta pudo marcar a alumnos que no iban a irse.
- Sí, subió 30 puntos :: También sube al marcar a más gente.
- No, porque siguen abandonando algunos :: Puede haber funcionado y quedar abandonos.
:::
:::pista
¿Qué pasa con ese porcentaje si la alerta marca al doble de alumnos?
:::
:::solución
Se mira cuántos abandonan entre todos los matriculados, y se compara con colegios parecidos sin la alerta.
:::

## Cuándo no vale
- **No quiere decir que detectar temprano no sirva.** Hay chequeos que sí bajan las muertes, y se sabe porque se comparó la mortalidad con un sorteo.
- **Si se compara a personas en la misma etapa del problema,** con igual manera de detectarlo, la supervivencia sí informa. Se usa para comparar tratamientos.
- **La mortalidad total** puede tardar muchos años en mostrar una diferencia.

## En R
```r
c(antes = 400 / 1000, despues = 1400 / 2000)         # 0.40 y 0.70
c(1000 - 400, 2000 - 1400)                           # 600 y 600 muertes
(200 + 300) / (500 + 300)                            # 0.625
(60 - 45) / 60; 50000 / 15                           # 0.25 y 3333
```

## Para el informe
"El porcentaje de casos detectados que se recupera subió de 40 a 70 %. El número de muertes no cambió, así que el aumento se debe a que ahora se detectan más casos leves."

## Dónde leerlo
El <a href="https://cancer.gov/about-cancer/screening/research/what-screening-statistics-mean" target="_blank" rel="noreferrer">Instituto Nacional del Cáncer</a> de Estados Unidos explica los tres efectos con dibujos y datos reales. En inglés.
