# 16. Ciencia del aprendizaje

Investigación para la propuesta de Alejandría, 23 de diciembre de 2026. Las dinámicas las lleva el informe 17 y el repaso espaciado el 18; aquí van la estructura de la ficha y del capítulo, y la revisión de la maqueta.

**En una frase:** lo mejor respaldado para matemática es ver un ejemplo resuelto e ir completando tú los pasos, luego practicar mezclado para aprender a elegir la herramienta, con una apuesta corta antes de cada simulación. A la maqueta le faltan las dos primeras cosas, y la tercera está solo en la ficha.

**Cómo se leyó:** las páginas se consultaron con una herramienta que extrae el texto y responde preguntas sobre él. No revisé los PDF hoja por hoja. En cada fuente digo si vi el artículo o solo el resumen. La maqueta se revisó en su código y sus textos, sin abrirla en un navegador.

---

## 1. Lo que cambiaría en la propuesta

Ordenado por impacto.

| # | Cambio concreto | Por qué | Esfuerzo |
|---|---|---|---|
| 1 | **Agregar a cada ficha completa un ejemplo resuelto que se va vaciando.** Primero un problema con todos sus pasos a la vista; luego el mismo tipo con el último paso en blanco; luego con dos en blanco; al final, entero para ti. | Los ejemplos resueltos tienen un efecto medio de 0.48 en matemática. Hoy la maqueta pasa de la explicación al ejercicio. | Medio |
| 2 | **Dos recorridos según la prueba de entrada.** Si fallas, «Aprender»: apuesta, caso pequeño, ejemplo, pasos en blanco. Si aciertas, «Comprobar»: vas directo al problema y el ejemplo se abre solo si lo pides. | La ayuda completa favorece al que empieza (+0.51) y estorba al que ya sabe (−0.43). Gonzalo es ambas cosas: domina la inferencia aplicada y es nuevo en esperanza y varianza. | Medio |
| 3 | **Apostar antes de mover, en todas las simulaciones, y arrancar con la montaña vacía.** Una respuesta cualquiera abre la figura; después la app dibuja tu apuesta encima del resultado. | En un estudio con un simulador de este mismo tema, el razonamiento correcto o bueno llegó a 72 % cuando los alumnos contrastaban su predicción y a 49 % cuando solo exploraban. | Bajo |
| 4 | **Cerrar cada capítulo con una mezcla de 6 a 8 problemas sin título de tema**, incluidos dos del capítulo anterior. La pregunta es primero «¿qué herramienta toca?» y después la cuenta. | Mezclar tipos de problema da 0.34 en matemática. Sirve sobre todo cuando los conceptos se parecen, y desviación, error estándar y margen de error se confunden mucho. | Bajo |
| 5 | **Mostrar tres gráficos apilados con el mismo eje:** la población, tu muestra y los promedios de muchas muestras. | Confundir la distribución de una muestra con la de los promedios es el error que más se repite en este tema. La maqueta no dibuja cómo gasta la muestra. | Medio |
| 6 | **Dos preguntas por concepto en la prueba de entrada**, una de ellas escrita con un número, y un botón «No lo sé». | Con una sola pregunta de tres opciones, quien no sabe acierta 1 de cada 3 veces y se salta justo lo que necesita. Con dos baja a 1 de cada 9; con una escrita, casi a cero. | Bajo |
| 7 | **Cambiar la primera pregunta de la ficha de error estándar.** Empezar por una ciudad enorme (de 100 a 400: baja a la mitad) y recién después contrastar con la de 900. | Hoy la primera pregunta gira en torno a la fracción n/N. Creer que esa fracción manda es, según la revisión, un error persistente. En poblaciones grandes manda n; la fracción pesa en las chicas, como una facultad. | Bajo |
| 8 | **Corregir una cifra del plan.** La sección del hábito cita 0.50 y 0.74 para responder de memoria y espaciar. Son promedios de todo tipo de materias. En matemática son 0.18, sin efecto claro, y 0.28. | Las dos siguen valiendo la pena, pero la app no debería apoyarse solo en ellas. | Bajo |

Si solo se hace una parte, haría 1, 3 y 6 antes de construir la primera ficha: cambian su esqueleto y cuesta más agregarlas después.

---

## 2. Hallazgos con su evidencia

Los tamaños de efecto están en desviaciones estándar. Como referencia, una revisión de 747 ensayos escolares promedió [0.16](https://pmc.ncbi.nlm.nih.gov/articles/PMC10950551). Los números de laboratorio salen más altos, así que no se comparan uno a uno.

### Lo comprobado

| Técnica | Tamaño | Qué significa para la app | Fuente |
|---|---|---|---|
| Ejemplos resueltos, matemática | 0.48 (55 estudios) | Es la pieza que falta. Los ejemplos correctos rinden más que los que traen errores. | [Barbieri y otros, 2023](https://link.springer.com/content/pdf/10.1007/s10648-023-09745-1.pdf), resumen |
| Ir quitando pasos, probabilidad | η² 0.08 y 0.19 en problemas parecidos | Mejor que alternar ejemplo y problema, sin pedir más tiempo. En problemas nuevos solo ganó en uno de los dos experimentos. Vaciar desde el último paso fue más rápido. | [Renkl y otros, 2002](http://www.davidlewisphd.com/courses/EDD8121/readings/2002-Renkl_et_al.pdf), artículo |
| Más o menos ayuda según lo que sabes | +0.51 al que empieza, −0.43 al que sabe (60 estudios) | Dos recorridos. En la duda, dar ayuda: quitársela al que empieza cuesta más. | [Tetzlaff y otros](https://d-nb.info/1398457086/34), artículo |
| Mezclar tipos de problema | 0.34 en matemática, IC 0.11 a 0.57 | Mezcla al cierre, no al estrenar un tema. | [Brunmair y Richter, 2019](https://www.psychologie.uni-wuerzburg.de/fileadmin/06020400/2019/Brunmair_Richter_in_press__2019_META-ANALYSIS_OF_INTERLEAVED_LEARNING.pdf), artículo |
| Mezclar, ensayo grande en aulas | 0.83, IC 0.68 a 0.97 (787 alumnos de unos 12 años) | El efecto se vio un mes después. No midieron el tiempo, y mezclar toma más. | [Rohrer y otros](https://Www.Gwern.net/doc/psychology/spaced-repetition/2019-rohrer.pdf), artículo |
| Mezclar, universitarios en física | 0.40 y 0.91 en pruebas sorpresa | Sin diferencia en los parciales. Los alumnos creyeron que aprendían menos. | [Samani y Pan, 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8589969), artículo |
| Explicarse a uno mismo | 0.55 en general, 0.44 en matemática | Ayuda, con los límites de abajo. | [Bisra y otros, 2018](https://www.Gwern.net/doc/psychology/spaced-repetition/2018-bisra.pdf), artículo |
| Responder antes de estudiar | 0.54 en lo preguntado, 0.04 en lo demás | Una apuesta solo prepara la idea que toca. Hace falta una por concepto. | [St. Hilaire y otros, 2023](https://doi.org/10.3758/s13423-023-02353-8), resumen |
| Texto junto a la figura | 0.63 | Fórmula y figura en la misma vista. La maqueta ya lo hace bien. | [Noetel y otros, 2022](https://files.constantcontact.com/1145f86e901/7bc63268-3738-46ae-9ee0-fbdafb58537f.pdf?rdr=true), artículo |
| Señalar qué mirar | 0.43 | Encender un símbolo y su parte en la figura. Ya está. | Misma fuente |
| Quitar lo entretenido que no enseña | 0.33 | Lo decorativo queda en portada y separadores, no dentro de la figura. | Misma fuente |
| Animación con sentido, o de adorno | 0.40, o −0.05 | Se anima solo lo que explica un cambio. | Misma fuente |
| Color agradable y figuras con carácter | 0.35 | Respalda en algo que lo elegante también ayude, siempre que lo elegante sea la figura útil. | Misma fuente |
| Descubrir sin guía | −0.38 frente a que te lo expliquen; −0.63 frente a ejemplos resueltos | Una figura libre, sin tarea, no enseña sola. | [Alfieri y otros, 2011](https://www.fisme.science.uu.nl/publicaties/literatuur/2011_alfieri_discovery_learning.pdf), artículo |
| Descubrir con guía | 0.30 frente a otras formas de enseñar | Cada figura lleva una tarea concreta. | Misma fuente |

### Sobre simulaciones de muestreo, que es el capítulo 1

- **Mirar no alcanza.** [delMas, Garfield y Chance, 1999](https://informahealthcare.com/doi/full/10.1080/10691898.1999.12131279) usaron un simulador de distribuciones muestrales. Con preguntas guiadas, 16 % acertó el par de gráficos; cuando debían contrastar su predicción, 36 %. Los grupos eran de cursos distintos, no sorteados.
- **La evidencia general es floja.** Una [revisión de 33 estudios](https://pmc.ncbi.nlm.nih.gov/articles/PMC11139845/) no encontró ningún experimento controlado. Sí describe errores muy estables: confundir una muestra con la distribución de promedios, y pensar que importa la fracción n/N más que n. Sobre este último, dice que todavía no hay un método convincente para corregirlo.
- **Primero algo que se pueda contar.** Ver un video de unas manos barajando datos antes del código mejoró la prueba posterior en [dos experimentos chicos](https://uclatall.com/pdfs/Watching%20a%20hands-on%20activity%20improves%20students%E2%80%99%20understanding%20of%20randomness.pdf) (η² 0.14 y 0.10; 33 y 47 alumnos). Otro estudio halló [mejor retención](https://causeweb.org/cause/node/9730) al empezar con material físico. Las cuatro casas de la maqueta cumplen ese papel: conviene que vayan siempre antes que La Ciudad.
- **Simular o usar la fórmula.** En un curso con grupos sorteados, enseñar con simulación mejoró los [intervalos de confianza](https://escholarship.org/content/qt0wm523b0/qt0wm523b0.pdf?t=odeb84) en 0.7 puntos de 10 y no cambió las pruebas de hipótesis. Los autores piden cautela.

### Límites y réplicas fallidas

- **Responder de memoria, en matemática, no está demostrado.** La [revisión de 2025](https://eprints.whiterose.ac.uk/id/eprint/229807) da 0.18 con un intervalo que cruza el cero (7 estudios); espaciar da 0.28 y sí se sostiene. [Tres experimentos](https://pmc.ncbi.nlm.nih.gov/articles/PMC9987560/) con problemas verbales no hallaron nada a la semana. Para conceptos en texto sí funciona: con un pasaje sobre [pruebas de hipótesis](https://pmc.ncbi.nlm.nih.gov/articles/PMC4593518/), quienes practicaron de memoria recordaron 38 % a la semana, frente a 24 % de quienes releyeron.
- **Es un debate abierto.** [Van Gog y Sweller](https://link.springer.com/10.1007/s10648-015-9310-x) dicen que el efecto se apaga con materiales complejos; [Karpicke y Aue](https://link.springer.com/10.1007/s10648-015-9309-3) lo rechazan y culpan al diseño de esos estudios.
- **Pedir explicaciones junto al ejemplo puede restar.** En la misma revisión de ejemplos resueltos, los avisos de «explica este paso» redujeron el beneficio.
- **Explicarse ayuda a entender, no a recordar.** Con [estudiantes de estadística](https://faculty.kutztown.edu/rryan/RESEARCH/pubs/Ryan%20&%20Koppenhofer%202022%20-%20Self%20Explanation%20Aids%20Acquisition%20Not%20Retention.pdf) la ventaja inicial fue clara y un semestre después había desaparecido.
- **Luchar con el problema antes de la explicación** da [0.36 a favor](https://ouci.dntb.gov.ua/works/4KnMgZq7) en una revisión, pero depende de trabajar en grupo y de que la clase parta de lo que intentó cada uno. Cuando faltan esas condiciones, [falla más](https://escholarship.org/content/qt89k7p1wr/qt89k7p1wr.pdf?t=sgiugo). Con temas de muchas piezas juntas, [explicar primero ganó](https://link.springer.com/doi/10.1007/s10648-019-09500-5) en niños de primaria. A mi juicio, una persona sola frente a una app se parece más a este segundo caso.
- **De lo concreto a lo abstracto: resultados mixtos.** Un estudio con [universitarios](https://pcl.sitehost.iu.edu/rgoldsto/courses/cogscilearning/McNeilFyfe12.pdf) favorece ir quitando lo concreto (0.60 a 0.83, hasta tres semanas). Una [revisión conceptual](https://link.springer.com/article/10.1007/s10648-020-09581-7) reúne estudios a favor, en contra y sin diferencia. El hallazgo famoso de que era mejor empezar por lo abstracto [no se replicó](https://edrl.berkeley.edu/wp-content/uploads/2020/08/Trninic-2020-CogSci.pdf): pasó de más de 1.6 a 0.18.
- **Arrastrar no enseña por sí mismo.** Con [funciones](https://pmc.ncbi.nlm.nih.gov/articles/PMC7212367/), la figura en movimiento superó a la fija, pero moverla uno mismo no superó a verla moverse. Eran escolares, en 25 minutos.
- **3D.** Una [revisión](https://www.leibniz-ipn.de/en/research/publications/spatial-ability-its-influence-on-learning-with-visualizations-a-meta-analytic-review) dice que ayuda sobre todo a quien le cuesta imaginar el espacio.
- **Elegir entre opciones o escribir la respuesta.** En [clases universitarias](https://pmc.ncbi.nlm.nih.gov/articles/PMC6288371), escribir ayudó a recordar y elegir no. [Otro estudio](https://pmc.ncbi.nlm.nih.gov/articles/PMC11684041) no encontró diferencia. Ninguno daba la corrección.
- **Corrección.** Una [revisión de 77 experimentos](https://www.leibniz-ipn.de/en/research/publications/effects-of-computer-based-feedback-on-lower-and-higher-order-learning-outcomes) pone primero la que explica y última la que solo dice bien o mal. La maqueta ya explica cada error.
- **Casi todo es con universitarios.** En una [revisión de diez técnicas](https://www.frontiersin.org/articles/10.3389/feduc.2021.581216/full), los adultos fuera de la universidad son el 2 % de los participantes. No encontré ensayos con profesionales que estudien estadística solos.

### Lo que es inferencia mía

- Que estos resultados se trasladen a Gonzalo. Es politólogo, trabaja con encuestas y estudia por gusto; nadie ha probado esto con alguien así.
- El número de problemas de la mezcla, el orden exacto de los pasos y la regla de dos preguntas por concepto. Salen de la evidencia, pero ningún estudio probó esta combinación.
- Que la vista plana convenga para comparar cantidades y la 3D para ubicar manzanas y distritos. Lo resuelve el informe 23.

---

## 3. Ejemplos listos para usar

### 3.1 La ficha completa, paso a paso (recorrido «Aprender»)

El modo Consultar no cambia: todo a la vista. Esto es para Estudiar.

1. **La pregunta y tu apuesta.** Una sola, en palabras de una encuesta. Eliges o dibujas dónde crees que caerá. Cualquier respuesta abre lo que sigue.
2. **El caso que se puede contar.** Cuatro casas, seis muestras. Nada al azar todavía.
3. **La figura, con una tarea.** «Saca una muestra. Ahora diez. Ahora cien.» La montaña empieza vacía y tu apuesta queda marcada encima.
4. **La idea y la fórmula, por piezas.** Una frase; luego cada símbolo entra cuando ya viste lo que mide.
5. **Un ejemplo resuelto.** Tres pasos con nombre, los números a la vista, sin preguntas en medio.
6. **Ahora los pasos son tuyos.** Falta el último; luego faltan dos; luego el problema entero. Si fallas dos veces, vuelve el paso resuelto, sin castigo.
7. **Dónde deja de valer.** Un caso parecido en que la fórmula engaña.
8. **Cierra la figura.** Sin mirar, escribes en una o dos frases por qué ocurre, y comparas con una respuesta modelo. Es la única explicación que se pide en la ficha.

**Recorrido «Comprobar»**, si pasaste la entrada: paso 7, un problema entero y el paso 8. El ejemplo resuelto queda a un botón.

### 3.2 El capítulo, paso a paso

1. **Una pregunta de trabajo** que al inicio no puedes responder bien y al final sí.
2. **Prueba de entrada:** dos preguntas por concepto. Decide el recorrido de cada ficha, no el del capítulo entero.
3. **Fichas nuevas, una por vez.** Cada una con su práctica seguida, sin mezclar todavía.
4. **Fichas de repaso,** en recorrido «Comprobar».
5. **La mezcla:** de 6 a 8 problemas sin título de tema, dos de ellos del capítulo anterior. Un aviso breve: «Aquí vas a acertar menos que en las fichas. Es lo normal y es donde más se aprende.»
6. **El caso completo,** con papel o R, sin pasos sugeridos.
7. **La salida,** que ya está en el plan: volver al capítulo 2 de Lohr y resolver tres ejercicios.

### 3.3 El capítulo 1 con esta estructura

| Ficha | Recorrido | Apuesta de apertura | Lo que sorprende | Dónde deja de valer |
|---|---|---|---|---|
| 1. Población y muestra | Comprobar | Ninguna | | |
| 2. Esperanza | Aprender | De las seis muestras, ¿cuántas aciertan justo el promedio real? | Solo 2 de 6, y aun así el método es insesgado | La casa D nunca abre la puerta: quedan 3, 4 y 5, que promedian 4 y no 5 |
| 3. Varianza | Aprender | La casa de 8 pasa a gastar 12. ¿La varianza sube un poco, el doble o casi el triple? | De 6.67 a 18.67: casi el triple | Varianza de las casas (6.67) frente a la de los promedios (1.67) |
| 4. Por qué n − 1 | Aprender | Si divides entre n, ¿cuántas de las seis muestras quedan por debajo de la varianza real? | 5 de 6. Con n − 1 son 3 de 6 y el promedio es exacto | Corrige la varianza, no la desviación: las desviaciones promedian 2.36 y la real es 2.58 |
| 5. Error estándar | Aprender | En una ciudad enorme pasas de 100 a 400 hogares. ¿Cuánto baja? | A la mitad, no a la cuarta parte | Entrevistar manzanas enteras |
| 6. Intervalo | Comprobar | Lanzas cien encuestas. ¿Cuántas fallan con 95 %? | Cerca de cinco, y no sabes cuáles | Leerlo como probabilidad de un intervalo ya hecho |

### 3.4 Ejemplo resuelto que se vacía: error estándar

**Resuelto.** Ciudad de 900 hogares, entrevistas a 100, S = 10 soles.

- **Lo que varía por hogar entrevistado:** S²/n = 100/100 = 1
- **Lo que queda sin entrevistar:** 1 − 100/900 = 0.889
- **De vuelta a soles:** √(0.889 × 1) = **0.94**

**Falta el último paso.** Empresa de 400 trabajadores, entrevistas a 80, S = 15 puntos.

- S²/n = 225/80 = 2.8125
- 1 − 80/400 = 0.80
- De vuelta a puntos: ____ → **1.5**

**Faltan dos.** Colegio de 400 estudiantes, entrevistas a 40, S = 16.

- S²/n = 256/40 = 6.4
- Lo que queda sin entrevistar: ____ → **0.90**
- De vuelta a puntos: ____ → **2.4**

**Entero.** Instituto de 900 estudiantes, entrevistas a 90, S = 18. Error estándar: **1.8**

Respuestas equivocadas que la app debe reconocer:

| Si escribe (falta uno / faltan dos / entero) | Qué pasó | Qué le dice |
|---|---|---|
| 1.68 / 2.53 / 1.90 | Olvidó la parte sin entrevistar | «Ese sería el error en una población enorme. Aquí ya hablaste con una parte de todos.» |
| 2.25 / 5.76 / 3.24 | No sacó la raíz | «Vas bien, pero eso está al cuadrado. Falta volver a la unidad de la encuesta.» |
| No aplica / 0.80 / 0.60 | Usó n/N en vez de 1 − n/N | «Usaste la parte que ya entrevistaste. La duda viene de los que faltan.» |

### 3.5 Contraste para corregir la idea de la fracción

Apuesta: «Entrevistas a 100 hogares al azar, con S = 10. ¿En qué ciudad tu promedio es más preciso: en una de 900 o en una de 900,000?»

Resultado: 0.94 y 1.00 soles. La segunda es mil veces más grande y el error casi no cambia. Cierre: «Manda cuántos entrevistas. La fracción solo pesa cuando ya hablaste con buena parte de todos.»

### 3.6 Mezcla de cierre del capítulo 1

Un solo caso: instituto de 900 estudiantes, 90 elegidos al azar, promedio 62 puntos, S = 18.

| Pregunta | Herramienta | Respuesta |
|---|---|---|
| ¿Cuánto suele alejarse un estudiante del promedio? | Desviación estándar | 18 puntos |
| Si el sorteo hubiera dado otros 90, ¿cuánto suele alejarse el promedio de la muestra del real? | Error estándar | 1.8 puntos |
| ¿Entre qué valores estimas el promedio del instituto, al 95 %? | Intervalo | De 58.5 a 65.5 |
| Repites el sorteo mil veces y no diez. ¿El error estándar baja? | Número de muestras y tamaño | No. Solo dibujas mejor la misma montaña |
| Los que faltan a clase nunca responden y suelen sacar menos. ¿Más encuestas del mismo tipo lo arreglan? | Sesgo | No. Afinas un número corrido hacia arriba |
| En vez de 90 sueltos, eliges tres aulas enteras. ¿Sirve 1.8? | Ninguna de este capítulo | No. Hace falta el efecto de diseño, capítulo 2 |

### 3.7 Preguntas escritas para la prueba de entrada

Una por concepto, junto a las que ya están en la maqueta.

| Concepto | Pregunta | Respuesta |
|---|---|---|
| Esperanza | Tres casas gastan 1, 3 y 8. Promedia los promedios de todas las parejas. | 4 |
| Varianza | Tu muestra es 4, 6 y 11. ¿Cuál es su varianza? | 13. Si escribe 8.67, dividió entre n |
| Error estándar | Población enorme, S = 12, n = 36. | 2 |
| Intervalo | Promedio 50, error estándar 2, al 95 %. | De 46.1 a 53.9 |

Regla: las dos bien lleva a «Comprobar». Cualquier otra cosa, o «No lo sé», lleva a «Aprender».

### 3.8 Campos para el archivo de cada ficha

```yaml
apuesta:      {pregunta, opciones, idea_que_prepara}   # una por idea nueva
caso_chico:   {datos, que_se_cuenta}
figura:       {tarea, arranca_vacia: true, graficos: [poblacion, muestra, promedios]}
ejemplo:      {enunciado, pasos: [{nombre, cuenta, resultado}]}
practica:     [{pasos_en_blanco: 1}, {pasos_en_blanco: 2}, {pasos_en_blanco: todos}]
errores:      [{valor, que_paso, que_decir}]
no_vale:      {caso, por_que}
cierre:       {por_que, respuesta_modelo}
entrada:      [{concepto}, {numero}]
mezcla:       {herramienta_correcta, se_confunde_con: []}
```

### 3.9 La maqueta, vista con este criterio

**Lo que ya está bien y no tocaría**

- Fórmula y figura en la misma vista, y cada símbolo enciende su parte.
- Un color por cada cosa: población, muestra, estimación y valor real.
- Las cuatro casas antes que La Ciudad.
- Cada opción equivocada tiene su propia explicación.
- «Cuándo vale» dentro de la ficha, y la frase de cómo decir el intervalo.
- El modo Consultar, sin interrupciones.

**Lo que cambiaría**

| Pantalla | Qué pasa hoy | Cambio |
|---|---|---|
| Ficha, Estudiar | El resto aparece solo cuando aciertas. Quien no sabe queda probando opciones; en la de matrices hay que escribir el 8 exacto. | Cualquier apuesta abre la ficha. El acierto se pide al final. |
| Ficha, Estudiar | Al acertar se muestra todo de golpe. El plan decía apuesta, figura y fórmula al final. | Abrir por partes, en el orden de 3.1. |
| Ficha, Estudiar | La montaña y el control de tamaño se ven y se mueven antes de responder. | Mostrarlos después de la apuesta. |
| Ficha y capítulo | Arrancan con 120 y 200 muestras ya sacadas. Nunca ves nacer la montaña. | Empezar en cero: una, diez, cien. |
| Ficha, pregunta | La primera gira en torno a los 900 hogares y la fracción ya entrevistada. | Usar 3.5 como segunda pregunta. |
| Capítulo 1, textos | El párrafo cuenta el resultado antes de la figura («sale justo el verdadero»). | Pregunta antes, figura en medio, explicación después. |
| Capítulo 1, La Ciudad | La fórmula sale con los números puestos y el resultado listo, sin pasos. | Agregar 3.4. |
| Capítulo 1, ejercicio | Un solo tipo, con cinco juegos de números que se repiten. | Agregar la mezcla de 3.6. |
| Prueba de entrada | Cinco preguntas de elegir. Solo error estándar tiene dos. | Sumar las de 3.7. |
| Laboratorio | El título pregunta, pero nadie responde antes de ver. | Una apuesta antes de cambiar el diseño o la cantidad de encuestas. |

---

## 4. Lo que conviene descartar

- **Dejar la figura libre sin una tarea.** Es la forma con peor resultado de las comparadas.
- **Hacerlo luchar largo rato con un problema antes de explicarle.** La apuesta es una pregunta corta, no una tarea de veinte minutos.
- **Un «explica este paso» en cada renglón del ejemplo.** Uno por ficha, al final.
- **Mezclar desde el primer ejercicio.** Los autores del ensayo grande no piden eliminar la práctica seguida, y advierten que mezclar puede ser demasiado difícil sin ella.
- **Ejemplos con errores como entrada a un tema.** Una [revisión de 40 estudios](https://link.springer.com/article/10.1007/s10648-025-10071-x) da resultados contradictorios. Mejor al final, como «encuentra qué está mal», y siempre junto a la versión correcta.
- **Ajustar la app a un «estilo de aprendizaje».** La [revisión de 2024](https://www.frontiersin.org/articles/10.3389/fpsyg.2024.1428732/full) da 0.31 en promedio, pero solo una de cada cuatro medidas muestra el patrón que la teoría necesita.
- **Preguntar «¿sientes que lo aprendiste?» para dar algo por dominado.** La sensación engaña justo cuando la práctica es buena, como se vio al mezclar en física.
- **Más tarjetas de memoria como centro de la app.** Sirven para definiciones; para resolver problemas la evidencia no alcanza.

---

## 5. Qué no se pudo leer o comprobar

- **Solo en resumen:** Barbieri 2023, la revisión de memoria y espaciado en matemática de 2025, St. Hilaire 2023, Mertens 2022 y Sinha y Kapur 2021. Falta el detalle por edad y, en la primera, cuánto restan los avisos de explicar.
- **Un dato que no cuadra:** un avance de 2022 de la misma revisión de ejemplos resueltos da [0.43 y ningún moderador significativo](https://www.cehd.udel.edu/wp-content/uploads/2022/02/Worked-Examples-Meta-Poster_022722_SC.pdf). La versión publicada da 0.48 y sí encuentra diferencias. El efecto principal es sólido; el de los avisos, menos.
- **No abrieron:** el artículo completo sobre material físico antes de simular, el metaanálisis de autoexplicación en matemática de 2017 con sus cifras, y una revista española sobre ejemplos resueltos.
- **En español** encontré poco. Lo más cercano es un [estudio con 54 escolares](https://redined.educacion.gob.es/xmlui/bitstream/handle/11162/240818/Ejemplo.pdf?sequence=1) en Ciencias Sociales: el ejemplo ayudó cuando se parecía mucho a la tarea siguiente y no cuando era lejano.
- **Cálculos:** todos los números de la sección 3 se comprobaron con Python. R no está instalado aquí; el plan pide repetirlos en R antes de usarlos.
- **La maqueta** se leyó en código. Falta verla en un navegador real.

**Decisiones que le tocan a Gonzalo**

1. ¿Acepta que el recorrido de estudio sea más largo que el de consulta? El ejemplo y los pasos en blanco agregan pantallas. Yo lo haría solo en las fichas nuevas para él.
2. ¿Quiere escribir una o dos frases al cerrar cada ficha? Ayuda a entender, no garantiza recordar, y es lo primero que quitaría si le quita ganas.
