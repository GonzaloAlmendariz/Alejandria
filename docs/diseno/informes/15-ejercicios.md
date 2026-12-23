# 15. Banco de ejercicios

Informe del 22 de diciembre de 2026. Va con 21 ejercicios completos y el código que los comprueba, en la carpeta `15-ejercicios/`.

**En una frase:** cada ejercicio debería guardar, además de su respuesta, el resultado de cada error común; así la app sabe en qué te equivocaste, y R puede revisar ambas cosas antes de que las veas.

## 1. Lo que cambiaría en la propuesta

Van por impacto. El esfuerzo es para construirlo con Claude Code.

1. **Ningún ejercicio entra sin pasar siete controles** (esfuerzo medio, se arma una sola vez). El plan ya pide que R confirme cada respuesta. Falta decir cómo: la app calcula de una manera, R de otra que no comparte la fórmula, y se prueban todas las variantes, no solo el ejemplo. Lo armé para estos 21: 418 variantes numéricas, sin fallas. También sembré 14 claves equivocadas a propósito, una por ejercicio numérico, y R las detectó todas. Detalle en 3.2.
2. **Cada error conocido lleva su número y su explicación** (medio). En la maqueta, la prueba de entrada da la misma explicación sin importar qué opción equivocada elijas. El ejercicio “cuánta gente más” sí reconoce dos errores, y ese es el modelo que conviene extender a todo: si escribes 0.462 en vez de 0.4, la app responde que olvidaste la corrección por población finita.
3. **Nueve tipos de ejercicio, no dos** (medio). El plan pide por ficha tres de mover y tres de calcular. Con eso se practica la cuenta, pero no lo que haces en el trabajo: leer una salida, elegir un diseño, detectar una conclusión que no se sostiene. Reparto por capítulo en 3.3.
4. **Unas 150 plantillas en total, no seis ejercicios por ficha** (baja el esfuerzo). Una plantilla con números que cambian rinde muchas prácticas. Para la primera versión bastan 12, las del capítulo 1, y siete ya están hechas abajo.
5. **Pistas en tres pasos, y solo si las pides** (bajo). La primera orienta, la segunda da la regla y la tercera deja una sola cuenta. Hoy “Una pista”, en el ejercicio de matrices, entrega de frente adónde va una columna entera. Quien ve la solución recibe números nuevos, y ese intento no cuenta para “dominada”.
6. **Mezclar tipos después del primer contacto** (bajo). Primero, dos o tres seguidos de la misma ficha; luego, prácticas en las que nunca salgan dos iguales juntos y haya que decidir qué toca hacer.
7. **Partir de ShareStats en vez de escribir todo desde cero** (medio). Es un banco abierto con cerca de 5000 ejercicios de estadística en formato de R, con licencia que permite adaptar sin fines comerciales. No revisé si cubre muestreo complejo.

## 2. Hallazgos y evidencia

Leí cada página enlazada; donde solo vi el resumen, lo digo.

### Retroalimentación

- Explicar rinde más que calificar. En un metaanálisis de 40 estudios con computadora, explicar el error tuvo un efecto de 0.49; dar la respuesta correcta, 0.32; decir solo si está bien o mal, 0.05. La ventaja fue mayor en matemática ([Van der Kleij y otros, 2015](https://people.acer.org/en/publications/effects-of-feedback-in-a-computer-based-learning-environment-on-s/), resumen).
- Otro metaanálisis, de 435 estudios, apunta igual: 0.99 para la retroalimentación con mucha información, 0.46 para la correctiva y 0.24 para premios y castigos. Los estudios varían mucho entre sí y el 0.99 sale de solo 42 efectos ([Wisniewski y otros, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC6987456)).
- Evidencia en contra: un experimento universitario con un curso de marketing [no encontró diferencias](https://ris.utwente.nl/ws/files/6806219/effects.pdf) entre tipos de retroalimentación en el examen final. Ayuda, pero no es garantía.
- Las opciones falsas pueden aprenderse como ciertas. Con retroalimentación, inmediata o demorada, eso baja y el recuerdo mejora ([Butler y Roediger, 2008](https://pubmed.ncbi.nlm.nih.gov/18491500/), resumen).

### Pistas

- En 61 estudiantes de secundaria, las pistas a pedido rindieron más que las automáticas tras cada error: efecto de 0.35, con un intervalo de 0.02 a 0.74 ([Razzaq y Heffernan, 2010](https://web.cs.wpi.edu/~nth/pubs_and_grants/papers/2010/ITS/Razzaq%20Hints%20Is%20It%20Better%20to%20Give%20or%20Wait.pdf)). Es un estudio chico y el efecto podría ser casi nulo.
- El provecho depende del contexto: las mismas pistas tempranas mejoraron los aciertos en año escolar y [no en verano](https://pmc.ncbi.nlm.nih.gov/articles/PMC6310403).

### Tipos de ejercicio

- **Encontrar el error:** ayuda poco por sí solo. Un metaanálisis de 42 trabajos da 0.14, y sube cuando se pide o se da una explicación del error ([resumen, 2025](https://fis.tu-dresden.de/portal/en/publications/a-framework-for-learning-from-erroneous-examples-and-metaanalysis-of-empirical-research(113f115d-59d4-43c3-b1c8-52c3c97b0b40).html)). Por eso propongo uno o dos por capítulo, siempre con corrección. Para un tema nuevo rinden más los ejemplos bien resueltos: 0.48 en matemática, y mejor los correctos que los equivocados ([Barbieri y otros, 2023](https://link.springer.com/content/pdf/10.1007/s10648-023-09745-1.pdf)).
- **Explicar:** pedir que uno se explique lo que estudia tuvo un efecto de 0.55 en 64 estudios. Preguntar por el concepto, 0.87; preguntar cómo vas, 0.19 y sin certeza ([Bisra y otros, 2018](https://www.Gwern.net/doc/psychology/spaced-repetition/2018-bisra.pdf)).
- **Elegir el método:** es una habilidad aparte y floja. En un estudio, los estudiantes acertaron la prueba adecuada en 25 % de los casos; en otro, en menos de 45 % (citados en [Allen y otros, 2016](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2016.00188/full)). Entrenar a mirar la estructura y no el tema ayuda ([Quilici y Mayer, 2002](https://www.causeweb.org/cause/node/6872), resumen).
- **Mezclar:** en 787 escolares, practicar mezclado dio 61 % en un examen un mes después, contra 38 % en bloques. También tomó más tiempo ([Rohrer y otros, 2020](https://Www.Gwern.net/doc/psychology/spaced-repetition/2019-rohrer.pdf)). En física universitaria la ventaja se repitió, y los estudiantes [creían estar aprendiendo menos](https://pmc.ncbi.nlm.nih.gov/articles/PMC8589969). Conviene avisarlo en la app.
- **Ordenar código:** según trabajos previos, toma cerca de 70 % del tiempo de escribirlo, con aprendizaje parecido. En una prueba muy chica, de 13 personas, nadie que lo resolvió así pudo luego escribirlo solo ([tesis de Berkeley](https://escholarship.org/content/qt3xk123wk/qt3xk123wk.pdf)). Sirve de puente, no de reemplazo.
- **Opciones:** tres bastan, según un metaanálisis de Rodriguez que leí [a través de esta reseña](https://u.osu.edu/cvmofficeofteachingandlearning/2018/02/02/how-many-options-should-a-multiple-choice-question-have-maybe-just-3/). La cuarta suele ser relleno.

### De dónde sacar errores reales

El inventario más útil es CAOS, un examen de conceptos para el primer curso de estadística. En 763 universitarios, el promedio pasó de 45 a 54 % después del curso, y varios errores crecieron ([delMas y otros, 2007](https://www.stat.auckland.ac.nz/~iase/serj/SERJ6(2)_delMas.pdf)):

| Error | Antes | Después | Ejercicio de abajo |
|---|---|---|---|
| Confundir asignar al azar con elegir la muestra al azar | 36 % | 49 % | c04-sesgo-14 lo prepara |
| Sacar un porcentaje condicional sobre el total de la tabla | 25 % | 33 % | c03-cuadro-08 |
| Leer causa donde hay correlación | 27 % | 36 % | c04-antes-15 |
| Creer que rechazar la hipótesis nula prueba que es falsa | 27 % | 32 % | Falta escribirlo |
| Creer que más valores distintos son más desviación | 27 % | 33 % | Falta escribirlo |
| Ver un problema en generalizar desde 500 casos sorteados | sin dato | más de 62 % | c01-tamano-05 |

- El error contrario también existe: en entrevistas, estudiantes [negaron la causalidad incluso con sorteo](https://ar5iv.arxiv.org/html/1911.00535), repitiendo que correlación no es causa. Con “siempre duda” no basta.
- Intervalos de confianza: 120 investigadores y 442 estudiantes aceptaron en promedio más de tres de seis frases falsas ([Hoekstra y otros, 2014](https://link.springer.com/article/10.3758%2Fs13423-013-0572-3), resumen). Una [réplica crítica](https://pmc.ncbi.nlm.nih.gov/articles/PMC4937803/) señala que todas eran falsas y que faltaba la opción “no sé”. Por eso c01-ic-04 mezcla tres frases que se sostienen y tres que no.
- En español: de 252 estudiantes de ingeniería en México, 15.5 % interpretó bien un intervalo en una salida de computadora ([Olivo y otros](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1160665/Olivio2010Conflictos.pdf)).
- **Tu propio libro:** varios tropiezos de la lectura completa ya son ejercicios aquí, con otros números: la condicional al revés, el antes y después leído como efecto, n contra n − 1 y la probabilidad del intervalo.
- No encontré un inventario de errores sobre muestreo por estratos y conglomerados. Los de los capítulos 2 y 13 los propongo yo, a partir de la fórmula. Conviene anotar los que cometas tú.

### Bancos abiertos y sus licencias

| Banco | Qué aporta | Licencia que vi | Uso |
|---|---|---|---|
| [ShareStats](https://pure.uva.nl/ws/files/288844323/ShareStats.pdf) | Cerca de 5000, en neerlandés o inglés, con revisión de una segunda persona | CC BY-NC-SA 4.0 | Adaptar |
| [MIT 18.05](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets) | 11 tareas con solución, más exámenes | CC BY-NC-SA 4.0 | Adaptar; caps. 1, 3, 8, 11 y 15 |
| [OpenIntro](https://openintro.org/license) | Ejercicios por capítulo; [solo los impares](https://openintro.org/forums/thread?topic=94) traen solución pública | CC BY-SA 3.0 | Adaptar, sin mezclar con los dos anteriores |
| [Biblioteca de WeBWorK](https://webwork.maa.org/wiki/NPL) | Unos 35 000, para tareas en línea. No vi cuántos son de cada tema | CC BY-NC-SA 3.0, salvo que se indique otra | Adaptar; habría que mirar caps. 5 a 7, 11 y 12 |
| [Ejercicios de muestreo del INE de España](https://ine.es/ine/oposiciones/temario_2021/ejercicios_muestreo_completo.pdf) | Libro en español, resuelto paso a paso: estratos, razón, probabilidades desiguales, conglomerados | El PDF no trae licencia. La [web del INE](https://ine.es/dyngs/AYU/es/index.htm?cid=125) usa CC BY 4.0, pero no aclara si alcanza a libros con autor | Solo leer, hasta confirmar |
| [UNED, muestreo](https://www2.uned.es/socioestadistica/Crim/Ejercicios_resueltos_Tema4_Muestreo_Tecnicas_encuesta.pdf) | 14 resueltos, en español | CC BY-NC-ND 4.0 | Solo leer: no permite adaptar |
| [Cuadernillo de J-PAL](https://www.povertyactionlab.org/sites/default/files/4.%20Cuadernillo.pdf) | Casos de Brasil, Colombia y Kenia, en español, sin respuestas | Ninguna a la vista | Solo leer |
| CAOS | Mide conceptos | Pide registro de docentes o investigadores | Tomar los errores, no las preguntas |

Los ejercicios de abajo los escribí de cero. No copian ninguno de estos bancos.

### Cómo evitan errores otros sistemas

- **STACK**, el sistema de matemática para Moodle, guarda pruebas junto a cada pregunta: la respuesta correcta, un caso por cada error que distingue, respuestas mal escritas y una del todo equivocada ([documentación](https://moodle-sciences-24.sorbonne-universite.fr/question/type/stack/doc/en/Authoring/Testing.md)).
- **R/exams** compila cada ejercicio cien veces para buscar valores raros. En su ejemplo encontró soluciones casi siempre cercanas a cero, y una respuesta correcta que nunca era la mayor ni la menor de las opciones, así que [se podía adivinar](https://www.r-bloggers.com/2019/07/stress-testing-dynamic-r-exams-exercises/).
- **Los errores no son raros:** al revisar 300 problemas de un conjunto de matemática escolar muy usado, 26 estaban mal planteados y uno tenía mal la respuesta ([Vendrow y otros, 2025](https://arxiv.org/html/2502.03461v1)). Hubo más enunciados malos que claves malas, y eso R no lo ve.
- **Cambiar números casi no cambia la dificultad.** De más de 300 problemas universitarios, los pocos disparejos solían tener menos de diez valores posibles, porque algunos creaban [casos distintos](https://lagrange.mechse.illinois.edu/pubs/ChZiWeBr2019/), como un signo que cambia.

### Lo que aprendí al construirlos

Son resultados míos, repetibles con los archivos.

- El control de choques descartó ocho de 16 variantes del ejercicio de Bayes: con 80 % de aciertos y 20 % de falsos positivos, dos errores distintos dan el mismo número, 80. La app no habría sabido qué explicarte.
- El ejercicio de ordenar código aceptaba 20 órdenes si se probaba con un solo juego de datos. Con tres juegos quedaron tres, y al exigir que el resultado se repita, dos. Una prueba que pasa no basta.
- La salida de encuestas por manzanas da un error estándar 2.2 veces mayor que el del análisis simple, con los mismos datos.
- Los nueve ejercicios con respuesta que ya trae el plan coinciden con R.

## 3. Listo para usar

### 3.1 Cómo se guarda un ejercicio

Un archivo por ficha, en TypeScript. Lo importante es que la respuesta y los errores son funciones de los mismos números.

```ts
type Ejercicio<P, C> = {
  id: string                    // "c01-ee-03", no cambia nunca
  cap: number; ficha: string
  conceptos: string[]           // los mismos nombres del índice
  tipo: 'calcular' | 'mover la figura' | 'leer una salida' | 'encontrar el error'
      | 'elegir el método' | 'juzgar frases' | 'explicar' | 'programar en R' | 'ordenar'
  forma: 'numero' | 'opcion' | 'linea' | 'clasificar' | 'emparejar' | 'orden' | 'texto' | 'codigo' | 'figura'
  nivel: 1 | 2 | 3 | 4          // reconocer, calcular, decidir, explicar
  parametros: { [k in keyof P]: P[k][] }   // valores permitidos, no un rango libre
  valido?: (p: P) => boolean    // descarta combinaciones raras
  calcula: (p: P) => C          // cuentas intermedias
  enunciado: (p: P, c: C) => string
  respuesta?: (c: C) => number
  decimales?: number; tol?: number; tolRel?: number
  errores: { id: string; valor: (p: P, c: C) => number; dice: (p: P, c: C) => string }[]
  opciones?: { id: string; ok: boolean; t: string; dice: string }[]  // cada opción se explica
  pistas: [Pista, Pista, Pista]
  solucion: (p: P, c: C) => string[]
  fuente?: { obra: string; licencia: string; cambios: string }       // obligatorio si se adaptó
  comprueba: string             // por qué camino lo verifica R
  revision: { r: string | null; lectura: string | null }             // fechas; sin las dos no se muestra
}
type Intento = { ejercicio: string; parametros: unknown; respuesta: string; error?: string;
                 pistas: 0 | 1 | 2 | 3; vioSolucion: boolean; fecha: string }
```

`Intento` guarda qué error cometiste. Con eso, el repaso puede traer otro ejercicio con el mismo tropiezo, y tú puedes ver cuál repites.

**Qué responde la app:**

1. **Acierto:** lo confirma y muestra la solución corta, por si llegaste por otro camino.
2. **Error conocido:** su explicación, sin dar la respuesta. Puedes probar otra vez con los mismos números.
3. **Casi:** si la diferencia parece de redondeo, lo dice y no lo cuenta como error.
4. **Porcentaje o proporción:** si escribes 0.34 donde iba 34, avisa. Vale para todo ejercicio.
5. **Error desconocido:** lo dice con franqueza y ofrece una pista. Lo anota para agregarlo al banco.
6. **Ver la solución:** siempre se puede. Después toca con otros números.

**Las explicaciones escritas** se comparan contigo mismo: la app muestra una respuesta modelo y sus tres ideas, y tú marcas cuáles tenías. Un modelo de lenguaje puede ayudar, pero no poner la nota: en [un curso universitario](https://arxiv.org/html/2511.10819v2) coincidió exacto con la persona en 55 % de los casos y fue más severo en 39 %.

### 3.2 Siete controles antes de mostrar un ejercicio

| Control | Qué detecta | Quién |
|---|---|---|
| 1. Todas las variantes se generan sin huecos ni textos rotos | Divisiones entre cero, “undefined” | App |
| 2. Ningún error conocido queda a menos de dos tolerancias de la respuesta | Dar por bueno un error | App |
| 3. Dos errores nunca dan el mismo número | Explicar el error equivocado | App |
| 4. R obtiene la misma respuesta por otro camino, en cada variante | Claves mal calculadas | R |
| 5. Los textos no dicen “la primera” ni “la anterior” cuando las opciones se barajan | Pistas que señalan a otra opción | App |
| 6. En código, la solución pasa todas las pruebas y cada solución equivocada falla al menos una | Pruebas demasiado fáciles | R |
| 7. Alguien lee el enunciado y lo resuelve sin ver la clave | Preguntas ambiguas o dos respuestas válidas | Tú, u otra sesión de Claude |

**“Otro camino”** quiere decir uno que no repita la fórmula: listar las muestras posibles, contar en una población armada a propósito, correr `lm()` o `svymean()`, o simular. Si la app y R usan la misma fórmula, comparten el error.

**Al corregir una clave** se guarda la fecha y se vuelven a mostrar los intentos afectados. Si la app te marcó mal algo que estaba bien, debe decírtelo.

**Lo que no garantizan:** las cuentas de los dos lados las escribí yo. Si entendí mal un concepto, las dos pueden coincidir y estar mal. Para eso está el control 7, que en estos 21 falta.

### 3.3 Cuántos y de qué tipo

Es mi propuesta, no un dato de los estudios. Cuento plantillas; las que calculan cambian de números.

| Capítulo | Calcular | Mover | Leer | Error | Elegir | Juzgar | Explicar | R | Ordenar | Total | Hechos |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 3 | 3 | 1 | 1 | 0 | 1 | 1 | 1 | 1 | 12 | 7 |
| 2 | 3 | 2 | 2 | 1 | 1 | 0 | 1 | 1 | 0 | 11 | 3 |
| 3 | 3 | 2 | 2 | 1 | 1 | 1 | 1 | 1 | 0 | 12 | 3 |
| 4 | 2 | 2 | 1 | 2 | 1 | 1 | 1 | 0 | 0 | 10 | 2 |
| 5 | 3 | 4 | 0 | 1 | 0 | 1 | 1 | 0 | 0 | 10 | 1 |
| 6 | 3 | 3 | 1 | 1 | 0 | 0 | 1 | 1 | 0 | 10 | 1 |
| 7 | 4 | 3 | 0 | 1 | 0 | 0 | 1 | 1 | 0 | 10 | 1 |
| 8 | 2 | 2 | 3 | 1 | 1 | 1 | 1 | 1 | 0 | 12 | 1 |
| 9 | 2 | 2 | 2 | 1 | 1 | 1 | 1 | 0 | 0 | 10 | 1 |
| 10 | 1 | 2 | 2 | 1 | 2 | 1 | 1 | 0 | 0 | 10 | 1 |
| 11 | 3 | 2 | 0 | 1 | 0 | 0 | 1 | 1 | 0 | 8 | 0 |
| 12 | 3 | 2 | 0 | 1 | 0 | 0 | 1 | 1 | 0 | 8 | 0 |
| 13 | 2 | 1 | 2 | 1 | 1 | 0 | 1 | 1 | 1 | 10 | 0 |
| 14 | 2 | 2 | 1 | 1 | 0 | 0 | 1 | 1 | 0 | 8 | 0 |
| 15 | 2 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 0 | 8 | 0 |
| **Total** | 38 | 33 | 18 | 16 | 8 | 8 | 15 | 11 | 2 | **149** | **21** |

- La prueba de entrada va aparte: cinco preguntas de tres opciones por capítulo, con una explicación para cada opción.
- Los capítulos 5 a 7 llevan más figura y más cuenta. Del 8 al 10 pesan leer y decidir, que es lo que haces en el trabajo.
- Los capítulos 11, 12, 14 y 15 llevan menos: ahí conviene usar las tareas del MIT con papel y lápiz.
- **Una práctica:** cuatro ejercicios de la ficha y dos de fichas anteriores, sin dos seguidos del mismo tipo.
- **Dominada:** la regla del plan sirve. Agregaría que uno de los aciertos no sea de calcular.

### 3.4 Los 21 ejercicios

Cada uno se muestra con sus números de base. “Variantes” dice cuántas combinaciones pasaron los controles.

#### Cuatro casas, un error estándar

`c01-esperanza-01` · capítulo 1, ficha Varianza · calcular · nivel 2 · 8 variantes

Un pueblo tiene cuatro casas que gastan 3, 5, 7 y 13 soles al día. Sorteas dos, sin repetir, y promedias su gasto. ¿Cuál es el error estándar de ese promedio?

**Respuesta:** 2.16

| Si escribes | La app responde |
|---|---|
| 3.06 | Usaste S/√n. Eso vale cuando la población es enorme. Aquí ya visitas a la mitad del pueblo: falta multiplicar la varianza por 1 − 2/4. |
| 4.67 | Esa es la varianza de los seis promedios. El error estándar es su raíz. |
| 4.32 | Eso mide cuánto se diferencian las casas entre sí. La pregunta es cuánto se diferencian los promedios de dos casas. |

**Pistas:**

1. Son solo seis muestras posibles. Podrías escribirlas todas.
2. Calcula primero S², dividiendo entre 3, y luego la varianza del promedio: (1 − n/N) · S²/n.
3. S² = 18.67. Te falta multiplicar por 1/2, dividir entre 2 y sacar la raíz.

**Solución:** El promedio del pueblo es 7 y S² = 56/3 = 18.67. Varianza del promedio: (1 − 2/4) × 18.67 / 2 = 4.67. Error estándar: √4.67 = 2.16 soles.

**Cómo se comprobó:** Se listan las seis muestras y se mide la dispersión de sus promedios, sin usar la fórmula.

#### La cuenta de un colega

`c01-n1-02` · capítulo 1, ficha Por qué n − 1 · encontrar el error · nivel 3 · 7 variantes

Un colega sacó una muestra de tres hogares de una ciudad enorme y quiere estimar la varianza de toda la ciudad. Toca la línea donde se equivoca y escribe el número que debió salir.

1. Datos: 4, 6 y 11. Promedio: 7.
2. Distancias al promedio: −3, −1, 4.
3. Al cuadrado y sumadas: 26.
4. Varianza estimada: 26/3 = 8.67.
5. Error estándar del promedio: √(8.67/3) = 1.7.

**Respuesta:** línea 4, 13

| Si escribes | La app responde |
|---|---|
| 6.5 | Vas en la línea correcta, pero corregiste hacia el otro lado. La muestra se queda corta: hay que agrandar la varianza, así que se divide entre menos. |
| 3.61 | Dividiste bien y además sacaste la raíz. Eso es la desviación estándar; aquí pide la varianza. |
| línea 5 | La línea 5 sale mal, pero solo porque arrastra el número de la 4. Busca dónde empezó. |
| línea 3 | Esa suma está bien. Vuelve a hacerla si quieres; el tropiezo viene después. |
| línea 2 | Las distancias están bien: deben sumar cero, y suman cero. |
| línea 1 | El promedio está bien calculado. |

**Pistas:**

1. Cuatro líneas están bien hechas con lo que reciben. Una usa una regla que no toca.
2. ¿Desde qué centro se midieron las distancias, desde el de la ciudad o desde el de la muestra?
3. Cuando el centro sale de la misma muestra, se divide entre n − 1.

**Solución:** El error está en la línea 4. Las distancias se midieron desde el promedio de la propia muestra, que siempre queda cómodo entre sus datos. Por eso salen cortas y se divide entre n − 1 = 2. Varianza estimada: 26/2 = 13. La línea 5 queda en √(13/3) = 2.08.

**Cómo se comprobó:** var() de R da la varianza. Además se rehace cada línea a partir de la anterior para confirmar que la 4 es la única que falla.

#### Horas de estudio

`c01-ee-03` · capítulo 1, ficha Error estándar · calcular · nivel 2 · 60 variantes

Una facultad tiene 1200 estudiantes. Sorteas 300 y les preguntas cuántas horas estudian por semana. La desviación estándar de las horas en toda la facultad es 8. ¿Cuál es el error estándar del promedio? Usa tres decimales.

**Respuesta:** 0.4

| Si escribes | La app responde |
|---|---|
| 0.462 | Eso sería si la facultad fuera enorme. Ya hablaste con 25 de cada 100 estudiantes, y solo de los demás viene la duda. |
| 0.346 | Aplicaste 1 − n/N fuera de la raíz. Ese factor corrige la varianza; al pasar al error estándar también lleva raíz. |
| 0.231 | Usaste la parte que ya entrevistaste. La duda viene de la parte que falta: 1 − n/N. |

**Pistas:**

1. Empieza por S/√n. ¿Qué cambia si ya entrevistaste a una buena parte de la facultad?
2. La fórmula completa es √(1 − n/N) × S/√n.
3. S/√n = 0.462. Falta multiplicar por √(1 − 300/1200).

**Solución:** Sin corregir: 8/√300 = 0.462. Corrección: √(1 − 300/1200) = 0.866. Error estándar: 0.4 horas.

**Cómo se comprobó:** Se arma una población de N valores con esa S exacta y se obtiene la varianza sumando varianzas y covarianzas de los sorteos, no con la fórmula corta.

#### Seis maneras de leer un intervalo

`c01-ic-04` · capítulo 1, ficha Intervalo de confianza · juzgar frases · nivel 3

Una encuesta por sorteo simple da 34 % de aprobación, con un intervalo al 95 % de 31 a 37 %. Separa las frases que se sostienen de las que no.

| Opción | | Explicación |
|---|---|---|
| Hay 95 % de probabilidad de que la aprobación real esté entre 31 y 37 %. | No | Es la lectura más tentadora. La aprobación real no se mueve y el intervalo ya salió: la contiene o no. El 95 % es de cuántas veces acierta el método. |
| Si repitiera la encuesta igual muchas veces, cerca de 95 de cada 100 intervalos contendrían la aprobación real. | Sí | Sí. Esta es la definición. |
| Si repitiera la encuesta igual muchas veces, cerca de 95 de cada 100 porcentajes caerían entre 31 y 37 %. | No | Aquí se repite el porcentaje, no el intervalo. Tu intervalo está centrado en tu 34 %, que también tiene su propio error. En promedio solo caerían unas 83 de cada 100. |
| El 95 % de los encuestados está entre 31 y 37 %. | No | El intervalo habla del porcentaje de aprobación de toda la población, no de personas sueltas. |
| Con cuatro veces más encuestas, el intervalo tendría más o menos la mitad de ancho. | Sí | Sí. El ancho baja con la raíz del tamaño. |
| Una aprobación real de 40 % encaja mal con estos datos. | Sí | Sí. Está bastante fuera del intervalo: con 40 % real, ver 34 % en esta muestra sería muy raro. |

**Pistas:**

1. Pregúntate en cada frase qué cosa cambia al repetir la encuesta: ¿el valor real, el porcentaje de la muestra o el intervalo?
2. El valor real no cambia nunca. Lo que baila es la muestra, y con ella el intervalo.
3. Son tres las que se sostienen.

**Solución:** Se sostienen tres: que 95 de cada 100 intervalos contendrían la aprobación real, que con cuatro veces más encuestas el ancho baja a la mitad y que un 40 % real encaja mal. Decir “hay 95 % de probabilidad de que esté entre 31 y 37” le da al intervalo ya calculado una probabilidad que es del método. Decir que 95 de cada 100 porcentajes caerían ahí confunde atrapar el valor real con repetir tu resultado. Decir que ahí está el 95 % de los encuestados confunde un porcentaje de la población con las personas.

**Cómo se comprobó:** Simulación: cobertura del intervalo (95 %), porcentaje de réplicas que caen dentro de un intervalo dado (83 %), razón de anchos con n y 4n, y valor p de 40 %.

#### La pregunta de siempre

`c01-tamano-05` · capítulo 1, ficha Error estándar · explicar · nivel 4

Un cliente te dice: “Mil doscientas encuestas alcanzan para un distrito de cien mil personas, pero no para un país de veinticinco millones”. Respóndele en tres o cuatro frases, sin fórmulas.

**Ideas que debe tener:**

- Lo que manda es cuántas personas entrevistas, no qué parte de la población son.
- El tamaño de la población solo pesa cuando entrevistas a una parte grande de ella.
- Hay una condición: que la muestra salga por sorteo y con el mismo diseño en los dos lugares.

**Pistas:**

1. Piensa en probar una sopa. ¿Necesitas más cucharadas si la olla es más grande?
2. ¿Qué parte es 1200 de cien mil? ¿Y de veinticinco millones? ¿Cuánto cambia 1 − n/N entre los dos?
3. Compara los dos errores estándar para una respuesta partida en mitades.

**Solución:** Modelo de respuesta: “Para saber si una sopa está bien de sal importa que esté bien removida y probar una cucharada, no el tamaño de la olla. Con 1200 personas elegidas por sorteo, el error es casi el mismo en un distrito que en un país. El tamaño de la población recién cuenta cuando entrevistas a una buena parte de ella. Lo que sí pide más encuestas es querer resultados separados por región.” En números, para una respuesta partida en mitades: error estándar de 1.43 puntos en el distrito y 1.44 en el país.

**Cómo se comprobó:** Los dos errores estándar, calculados con la distribución hipergeométrica exacta.

#### Tu propia función ee()

`c01-codigo-06` · capítulo 1, ficha Error estándar · programar en R · nivel 3

Escribe una función ee(x, N) que reciba los datos de una muestra aleatoria simple y el tamaño de la población, y devuelva el error estándar del promedio. Si no se indica N, debe suponer una población enorme.

```r
ee <- function(x, N = Inf) {
  
}
```

**Respuesta:**

```r
ee <- function(x, N = Inf) {
  n <- length(x)
  sqrt((1 - n / N) * var(x) / n)
}
```

Pruebas ocultas:

- `ee(c(2, 4), 4)` da 0.7071
- `ee(c(3, 5, 7, 13))` da 2.1602
- `ee(c(3, 5, 7, 13), 4)` da 0
- `ee(c(10, 12, 17), 12)` da 1.8028

| Solución equivocada | La app responde |
|---|---|
| `sd(x) / sqrt(length(x))` | Funciona con una población enorme, pero ignora N. Prueba ee(c(3, 5, 7, 13), 4): entrevistaste a todos y debería dar 0. |
| `{ n <- length(x); sqrt((1 - n / N) * mean((x - mean(x))^2) / n) }` | Dividiste la varianza entre n. var() ya divide entre n − 1. |
| `{ n <- length(x); (1 - n / N) * sd(x) / sqrt(n) }` | La corrección quedó fuera de la raíz. |

**Pistas:**

1. Necesitas tres piezas: n, la varianza de x y la corrección.
2. n sale de length(x) y la varianza, de var(x).
3. Arma todo dentro de una sola raíz: sqrt((1 - n / N) * ...).

**Solución:** `n / Inf` da 0 en R, así que la corrección desaparece sola cuando no indicas N.

**Cómo se comprobó:** Se ejecuta la solución contra las cuatro pruebas y se confirma que cada solución equivocada falla al menos una.

#### Arma un bootstrap

`c01-boot-07` · capítulo 1, ficha Error estándar · ordenar · nivel 2

Ya tienes una muestra en x. Ordena estas líneas para estimar el error estándar de su promedio con bootstrap. Sobra una.

```r
  promedios[i] <- mean(otra)
promedios <- numeric(2000)
  otra <- sample(x)
sd(promedios)
for (i in 1:2000) {
set.seed(7)
}
  otra <- sample(x, replace = TRUE)
```

**Respuesta:**

```r
set.seed(7)
promedios <- numeric(2000)
for (i in 1:2000) {
  otra <- sample(x, replace = TRUE)
  promedios[i] <- mean(otra)
}
sd(promedios)
```

Sobra `otra <- sample(x)`. Sin replace = TRUE solo barajas los mismos datos. El promedio sale siempre igual y la dispersión da cero.

**Pistas:**

1. Antes de repetir algo hace falta un lugar donde guardar los resultados.
2. Dentro del bucle van dos pasos: volver a sortear y anotar el promedio.
3. La línea que sobra es la que no puede dar un promedio distinto.

**Solución:** El orden de arriba funciona. También vale crear promedios antes de set.seed(): la app acepta los dos.

**Cómo se comprobó:** Se ejecutan los 5040 órdenes posibles de las siete líneas, con menos repeticiones, y se listan los que dan el resultado correcto.

#### ¿Porcentaje de quiénes?

`c03-cuadro-08` · capítulo 3, ficha Probabilidad condicional · leer una salida · nivel 2 · 126 variantes

Datos inventados de una encuesta sin pesos.

| | Cree que la economía mejorará | No lo cree |
|---|---|---|
| Confía en el Congreso | 60 | 40 |
| No confía | 240 | 460 |

Entre quienes creen que la economía mejorará, ¿qué porcentaje confía en el Congreso? Usa un decimal.

**Respuesta:** 20

| Si escribes | La app responde |
|---|---|
| 60 | Ese es el porcentaje al revés: de quienes confían, cuántos creen que mejorará. La palabra que manda es “entre”: ese grupo va abajo en la división. |
| 7.5 | Dividiste entre toda la encuesta. La pregunta se queda solo con quienes creen que mejorará. |
| 12.5 | Ese es el porcentaje que confía entre todos. Falta quedarte solo con la primera columna. |

**Pistas:**

1. Tapa con la mano a quienes la pregunta deja fuera.
2. Te quedas con una sola columna. ¿Cuánto suma?
3. La columna suma 300. De esas personas, ¿cuántas confían?

**Solución:** Creen que mejorará: 60 + 240 = 300 personas. De ellas confían 60: 60/300 = 20 %. Leído al revés daría 60 %. Los dos números son ciertos y responden preguntas distintas.

**Cómo se comprobó:** Se arma la base persona por persona y se filtra con prop.table().

#### El filtro del programa

`c03-bayes-09` · capítulo 3, ficha Teorema de Bayes · calcular · nivel 3 · 8 variantes

En un distrito, 10 de cada 100 hogares cumplen los requisitos de un programa. El cuestionario que usas como filtro reconoce a 90 de cada 100 que los cumplen, pero también deja pasar a 20 de cada 100 que no. De cada 100 hogares que pasan el filtro, ¿cuántos cumplen de verdad? Usa un decimal.

**Respuesta:** 33.3

| Si escribes | La app responde |
|---|---|
| 90 | 90 es al revés: de los que cumplen, cuántos pasan. Te piden, de los que pasan, cuántos cumplen. |
| 81.8 | Trataste a los dos grupos como si fueran del mismo tamaño. Solo 10 de cada 100 hogares cumplen, así que los que pasan por error salen de un grupo más grande. |
| 9 | Esos son los que cumplen y pasan, contados sobre todos los hogares. Falta dividir entre los que pasan. |

**Pistas:**

1. Imagina mil hogares y repártelos en grupos.
2. De mil hogares, 100 cumplen y 900 no. ¿Cuántos de cada grupo pasan el filtro?
3. Pasan 90 que cumplen y 180 que no.

**Solución:** De mil hogares, 100 cumplen y 900 no. Pasan el filtro 90 de los que cumplen y 180 de los que no: 270 en total. Cumplen de verdad 90/270, es decir, 33.3 de cada 100.

**Cómo se comprobó:** Se crea una población de cien mil hogares con esas proporciones exactas y se cuenta.

#### Antes de salir a campo

`c03-muestra-10` · capítulo 3, ficha Tamaño de muestra y poder · calcular · nivel 3 · 11 variantes

Vas a evaluar un taller con un sorteo: la mitad lo recibe y la otra mitad no. Quieres poder detectar una mejora de 5 puntos en un puntaje cuya desviación estándar es 20, con 5 % de significancia a dos colas y 80 % de poder. ¿Cuántas personas necesitas en cada grupo?

**Respuesta:** 252

| Si escribes | La app responde |
|---|---|
| 126 | Te salió la mitad. Comparas dos promedios y los dos tienen error, así que las varianzas se suman: falta un 2. |
| 123 | Usaste solo el 1.96. Con esa muestra detectarías el efecto la mitad de las veces. Falta sumar 0.84, que es lo que pide el 80 % de poder. |
| 504 | Ese es el total de los dos grupos. La pregunta es por cada uno. |

**Pistas:**

1. El efecto debe ser unas 2.8 veces el error estándar de la diferencia: 1.96 por la significancia y 0.84 por el poder.
2. El error estándar de la diferencia es S · √(2/n).
3. Despeja n en 5 = 2.8 × 20 × √(2/n).

**Solución:** n = 2 × (1.96 + 0.84)² × 20² / 5². Sale 251.2, y se redondea hacia arriba: 252 por grupo, 504 en total. power.t.test() de R da una o dos personas más porque usa la t. La app acepta las dos respuestas.

**Cómo se comprobó:** power.t.test() y búsqueda directa del menor n que llega a 80 % de poder con la normal.

#### Cien y cien

`c02-pesos-11` · capítulo 2, ficha Pesos · calcular · nivel 2 · 36 variantes

Una provincia tiene 8000 hogares urbanos y 2000 rurales. Sorteaste 100 en cada zona. Tiene internet el 80 % de tus hogares urbanos y el 30 % de los rurales. ¿Qué porcentaje de hogares de toda la provincia tiene internet?

**Respuesta:** 70

| Si escribes | La app responde |
|---|---|
| 55 | Promediaste las dos zonas como si fueran iguales. En tu muestra pesan lo mismo, pero en la provincia 80 de cada 100 hogares son urbanos. |
| 40 | Cruzaste los pesos: le diste a la zona rural el tamaño de la urbana. |

**Pistas:**

1. ¿A cuántos hogares de la provincia representa cada hogar urbano que encuestaste? ¿Y cada rural?
2. Cada urbano representa a 80 hogares y cada rural, a 20.
3. Multiplica el porcentaje de cada zona por la parte de la provincia que vive en ella y suma.

**Solución:** Peso de cada hogar urbano: 8000/100 = 80. De cada rural: 2000/100 = 20. Con internet: 80 × 80 + 30 × 20 = 7000 hogares. Sobre 10000 hogares, 70 %.

**Cómo se comprobó:** svymean() del paquete survey, con los 200 casos, sus estratos y sus pesos.

#### ¿Cuánto valen tus aulas?

`c02-deff-12` · capítulo 2, ficha Efecto de diseño · calcular · nivel 2 · 64 variantes

Encuestas a 25 estudiantes en cada una de 40 aulas sorteadas: 1000 en total. En lo que mides, la correlación intraclase es 0.05. ¿A cuántos estudiantes elegidos por sorteo simple equivale tu muestra?

**Respuesta:** 455

| Si escribes | La app responde |
|---|---|
| 444 | Casi. Cada estudiante se parece a los otros de su aula, no a sí mismo: va m − 1 y no m. |
| 674 | Dividiste entre la raíz. La raíz sirve para el error estándar; para el tamaño equivalente se divide entre el efecto de diseño completo. |
| 2200 | Multiplicaste. Compañeros de aula se parecen, así que tu muestra vale menos de lo que parece, no más. |

**Pistas:**

1. ¿Aprendes lo mismo del estudiante 25 de un aula que del primero?
2. Efecto de diseño: 1 + (m − 1) · ρ.
3. El efecto de diseño es 2.2. Tu muestra vale el total dividido entre ese número.

**Solución:** Efecto de diseño: 1 + 24 × 0.05 = 2.2. Muestra equivalente: 1000/2.2 = 455 estudiantes. Vale con aulas del mismo tamaño, muchas más aulas de las que sorteaste y un número igual de encuestas por aula.

**Cómo se comprobó:** Se escribe la matriz de covarianzas completa de los k × m estudiantes, se obtiene la varianza del promedio y se despeja la muestra simple con esa misma varianza.

#### Dos salidas, un informe

`c02-salida-13` · capítulo 2, ficha Efecto de diseño · leer una salida · nivel 3

Entrevistaste a 20 hogares en cada una de 30 manzanas sorteadas. Un asistente analizó el gasto diario de dos maneras:

```
> svymean(~gasto, simple)
       mean     SE
gasto 23.08 0.2767

> svymean(~gasto, por_manzanas, deff = "replace")
          mean       SE   DEff
gasto 23.07950  0.60441 4.7714
```

¿Qué error estándar va en tu informe y por qué?

| Opción | | Explicación |
|---|---|---|
| El segundo, porque reconoce que las entrevistas vinieron por manzanas. | Sí | Sí. Los vecinos se parecen, y la segunda cuenta lo toma en consideración. |
| El primero, porque es más preciso. | No | Es más chico, no más preciso. Supone 600 hogares elegidos uno por uno, y tú elegiste 30 manzanas. |
| Cualquiera, porque el promedio sale igual. | No | El promedio coincide porque todos pesan lo mismo. Lo que cambia es cuánto puedes confiar en él. |

**Pistas:**

1. ¿Qué se sorteó: hogares o manzanas?
2. La primera línea no sabe que hay manzanas. ¿La segunda sí?
3. DEff dice cuántas veces crece la varianza por entrevistar en grupos.

**Solución:** El segundo. El error estándar pasa de 0.28 a 0.60 soles: 2.2 veces más. El efecto de diseño es 4.8, así que tus 600 entrevistas valen lo que unas 126 por sorteo simple.

**Cómo se comprobó:** La salida es de survey, con datos simulados y semilla fija. La cuenta del efecto de diseño sale de los mismos objetos.

#### Ver los dos mundos

`c04-sesgo-14` · capítulo 4, ficha Sesgo de selección · calcular · nivel 3 · 17 variantes

En este mundo inventado puedes ver lo que nunca se ve: el puntaje de cada persona con el taller y sin él.

| Persona | Sin taller | Con taller | ¿Fue? |
|---|---|---|---|
| A | 8 | 10 | Sí |
| B | 9 | 11 | Sí |
| C | 10 | 12 | Sí |
| D | 4 | 6 | No |
| E | 5 | 7 | No |
| F | 6 | 8 | No |

Un informe compara a quienes fueron con quienes no y anuncia la diferencia. ¿Cuántos puntos de esa diferencia no son del taller?

**Respuesta:** 4

| Si escribes | La app responde |
|---|---|
| 6 | Esa es la diferencia completa que anuncia el informe. Una parte sí es del taller: réstala. |
| 2 | Eso es lo que el taller sí logró en cada persona. Te preguntan por el resto. |
| −4 | El tamaño está bien y el signo no. ¿Quiénes habrían sacado más sin taller? |

**Pistas:**

1. ¿Qué puntaje observa el informe para A? ¿Y para D?
2. Compara a los dos grupos en un mundo donde nadie fue al taller.
3. Sin taller, el primer grupo habría promediado 9 y el segundo, 5.

**Solución:** El informe ve 11 contra 5: 6 puntos. El taller suma 2 a cada persona. Los otros 4 ya estaban ahí: quienes fueron habrían sacado más aun sin taller. Eso es sesgo de selección. Con sorteo, ese término vale cero en promedio.

**Cómo se comprobó:** Se calcula la diferencia observada y se le resta el efecto. Además se recorren las 20 asignaciones posibles por sorteo: su diferencia promedio es igual al efecto.

#### El valor p no sabe de causas

`c04-antes-15` · capítulo 4, ficha Contrafactual · encontrar el error · nivel 3

Un informe dice: “Los 80 estudiantes del taller pasaron de 52 a 61 puntos en el año (p < 0.001). El taller subió el puntaje en 9 puntos”. ¿Cuál es el problema principal?

| Opción | | Explicación |
|---|---|---|
| No se sabe cuánto habrían subido en ese año sin el taller. | Sí | Sí. El valor p dice que el cambio no es puro ruido. No dice de dónde vino. |
| Ochenta estudiantes son muy pocos. | No | Con 80 la mejora se distingue bien del azar. Con 80 000 el problema seguiría igual. |
| Hay que exigir un valor p todavía menor. | No | Un valor p más chico daría más seguridad de que hubo un cambio, y seguiría sin decir quién lo causó. |

**Pistas:**

1. Separa dos preguntas: ¿subieron? ¿subieron por el taller?
2. ¿Qué más pasa en la vida de un estudiante durante un año?
3. Imagina a 80 estudiantes parecidos que no fueron al taller. ¿Se habrían quedado en 52?

**Solución:** Falta un grupo de comparación. El informe usa el puntaje de antes como si fuera lo que habría pasado sin taller. En una simulación con un taller que no sirve para nada y estudiantes que suben 9 puntos solos en el año, el valor p sale por debajo de 0.001 prácticamente siempre.

**Cómo se comprobó:** Simulación con efecto cero y crecimiento natural de 9 puntos: se cuenta cuántas veces p < 0.001.

#### El terreno estirado

`c05-area-16` · capítulo 5, ficha Determinante · calcular · nivel 2 · 30 variantes

Una matriz manda la flecha roja a (3, 1) y la azul a (1, 2). Dibujas en la hoja un terreno de área 4. ¿Qué área ocupa después de aplicar la matriz?

**Respuesta:** 20

| Si escribes | La app responde |
|---|---|
| 28 | Sumaste los dos productos. Van restados: ad − bc. |
| 5 | Ese es el factor. Tu terreno medía 4, no 1. |

**Pistas:**

1. Todas las figuras de la hoja crecen en la misma proporción.
2. Esa proporción es el determinante: ad − bc, sin signo.
3. El determinante es 5.

**Solución:** Determinante: 3 × 2 − 1 × 1 = 5. Área nueva: 5 × 4 = 20.

**Cómo se comprobó:** Se transforman las esquinas de un cuadrado de esa área y se mide el área del cuadrilátero con sus coordenadas.

#### La sombra de y

`c06-proy-17` · capítulo 6, ficha Proyección · calcular · nivel 3 · 5 variantes

Quieres acercarte a y = (6, 1, 5) usando solo múltiplos de x = (1, 2, 2). ¿Por qué número hay que multiplicar a x para quedar lo más cerca posible de y?

**Respuesta:** 2

| Si escribes | La app responde |
|---|---|
| 3 | Promediaste y/x en cada posición. Así todas pesan igual, y para acercarse a y cuentan más las posiciones donde x es grande. |
| 2.4 | Dividiste las sumas. Eso hace que los errores sumen cero, pero no que sean lo más chicos posible. |
| 18 | Ese es el producto x · y. Falta dividirlo entre x · x. |

**Pistas:**

1. El punto más cercano es donde lo que sobra queda perpendicular a x.
2. Perpendicular quiere decir producto cero: x · (y − b x) = 0. Despeja b.
3. x · y = 18 y x · x = 9.

**Solución:** b = (x · y)/(x · x) = 18/9 = 2. Lo que sobra: (4, −3, 1). Su producto con x da cero, y por eso no hay nada más cerca. Es una regresión sin intercepto. Con más columnas la idea es la misma.

**Cómo se comprobó:** lm(y ~ 0 + x), y el producto del residuo con x.

#### El mejor resumen

`c07-minimo-18` · capítulo 7, ficha Máximos y mínimos · calcular · nivel 2 · 6 variantes

Tus datos son 2, 3 y 10. Buscas un solo número c que los resuma, de modo que (2 − c)² + (3 − c)² + (10 − c)² sea lo más chico posible. ¿Cuánto vale c?

**Respuesta:** 5

| Si escribes | La app responde |
|---|---|
| 3 | Ese es el del medio, y gana cuando sumas distancias sin elevar al cuadrado. El cuadrado castiga más a los lejanos y jala el resumen hacia ellos. |
| 6 | Ese punto está a mitad de camino entre el menor y el mayor, y se olvida del tercero. |

**Pistas:**

1. En el punto más bajo de la curva, la pendiente es cero.
2. La derivada de (a − c)² respecto de c es −2(a − c). Súmalas e iguala a cero.
3. Queda 15 − 3c = 0.

**Solución:** Derivada: −2 × [(2 − c) + (3 − c) + (10 − c)] = 0. Entonces 3c = 15 y c = 5: el promedio. La segunda derivada es 6, positiva, así que es un mínimo. Por eso la regresión, que minimiza cuadrados, predice promedios.

**Cómo se comprobó:** optimize() busca el mínimo sin conocer la derivada.

#### Lo que falta en la regresión

`c08-omitida-19` · capítulo 8, ficha Variable omitida · calcular · nivel 3 · 25 variantes

En la regresión completa, un año más de estudios se asocia con 3 soles más de gasto diario, y vivir en la ciudad, con 5 soles más. Además, por cada año más de estudios, la proporción que vive en la ciudad sube 0.2. Si olvidas incluir la ciudad, ¿qué coeficiente saldrá para los estudios?

**Respuesta:** 4

| Si escribes | La app responde |
|---|---|
| 3 | Ese es el coeficiente de la regresión completa. Al sacar la ciudad, los estudios cargan también con lo suyo. |
| 2 | Restaste el sesgo. La regresión corta suma lo que la variable ausente aportaba por el camino de los estudios. |
| 1 | Eso es solo el sesgo. Falta el coeficiente que ya tenían los estudios. |
| 8 | Sumaste todo el efecto de la ciudad, como si un año de estudios te mudara seguro. Solo cambia esa parte. |

**Pistas:**

1. La variable que falta no desaparece: su efecto se cuela por la que se parece a ella.
2. Coeficiente corto = coeficiente largo + efecto de lo omitido × cuánto cambia lo omitido con los estudios.
3. Lo que se cuela vale 1.

**Solución:** Sesgo: 5 × 0.2 = 1. Coeficiente de la regresión corta: 3 + (1) = 4 soles. El signo del sesgo es el producto de dos signos: el del efecto omitido y el de su relación con los estudios.

**Cómo se comprobó:** Se construye una base donde esas relaciones son exactas y se corre lm() con y sin la ciudad.

#### Dos grupos, dos años

`c09-did-20` · capítulo 9, ficha Diferencias en diferencias · calcular · nivel 2 · 15 variantes

Un programa llegó en 2025 a unos distritos y a otros no. Este es el porcentaje de niños con control de salud al día:

| | 2024 | 2025 |
|---|---|---|
| Con programa | 40 | 58 |
| Sin programa | 42 | 52 |

Si sin el programa los dos grupos hubieran cambiado igual, ¿cuántos puntos aportó el programa?

**Respuesta:** 8

| Si escribes | La app responde |
|---|---|
| 18 | Eso es todo lo que subieron los distritos con programa. Los otros subieron 10 sin recibir nada. |
| 6 | Comparaste solo 2025. Los dos grupos ya partían de lugares distintos. |
| 28 | Sumaste los dos cambios. El del grupo sin programa hace de contrafactual: se resta. |

**Pistas:**

1. ¿Cuánto habrían subido los distritos con programa si no lo hubieran recibido? Mira a los otros.
2. Calcula primero cuánto cambió cada grupo.
3. Con programa: 18. Sin programa: 10.

**Solución:** Con programa: 58 − 40 = 18. Sin programa: 52 − 42 = 10. Diferencia de los cambios: 8 puntos porcentuales. Todo descansa en el supuesto del enunciado. Con años anteriores podrías ver si los dos grupos venían cambiando al mismo ritmo.

**Cómo se comprobó:** Coeficiente de la interacción en lm(y ~ programa * año).

#### Cuatro programas, cuatro caminos

`c10-metodo-21` · capítulo 10, ficha Elegir el diseño · elegir el método · nivel 4

Une cada situación con la estrategia que mejor la aprovecha. Fíjate en cómo entró la gente al programa, no en el tema.

| Situación | Estrategia | Por qué |
|---|---|---|
| Una beca se da a quienes sacan 60 puntos o más. Tienes el puntaje exacto de todos y sus ingresos cinco años después. | Regresión discontinua | Hay un corte: quienes sacaron 59 y 61 se parecen en casi todo. |
| Se sortearon vales para una capacitación. Solo la mitad de los ganadores fue, y quien no ganó no pudo entrar. Quieres el efecto de asistir. | Variable instrumental | El sorteo empuja a asistir y no debería afectar el ingreso por otra vía. Responde por quienes asistieron gracias al vale. |
| Una región subió su salario mínimo y la vecina no. Tienes empleo de las dos regiones, varios años antes y después. | Diferencias en diferencias | Hay antes y después en los dos lados, y los años previos dejan revisar si venían parejos. |
| Un programa voluntario ya terminó. Tienes una sola encuesta posterior, con edad, estudios y distrito de quienes fueron y quienes no. | Emparejamiento | No hay sorteo, corte ni medición previa. Solo queda comparar personas parecidas, y confiar en que lo que no mediste no importa. Es el supuesto más fuerte de los cuatro. |

**Pistas:**

1. En cada caso pregunta: ¿por qué unos entraron y otros no?
2. Busca tres señales: un puntaje de corte, un sorteo, un antes y después.
3. La que no tiene ninguna de las tres señales es la del emparejamiento.

**Solución:** Beca, regresión discontinua. Vales, variable instrumental. Salario mínimo, diferencias en diferencias. Programa voluntario, emparejamiento.

**Cómo se comprobó:** Cuatro simulaciones con efecto verdadero 2: en cada una, la comparación directa se equivoca y la estrategia de la clave recupera el efecto.

### 3.5 Archivos

En `informes/15-ejercicios/`:

- `banco.mjs`: las 21 plantillas. Se pasan casi directo a TypeScript.
- `exportar.mjs`: genera las variantes y aplica los controles de la app. Usa solo Node.
- `comprobar.R`: rehace todo por otro camino. Usa `jsonlite` y `survey`, y tarda unos segundos.
- `comprobacion.txt`: lo que salió el 22 de diciembre, con R 4.3.3.

```
node exportar.mjs && LC_ALL=C.UTF-8 Rscript comprobar.R
```

## 4. Lo que conviene descartar

- **Mostrar solo “correcto” o “incorrecto”:** casi no enseña.
- **Generar ejercicios con IA en el momento:** nadie los revisa antes de que los veas. Que Claude los escriba sí, pero pasan los controles y quedan guardados.
- **Rangos libres de números:** traen poblaciones de 137 personas y respuestas de cero. Mejor listas cortas elegidas a mano.
- **Cuarta opción de relleno, y “todas las anteriores”.** Solo entra una opción si corresponde a un error que alguien comete.
- **Muchos ejercicios de encontrar el error:** su efecto es chico y con temas nuevos rinden más los ejemplos correctos.
- **Copiar CAOS o los ejercicios de Lohr:** los primeros piden registro y los segundos tienen derechos. De Lohr se cita el número y se resuelve en papel.
- **Usar Moodle, STACK o Numbas como motor:** sirven de modelo, pero traen su propia interfaz y la tuya ya tiene carácter. [Numbas](https://github.com/numbas/Numbas) corre en el navegador y es de código abierto, por si algún día hace falta.
- **Correr R dentro de la app en la primera versión:** el ejercicio de programar puede esperar. Mientras tanto se copia a RStudio con sus pruebas. Más adelante, [quarto-live](https://r-wasm.github.io/quarto-live/exercises/grading.html) muestra cómo revisar código de R en el navegador.
- **Pasar ejercicios de tu libro sin revisar:** la lectura completa halló cinco claves mal y una pregunta sin opción correcta. Pueden entrar por los mismos siete controles.

## 5. Lo que falta

**No pude leer o comprobar:**

- El artículo de Rodriguez sobre tres opciones y el detalle por frase de Hoekstra. Usé una reseña y el resumen.
- Un estudio de Granada sobre intervalos de confianza, que no abrió.
- Cuántos ejercicios de ShareStats tratan muestreo, y la licencia escrita en cada archivo. No abrí su repositorio.
- Si los ejercicios se entienden bien. Nadie los ha resuelto todavía, y ninguno se probó dentro de la maqueta.
- La mayoría de los estudios son con escolares o universitarios de primer curso. Tú llegas con experiencia, así que los tamaños de efecto son una guía, no una promesa.

**Le toca a Gonzalo:**

1. **Resolver los siete del capítulo 1 sin mirar la clave.** Es la mejor prueba: donde dudes de lo que pide el enunciado, el ejercicio está mal escrito. Lo sugiero antes de escribir los cinco que faltan.
2. **Decidir si se adapta material con licencia NC-SA** (ShareStats, MIT, WeBWorK). Para uso personal no hay problema. Si algún día publicas la app, esas partes salen con la misma licencia y no se pueden cobrar. Si quieres esa puerta abierta, conviene escribir todo de cero, como estos 21.
