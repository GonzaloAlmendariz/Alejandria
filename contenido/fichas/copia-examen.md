---
en: answer copying detection
simbolos: []
alias: [copia en exámenes, detectar copia, plagio en una prueba, answer copying, trampa en exámenes, respuestas iguales, fraude en una prueba]
preguntas: ["Dos alumnos tienen casi las mismas respuestas. ¿Copiaron?", "¿Puedo buscar copias en toda la base?"]
respuesta: "Coincidir en respuestas correctas es normal. Lo raro es coincidir en muchos errores iguales. Aun así, al revisar miles de pares algunos coinciden por azar."
confunde:
  - [inventadas, "Allí se buscan entrevistas inventadas, con la misma lógica: parecidos que no deberían ocurrir."]
  - [muchas, "Es la razón por la que un par muy raro no prueba nada si se buscó entre miles."]
---
## La idea
Dos buenos alumnos tienen casi todas las respuestas iguales, porque son las correctas. **Los errores informan más.** Una pregunta tiene varias maneras de fallarse, y dos personas que trabajan aparte no eligen siempre la misma.

**La cuenta básica.** Se toman las preguntas que los dos fallaron. Se calcula con qué probabilidad marcarían la misma opción equivocada, y se compara lo que se espera con lo que hubo.

Esa probabilidad no es uno entre el número de opciones. Hay errores muy comunes, que eligen casi todos los que fallan. Se saca de las respuestas de los demás alumnos.

**El problema de buscar.** Con 200 alumnos hay 19 900 pares. Algo que por azar pasa una vez en mil pasará unas veinte veces. Un parecido que aparece buscando entre todos vale mucho menos que uno entre dos alumnos que se sentaron juntos.

**Ninguna cuenta prueba una copia por sí sola.** Los especialistas lo repiten: sirve para decidir dónde mirar. Después se revisan la ubicación en el aula, los videos o los borradores.

## Un ejemplo resuelto
Dos alumnas fallaron las mismas 15 preguntas y marcaron la misma opción equivocada en 12. Por lo que marcan los demás, la probabilidad de coincidir en un error es 0.4. Son datos inventados.
:::anota
$$\text{se esperan }\n{1}{15\cdot0.4}=6,\text{ con desviación }\n{2}{\sqrt{15\cdot0.4\cdot0.6}}=1.9$$
1 arriba | errores que coinciden por azar
2 abajo | la de una binomial
:::

Doce o más ocurre por azar con probabilidad 0.0019: dos veces en mil.

**Si se sentaron juntas y por eso se las comparó,** es un indicio fuerte. **Si salieron de revisar a 200 alumnos,** se esperan $19\,900\cdot0.0019=38$ pares así, sin que nadie copie.

## Problemas
### Pares en un aula
Se comparan las respuestas de todos los pares de un aula de 30 alumnos. ¿Cuántos pares son?
:::respuesta 435 0 pares
Correcto.
:::
:::si 900
Ahí cada alumno se compara consigo mismo, y cada par cuenta dos veces.
:::
:::si 870
Falta dividir entre dos: Ana con Beto es el mismo par que Beto con Ana.
:::
:::pista
$30\cdot29/2$.
:::
:::solución
$870/2=435$.
:::
### Falsas sospechas
En un examen con 60 alumnos se revisan todos los pares y se marca a los que tienen un parecido que por azar ocurre el 1 % de las veces. ¿Cuántos pares se marcan si nadie copia?
:::respuesta 17.7 0.1 pares
Correcto.
:::
:::si 0.6
Eso aplica el 1 % a los alumnos. Lo que se revisa son pares.
:::
:::pista
Hay $60\cdot59/2$ pares.
:::
:::solución
$1770\cdot0.01=17.7$. Casi dieciocho pares de inocentes.
:::
### Qué hacer con un par sospechoso
Un programa marca a dos alumnos que se sentaron en extremos opuestos del salón. ¿Qué se hace?
:::opciones
- Buscar otra evidencia antes de hablar con ellos, y anotar que salió de revisar todos los pares :: Correcto. Puede ser azar, o el mismo profesor particular que les enseñó el mismo error.
- Anularles la prueba, porque la probabilidad es muy baja :: Es baja para un par elegido antes. Entre miles, alguno tenía que salir.
- Descartarlo, porque estaban lejos :: También se copia por teléfono. No se descarta, se investiga.
:::
:::pista
¿Cómo se llegó a ese par?
:::
:::solución
Acusar en falso hace un daño grande. La estadística señala y la decisión necesita otra prueba.
:::

## Cuándo no vale
- **Quienes estudiaron juntos** cometen los mismos errores sin copiar. Un mal docente enseña el mismo error a toda el aula.
- **Si se copiaron las correctas,** los errores iguales no lo muestran.
- **Los alumnos con pocos aciertos** coinciden más, porque fallan más. La probabilidad se calcula según su nivel.
- **Es mejor evitarlo.** Dos versiones con las preguntas en otro orden quitan casi todo el problema.

## En R
```r
sum(dbinom(12:15, 15, .4))                             # 0.0019
choose(200, 2) * sum(dbinom(12:15, 15, .4))            # 38 pares por azar
choose(30, 2); choose(60, 2) * .01                     # 435 y 17.7
```

## Para el informe
"Se revisaron 435 pares. Tres tuvieron más errores iguales de lo esperado y se entregaron a la dirección para que los revise. Este análisis no demuestra que haya habido copia."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5965521" target="_blank" rel="noreferrer">artículo de 2017 sobre cambios sospechosos de respuestas</a> compara varios métodos y recuerda que ninguno basta sin otra evidencia. En inglés.
