---
en: coding open-ended answers with language models
simbolos: ["p̂", q, h, m]
alias: [codificar con IA, inteligencia artificial, ChatGPT para codificar, modelo de lenguaje, clasificación automática de textos, preguntas abiertas, LLM, large language models, text coding]
preguntas: ["¿Puedo codificar respuestas abiertas con IA?", "¿Cuántas respuestas reviso a mano?", "¿Cómo corrijo los errores del modelo?"]
respuesta: "Es pedirle a un modelo que clasifique todas las respuestas y revisar a mano una parte sorteada. Con esa parte se corrige el porcentaje y se calcula el margen."
formula: |
  $$\hat p=\n{1}{q}+(\n{2}{h}-\n{3}{m})$$
  1 abajo | porcentaje del modelo, en todas
  2 arriba | porcentaje de las personas, en la parte revisada
  3 abajo | porcentaje del modelo, en esa misma parte
  lee | lo que dice el modelo en todas, más lo que se equivoca en las que se revisaron.
figura: codificacion-automatica
calculadora: codificacion-automatica
confunde:
  - [kappa, "**\"Coincide con las personas en 90 %, así que uso sus porcentajes.\"** Es falso. Si el 10 % restante se equivoca siempre hacia el mismo lado, el porcentaje se desvía. Kappa dice cuánto coinciden. Esta cuenta corrige el resultado."]
  - [corregir-clasificacion, "Ahí se corrige con la sensibilidad y la especificidad, que pueden venir de otra muestra. Aquí se revisa una parte de las mismas respuestas."]
---
## La idea
Clasificar 5000 respuestas abiertas a mano toma semanas. Un modelo de lenguaje lo hace en minutos, y se equivoca.

**Qué tan bien lo hace.** Un estudio alemán pidió a varios modelos clasificar unas 5000 respuestas en 22 categorías:

- Dos personas entre sí coincidían con un [[kappa]] de 0.91.
- El mejor modelo, sin preparación, con 0.76.
- El mismo modelo, entrenado con unas 4000 respuestas ya clasificadas a mano, con 0.94.
- Fallaban más en "sin motivo" y "no se entiende".

**Importa más hacia dónde falla que cuánto falla.** Otro trabajo simuló un modelo que acierta el 90 % de las veces. Usando sus etiquetas como si fueran ciertas, el intervalo del 95 % contenía el valor real solo el 40 % de las veces.

**La instrucción se fija antes.** Un trabajo de 2025 repitió miles de análisis con textos etiquetados por modelos. Con los mejores, cerca de 3 de cada 10 conclusiones cambiaban frente a las etiquetas humanas. Y probando instrucciones casi siempre aparecía una que daba el resultado buscado.

**Qué se hace.** El modelo clasifica todo. Se **sortea** una parte, y dos personas la clasifican sin ver lo que dijo el modelo. La diferencia en esa parte se suma al total. Es la misma idea del [[estimador-regresion|estimador de regresión]]: un dato barato en todos y uno bueno en unos pocos.

## Un ejemplo resuelto
Son datos inventados. De 5000 respuestas, el modelo pone 24 % en "precio". Se sortean 400 y se revisan:

| | Modelo: precio | Modelo: otra cosa | Total |
|:--|--:|--:|--:|
| Personas: precio | 88 | 36 | 124 |
| Personas: otra cosa | 12 | 264 | 276 |
| Total | 100 | 300 | 400 |

:::anota
$$\n{1}{24}+(\n{2}{31}-\n{3}{25})=30\,\%$$
1 abajo | el modelo, en las 5000
2 arriba | 124 de 400
3 abajo | 100 de 400
:::
**Coinciden en 88 %, y aun así el modelo deja fuera seis puntos.** Se le pasan 36 respuestas y agrega 12.

**El margen** sale de lo que varía la diferencia entre las dos clasificaciones:
:::anota
$$1.96\sqrt{\frac{\n{1}{\tfrac{36+12}{400}}-\n{2}{0.06^2}}{400}}=\pm3.3\text{ puntos}$$
1 arriba | parte en que no coinciden
2 abajo | la diferencia, 6 puntos, al cuadrado
:::
Usando solo las 400 revisadas sería ±4.5. **El modelo no reemplaza la revisión: la hace rendir más.**

## Problemas
### Porcentaje corregido
El modelo pone 40 % en "seguridad". En 200 respuestas sorteadas, el modelo pone 42 % y las personas, 36 %. ¿Cuál es el porcentaje corregido?
:::respuesta 34 %
Correcto.
:::
:::si 36
Ese es el de las 200 revisadas. Vale, y tiene más margen porque ignora lo que el modelo dice de las demás.
:::
:::si 46
Sumaste la diferencia al revés. El modelo pone de más, así que se baja.
:::
:::pista
En la parte revisada, el modelo se pasa por 6 puntos.
:::
:::solución
$$40+(36-42)=34$$
:::
### Respuestas para revisar
El modelo dice qué tan seguro está de cada etiqueta. Alguien propone revisar a mano las 300 más dudosas y corregirlas. ¿Alcanza?
:::opciones
- No: también hay que revisar una parte sorteada entre todas :: Correcto. El modelo puede estar muy seguro y equivocado, y esas nadie las vería.
- Sí, los errores están en las dudosas :: Muchos lo están. Sin mirar las otras no se sabe cuántos faltan.
- Sí, si después el acuerdo es alto en esas 300 :: Habla de esas 300 y no de las 4700 restantes.
:::
:::pista
¿Qué parte de la muestra tiene probabilidad cero de ser revisada?
:::
:::solución
La primera. Se pueden revisar más las dudosas, si a cada una se le da su [[peso]].
:::
### Instrucción elegida
El equipo probó ocho instrucciones. Se quedó con la que daba una diferencia significativa entre hombres y mujeres. ¿Qué problema hay?
:::opciones
- Se eligió por el resultado :: Correcto. Es como hacer ocho análisis y contar uno. Se elige por su acuerdo con las personas.
- Ninguno, si la instrucción es clara :: Puede ser clara y estar elegida porque convenía.
- Ocho son pocas :: Con más intentos es más fácil encontrar una diferencia que no existe.
:::
:::pista
¿Con qué criterio se eligió?
:::
:::solución
La primera. En el informe se dice cuántas se probaron y con qué criterio se eligió: [[plan-analisis]].
:::

## Cuándo no vale
- **El sorteo es la clave.** Revisar las primeras 200 o las más cortas no sirve.
- **La lista de categorías la escriben personas.** Un modelo que la inventa suele juntar cosas que para el estudio son distintas. Ve [[codificacion-temas|codificación en temas]].
- **Cuida los datos.** Una respuesta abierta puede traer nombres y direcciones. Antes de mandarla a un servicio externo se limpia, y se revisa qué permite el consentimiento.
- **El modelo cambia.** Se anota cuál se usó, la fecha y la instrucción exacta. Con otra versión puede salir distinto.
- **Por grupos, la corrección se hace en cada uno.** El modelo puede fallar más con quienes escriben con otra ortografía o mezclan lenguas.
- **Con 200 respuestas en total,** léelas.

## En R
```r
n <- 400; faltan <- 36; sobran <- 12              # errores del modelo en la parte revisada
d <- (faltan - sobran) / n
p <- .24 + d
error <- sqrt(((faltan + sobran) / n - d^2) / n)
round(100 * c(corregido = p, margen = 1.96 * error, solo_revisadas = 1.96 * sqrt(.31 * .69 / n)), 1)   # 30 3.3 4.5
```

## Para el informe
:::anota
"Un modelo de lenguaje clasificó las 5000 respuestas. {1:Dos personas revisaron 400 elegidas al azar, y con ellas se corrigieron los porcentajes}. El precio aparece en el {2:30 % (±3.3 puntos)}."
1 arriba | cómo se controló
2 abajo | corregido, con su margen
:::

## Dónde leerlo
- <a href="https://arxiv.org/pdf/2506.14634" target="_blank" rel="noreferrer">Modelos de lenguaje para respuestas abiertas en alemán (2025)</a>, abierto y en inglés. Compara modelos y maneras de pedírselo.
- <a href="https://arxiv.org/html/2306.04746v3" target="_blank" rel="noreferrer">Egami y otros (2023)</a>, abierto y en inglés. La corrección, para porcentajes y para regresiones.
- <a href="https://arxiv.org/pdf/2509.08825" target="_blank" rel="noreferrer">Riesgos de etiquetar textos con modelos (2025)</a>, abierto y en inglés. Cuánto cambian las conclusiones según el modelo y la instrucción.
