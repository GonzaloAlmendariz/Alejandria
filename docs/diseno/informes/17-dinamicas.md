# 17. Dinámicas con resultados

Investigación para Alejandría, 22 de diciembre de 2026 (hora de Lima).

**En una frase:** mover una figura no enseña por sí solo. Lo que tiene evidencia es apostar antes de ver, chocar con el resultado, recibir la explicación después y resolver algo parecido sin la figura. Las ocho dinámicas de este informe siguen ese orden.

Los números se comprobaron con la misma ciudad de la maqueta. El código está en `17-dinamicas-verificacion.js`, junto a este archivo, y corre en pocos segundos. Los pueblos, los programas y los precios son inventados.

## 1. Lo que cambiaría en la propuesta

Van de mayor a menor impacto.

### 1.1 Un mismo recorrido para todas las dinámicas
- **Cambio:** seis pasos fijos. **Encargo** (qué hay que decidir), **apuesta** (un número o un dibujo, y cuán seguro estás), **salida** (un solo resultado, como en la vida real), **revelación** (la línea roja y las mil repeticiones), **explicación** (una frase tuya y luego la de la app) y **gemelo** (un problema parecido, sin figura).
- **Dónde:** el laboratorio y el modo Estudiar. El modo Consultar queda libre, sin apuesta ni espera.
- **Por qué:** en un simulador de promedios, el buen razonamiento llegó a 49 % cuando solo se usaba el programa y a 72 % cuando los estudiantes comparaban su predicción con el resultado (2.1).
- **En la maqueta:** la ficha de error estándar ya pregunta antes. El laboratorio todavía no: muestra las tres montañas de entrada.
- **Esfuerzo:** medio. Es un componente que se reutiliza en los quince capítulos.

### 1.2 Que La Ciudad permita cambiar cuánto se parecen los vecinos
- **Problema:** en la ciudad de la maqueta, la correlación entre vecinos de manzana es **0.77**. En encuestas reales de consumo de Laos, Camboya y Namibia va de [0.03 a 0.21](https://unstats.un.org/Unsd/hhsurveys/pdf/Chapter_7.pdf).
- **Consecuencia:** con 0.77 casi siempre conviene un hogar por manzana, y reemplazar al ausente por su vecino parece buena idea. Son dos lecciones que en campo te harían daño.
- **Cambio:** tres barrios con el mismo promedio y la misma dispersión total: **parecidos** (0.77, el actual), **mezclados** (0.29) y **revueltos** (0.06). El capítulo 1 no cambia en nada, porque su error depende solo de la dispersión total. Del capítulo 2 en adelante, empezar por *mezclados*.
- **Esfuerzo:** bajo. La receta está en 3.2.

### 1.3 «Encargo de campo» como dinámica principal del capítulo 2
- **Cambio:** un presupuesto, un precio por llegar a la manzana y otro por encuesta. Tú decides cuántas manzanas, cuántos hogares en cada una y si repartes por distrito.
- **Por qué:** es tu trabajo real, y el resultado sorprende. Con el mismo dinero, 132 encuestas mal repartidas dan ±1.90 soles y 108 bien repartidas dan ±0.78.
- **Esfuerzo:** medio. Especificada en 3.5.

### 1.4 Decidir que algo se aprendió con el gemelo, no con la dinámica
- **Cambio:** terminar una dinámica no marca nada. La ficha avanza cuando resuelves el gemelo, sin figura, otro día. La app guarda además tu apuesta y su error, para que veas si tu intuición mejora.
- **Por qué:** ver el resultado ayuda a contestar en ese momento. Los estudios que leí casi nunca miden si después puedes hacerlo sin la figura (2.3).
- **Esfuerzo:** medio. El calendario de repaso es del informe 18.

### 1.5 Las primeras muestras, a mano y con casas
- **Cambio:** antes de «Sacar 200 más», sacas tres muestras tú. Las casas elegidas se juntan en una ficha azul, y esa ficha cae en la montaña. Los hogares siempre se dibujan como casas y los promedios siempre como puntos.
- **Por qué:** en [un estudio de Indiana](https://pcl.sitehost.iu.edu/papers/groundedSimulations.pdf), el simulador clásico de dos histogramas no superó a la clase sin simulador. Además, 12 % terminó creyendo que más muestra da más dispersión, contra 0 % en el otro grupo. Los autores lo atribuyen a que los dos histogramas se parecen.
- **Esfuerzo:** bajo.

### 1.6 Inventar primero, pero solo en algunas fichas
- **Cambio:** pedirte que inventes la solución antes de explicarla cuando puedas intentarlo con lo que ya sabes y la figura pueda decirte si funcionó. Sirve en varianza, reparto de la muestra, asignación de un programa y pesos.
- **Dónde no:** en notación nueva con muchas piezas a la vez, como producto de matrices, regla de la cadena o linealización. Ahí va primero un ejemplo resuelto.
- **Por qué:** en promedio, intentar antes ayuda, pero con material muy cargado puede salir peor (2.2).
- **Esfuerzo:** bajo. Es una marca en cada ficha: `inventar` o `ejemplo primero`.

### 1.7 Sin puntos, sin rival y sin realismo
- **Cambio:** mantener la figura esquemática y el resultado en soles, puntos porcentuales o encuestas. Nada de puntajes, medallas ni tabla de posiciones. Coincide con la regla de la maqueta.
- **Por qué:** en juegos educativos funcionaron mejor los de una sola persona sin competencia y los gráficos esquemáticos (2.4).
- **Esfuerzo:** bajo.

### 1.8 Cerrar cada parte con un estudio tuyo
- **Cambio:** al terminar muestreo, tomas una encuesta que ya hiciste, apuestas su efecto de diseño y recién después lo calculas en R. Los datos se quedan en tu computadora y la app solo guarda tu apuesta y tu error.
- **Por qué:** es la única prueba que la app no controla. Es una propuesta mía y no tiene un estudio detrás.
- **Esfuerzo:** bajo.

## 2. Hallazgos y evidencia

**Cómo leerlos:** «comprobado» quiere decir que la página leída lo reporta. «Inferido» es mi paso de ahí a Alejandría. Casi todos los estudios son con estudiantes en clase, ninguno con un adulto que ya trabaja en encuestas.

### 2.1 Apostar antes de ver
| Estudio | Qué midió | Resultado | Límite |
|---|---|---|---|
| [delMas, Garfield y Chance](https://files.eric.ed.gov/fulltext/ED474052.pdf) | Razonamiento sobre promedios de muestras con un simulador | Solo programa: de 22 % a 49 % (89 estudiantes). Prediciendo y comparando: de 16 % a 72 % (141) | Años distintos y sin sorteo. En una tercera versión, con menos predicción, bajó a cerca de 60 % |
| [Crouch, Fagen, Callan y Mazur](https://materials.physics.swarthmore.edu/wp-content/uploads/2012/07/BCCEAug06final.pdf) | Demostraciones de física | Recuerdan bien el resultado: 61 % sin verla, 70 % mirando, 77 % prediciendo, 82 % discutiendo | La comprensión completa sube mucho menos: 22, 24, 30 y 32 % |
| [Lane y Peres](https://www.stat.auckland.ac.nz/~iase/publications/icots8/ICOTS8_9E2_PERES.pdf) | Preguntar antes de simular | Citan 75 % contra 16 % de respuestas aceptables | Viene de un cartel, sin tamaños de grupo |
| [Brod, revisión](https://pmc.ncbi.nlm.nih.gov/articles/PMC8642250) | Cuándo sirve predecir | Ayuda si tienes algo de conocimiento previo, te comprometes y ves la corrección enseguida | Trata datos simples. Dice que falta probarlo en temas complejos |

**Comprobado:** mirar una demostración casi no mejora la comprensión (22 contra 24 %), y predecir la mejora un poco. Predecir costó dos minutos más que mirar.
**Inferido:** apostar un número sirve más que elegir entre tres opciones, porque deja un error que se puede medir.

### 2.2 Intentar antes de la explicación
- **A favor:** un [metaanálisis de 53 estudios](https://ouci.dntb.gov.ua/works/4KnMgZq7) encontró una ventaja de 0.36 desviaciones estándar (de 0.20 a 0.51), mayor cuando el diseño sigue los principios del fracaso productivo. Lo leí en su resumen.
- **En estadística:** [Schwartz y Martin](https://scispace.com/pdf/inventing-to-prepare-for-future-learning-the-hidden-2xwn94ev4d.pdf) pidieron a escolares inventar una medida estandarizada. Con un ejemplo resuelto dentro del examen, resolvió un problema nuevo el 61 % de quienes inventaron y el 29 % de quienes practicaron la receta. **Sin ese ejemplo, los grupos salieron iguales (30 y 32 %).** Se repitió en otro grupo: 46 contra 22 %. Inventar prepara para entender la explicación; no la reemplaza.
- **En álgebra lineal:** en [ETH Zúrich](https://link.springer.com/article/10.1007/s11251-025-09709-8), con 3999 notas, los años con problemas previos sacaron entre 0.28 y 0.59 desviaciones más. No hubo grupo de control ni sorteo, y los autores evitan concluir que esa fue la causa.
- **En contra:** en [dos experimentos con escolares](https://link.springer.com/doi/10.1007/s10648-019-09500-5), explicar primero ganó cuando el tema tenía muchas piezas que atender a la vez.
- **Ayudas durante el intento:** agregar andamios [no cambió el resultado](https://research-collection.ethz.ch/handle/20.500.11850/492056) (−0.08, de −0.20 a 0.04). No hace falta llenar la dinámica de pistas.

### 2.3 Simular
- **Vivir el azar ayuda a responder.** En [Hogarth y Soyer](https://econ-papers.upf.edu/papers/1224.pdf), un problema de Bayes pasó de 20 % a 100 % entre quienes no sabían estadística, después de ver resultados uno por uno. En [Schulze y Hertwig](https://core.ac.uk/download/491526629.pdf), los adultos pasaron de 18 % a 79 % sacando cartas de un mazo.
- **Pero eso no prueba que se aprendió.** Hogarth y Soyer no midieron si después podían hacerlo sin el simulador. Por eso el gemelo va sin figura.
- **Los cursos basados en simulación ganan poco.** En [una comparación de cursos](https://arxiv.org/pdf/1802.09455), los estudiantes subieron 11.0 puntos contra 7.8 del curso tradicional. En [otra con 3612 estudiantes](https://iase-web.org/ojs/SERJ/article/download/178/83/595), el mejor curso cambió según el concepto. Ninguna repartió por sorteo.
- **En español:** con [once estudiantes de informática en México](https://www.redalyc.org/pdf/405/40516761006.pdf) y veinte sesiones de simulación, entender que el promedio de las muestras se centra en el real pasó de 4 a 9. Varios seguían confundiendo una muestra de 1000 con 1000 muestras de 10. La prueba de entrada de la maqueta ya apunta a ese error.
- **Empezar a mano:** ver unas manos barajar papeles antes de ver el código mejoró la comprensión del azar en [dos experimentos chicos](https://escholarship.org/content/qt6rn0j58n/qt6rn0j58n.pdf) (33 y 47 estudiantes).
- **Menos pistas con el tiempo:** en [145 estudios de simulación](https://epub.ub.uni-muenchen.de/84298/1/0034654320933544.pdf), casi todos de medicina, las pistas ayudaron a quien no conocía el contexto y estorbaron a quien sí.

### 2.4 Juegos
- **Aprendizaje, sí; motivación, no tan claro.** [Wouters y otros](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_journals_1349790206): 0.29 en aprendizaje y 0.36 en retención. La mejora en motivación (0.26) no fue significativa. Leído en el resumen.
- **Qué formato funciona.** [Clark y otros](https://pmc.ncbi.nlm.nih.gov/articles/PMC4748544): una persona sin competir 0.45; una persona compitiendo −0.06. Gráficos esquemáticos 0.48; realistas −0.01. Varias sesiones 0.44; una sola 0.08. Algunas de esas diferencias se debilitan al controlar por otros factores.
- **Los puntos no quedan condenados.** En ese mismo trabajo, los juegos simples con puntos rindieron 0.53. En [otro metaanálisis](https://link.springer.com/article/10.1007/s10648-019-09498-w), la mejora en aprendizaje se sostuvo en los estudios más rigurosos, y la de motivación no. Dejarlos fuera es sobre todo coherencia con tu gusto y con el plan.
- **El caso más claro:** [Stats Invaders](https://ed.stanford.edu/news/videogames-can-prepare-students-learn-about-statistics-stanford-study-finds), con 83 estudiantes. Jugar sin explicación casi no enseñó. Jugar y después leer superó a solo leer.

### 2.5 Pueblos virtuales y proyectos
- **La Ciudad tiene antecedentes.** [StatVillage](https://jse.amstat.org/v5n2/schwarz.html) es una ciudad de manzanas con datos del censo canadiense, y hasta tiene una versión de 36 manzanas. [The Island](https://escholarship.org/content/qt2q0740hv/qt2q0740hv.pdf) agrega habitantes que se niegan a responder, mienten o demoran.
- **Gustan, pero no encontré que midieran aprendizaje.** En [una evaluación de The Island](https://escholarship.org/content/qt137120mt/qt137120mt.pdf), 95 % de 42 estudiantes lo disfrutó. Los autores aclaran que solo midieron percepciones.
- **Proyectos:** en [nueve estudios de estadística](https://jse.amstat.org/v22n1/kalaian.pdf), el trabajo cooperativo rindió 0.60 y el basado en indagación 0.02. Son pocos, y solo uno repartió por sorteo.
- **Explicar con tus palabras:** pedir una explicación propia mejoró el aprendizaje en [0.55 desviaciones](https://www.Gwern.net/doc/psychology/spaced-repetition/2018-bisra.pdf) (69 efectos). De ahí sale el quinto paso.
- **Calibrarse:** menos de una hora de entrenamiento en probabilidades mejoró los pronósticos [entre 6 y 12 %](https://dlab.sauder.ubc.ca/sjdm/journal/16/16511/jdm16511.html) a lo largo de cuatro torneos. Apoya preguntar cuán seguro estás.

### 2.6 Qué enseña y qué solo entretiene
| Enseña, con evidencia | Entretiene, o no se sabe |
|---|---|
| Apostar y comparar | Mover controles sin pregunta |
| Intentar y luego recibir la explicación | Jugar sin explicación |
| Ver el azar caso por caso | Ver 200 repeticiones de golpe |
| Explicar con palabras propias | Ganarle a un rival |
| Volver en varias sesiones | Una visita larga y única |
| Figura esquemática | Escena realista |

## 3. Listo para usar

### 3.1 Reglas comunes de pantalla
1. **Una decisión por dinámica.** Dos o tres mandos como máximo.
2. **La línea roja no aparece hasta que apuestas.** El valor real es el premio, no el decorado.
3. **La apuesta es un número o un gesto:** dos topes que se arrastran, una barra, una casa. Debajo, «Lo digo al tanteo», «Creo que sí» o «Estoy seguro».
4. **Primero un resultado, después mil.** Si el tuyo salió bien por suerte, la montaña lo muestra.
5. **La respuesta habla de tu error, no de ti.** «Apostaste 1.7 y es 3.3: la mitad del ancho», nunca «incorrecto».
6. **La explicación tuya va antes que la de la app.** Una frase, sin nota.
7. **El gemelo llega otro día,** con otros números, sin figura y en papel.
8. **Al volver, menos ayuda.** La segunda vez no hay pistas, y la tercera solo se ve el encargo.

**Lo que se guarda en cada intento:**
```
{ dinamica, version, semilla, barrio, fecha,
  apuesta, seguridad, decision, resultado, valorReal,
  razon: apuesta / valorReal, frase, vez,
  gemelo: { fecha, respuesta, bien } }
```

**Cuándo se da por aprendido.** Tienen que cumplirse las tres:
- El gemelo sale bien en dos días distintos, sin figura.
- Tu frase nombra la causa. «Los vecinos se parecen» cuenta; «porque salió más ancho», no.
- Si cambia un dato, sabes hacia dónde se mueve la respuesta antes de calcular.

La primera la revisa la app. Las otras dos las juzgas tú comparando tu frase con el modelo, porque un verificador automático de texto sería poco fiable.

### 3.2 Receta de los tres barrios
```
gasto(k) = media + w × (promedio de su manzana en la ciudad actual − media) + g × azar(k)
```
`azar(k)` va de −0.5 a 0.5. `g` se ajusta para que la dispersión total siga en 9.02, y al final se corrige la media a 21.62.

| Barrio | w | Semilla | Correlación entre vecinos | Cuatro manzanas enteras (100 hogares) equivalen a |
|---|---|---|---|---|
| Parecidos | 1 (ciudad actual) | 2026 | 0.77 | 6 hogares al azar |
| Mezclados | 0.6 | 2 | 0.29 | 14 |
| Revueltos | 0.3 | 2 | 0.06 | 43 |

En los tres, una muestra simple de 100 tiene el mismo error: 0.85 soles.

### 3.3 Dinámica 1. La montaña antes de verla (capítulo 1)
- **Encargo:** «Vas a sacar mil muestras de 100 hogares. ¿Entre qué valores caerán 95 de cada 100 promedios?»
- **Apuesta:** arrastras dos topes sobre una recta vacía.
- **Salida:** sacas tres muestras a mano. Cada grupo de casas se vuelve una ficha y cae.
- **Revelación:** caen las demás, y tus topes quedan dibujados encima de la montaña.
- **Segunda ronda:** lo mismo con 25 y con 400, sin verlas antes. Luego una trampa: «¿Y si en vez de mil sacas diez mil muestras de 100?». El ancho no cambia.

| Hogares por muestra | Ancho que encierra 95 de cada 100 |
|---|---|
| 25 | 7.0 soles |
| 100 | 3.3 soles |
| 400 | 1.3 soles |

- **Error esperado:** apostar el ancho de los hogares, cerca de 35 soles, en vez del ancho de los promedios. Respuesta: «Ese es el ancho de las casas. Aquí se apilan promedios, y en cada uno los altos y los bajos ya se compensaron».
- **Explicación:** el ancho baja con la raíz de la muestra. Además, 400 ya es casi media ciudad, y por eso baja a menos de la mitad.
- **Gemelo:** «Población enorme, desviación 12, muestras de 36. ¿A qué distancia del promedio real caen 95 de cada 100? ¿Y con 144?» *3.9 y 2.0.*
- **Se sabe que aprendió:** tu apuesta con 400 queda entre 0.8 y 1.25 veces el valor real, y la trampa no te mueve. Ese rango es una propuesta para ajustar al usarlo.

### 3.4 Dinámica 2. Inventa una medida (capítulo 1, varianza)
Es la de fracaso productivo. Va **antes** de la ficha de varianza.

- **Encargo:** «Cuatro pueblos de cuatro casas. En todos se gasta 5 en promedio. Solo puedes visitar dos casas. Ordena los pueblos del más confiable al más traicionero, e inventa una cuenta que dé ese orden sin sacar muestras».
- **Qué haces:** armas tu cuenta con fichas: *máximo*, *mínimo*, *distancia al promedio*, *sin signo*, *al cuadrado*, *sumar*, *promediar*.
- **Apuesta:** el orden de los cuatro.
- **Revelación:** la app saca las seis parejas de cada pueblo y muestra cuánto se dispersan de verdad. Tu cuenta queda al lado.

| Pueblo | Máximo menos mínimo | Distancia media | Varianza S² | Error real de visitar dos |
|---|---|---|---|---|
| 3, 4, 6, 7 | 4 | 1.5 | 3.33 | 0.91 |
| 2, 3, 7, 8 | 6 | **2.5** | 8.67 | 1.47 |
| 1, 5, 5, 9 | **8** | 2 | 10.67 | 1.63 |
| 2, 2, 8, 8 | 6 | 3 | 12.00 | 1.73 |

- **Por qué estos pueblos:** el rango falla porque pone primero a 1, 5, 5, 9. La distancia media también falla, porque cree que 2, 3, 7, 8 es peor que 1, 5, 5, 9. Solo elevar al cuadrado ordena los cuatro. La varianza deja de ser una fórmula caprichosa: es la que predice el error de tu muestra.
- **Explicación:** el error depende de S² y de nada más del pueblo: `√((1 − 2/4) × S² / 2)`.
- **Si no se te ocurre nada:** a los cinco minutos la app ofrece dos cuentas ajenas, el rango y la distancia media, y te pide encontrar dónde fallan.
- **Gemelo:** «4, 4, 10, 10 contra 3, 7, 7, 11. ¿Cuál es más traicionero, y cuánto te equivocas al visitar dos casas?» *El primero: 1.73 contra 1.63.*
- **Se sabe que aprendió:** eliges el pueblo con menos rango y más varianza, y puedes decir por qué el rango engaña.

### 3.5 Dinámica 3. Encargo de campo (capítulo 2)
- **Encargo:** «Tienes S/ 2400. Llegar a una manzana cuesta S/ 60 y cada encuesta S/ 15. Estima el gasto promedio de La Ciudad». Los precios se pueden cambiar por los tuyos.
- **Qué haces:** eliges manzanas, hogares por manzana y si repartes entre distritos. El dinero que queda se ve como una barra que se acorta. No se puede salir a campo si te pasas.
- **Apuesta:** «¿A cuántos soles del valor real vas a quedar, en lo típico?»
- **Salida:** un solo resultado y su error.
- **Revelación:** tu diseño repetido mil veces, junto al mejor con el mismo dinero.

Error típico en soles, con el mismo presupuesto:

| Manzanas × hogares | Encuestas | Parecidos, al azar | Parecidos, por distrito | Mezclados, al azar | Mezclados, por distrito | Revueltos, al azar | Revueltos, por distrito |
|---|---|---|---|---|---|---|---|
| 6 × 22 | 132 | 3.00 | no divide | 1.90 | no divide | 1.09 | no divide |
| 8 × 16 | 128 | 2.52 | 0.97 | 1.63 | **0.78** | 1.00 | **0.67** |
| 12 × 9 | 108 | 1.93 | 0.79 | 1.33 | **0.78** | 0.95 | 0.77 |
| 16 × 6 | 96 | 1.55 | 0.68 | 1.17 | 0.79 | **0.94** | 0.83 |
| 20 × 4 | 80 | 1.28 | **0.63** | **1.09** | 0.85 | 0.99 | 0.93 |
| 32 × 1 | 32 | **0.89** | 0.78 | 1.36 | 1.33 | 1.52 | 1.52 |

En negrita, el mejor de cada columna. Seis manzanas no se reparten por igual entre cuatro distritos.

- **Lo que se descubre:** más encuestas no es más precisión. Mientras más se parecen los vecinos, más conviene repartirse. Repartir por distrito es gratis en este modelo y casi siempre ayuda más que sumar encuestas.
- **La suerte también se ve:** en una sola salida por *mezclados*, el diseño 6 × 22 queda más cerca del valor real que 20 × 4 por distritos cerca de **1 de cada 4 veces**. En *revueltos*, más de 4 de cada 10. Un diseño no se juzga por una encuesta que salió bien.
- **Errores esperados:**
  - *Gastar todo en encuestas:* «Compraste 132 respuestas, pero muchas repiten lo que ya dijo el vecino».
  - *Un hogar por manzana siempre:* aparece al pasar a *revueltos*, donde ese diseño es el peor de la tabla.
- **Explicación:** hogares por manzana ≈ `√(precio de llegar ÷ precio de encuestar × (1 − r) ÷ r)`, donde r es la correlación entre vecinos. Está en el [manual de encuestas de hogares de la ONU](https://unstats.un.org/unsd/hhsurveys/pdf/chapter_2.pdf). Sin repartir por distrito da 1, 3 y 8 para los tres barrios; la tabla da 1, 4 y 6, porque la ciudad es chica y los números deben ser enteros.
- **Gemelo:** «Llegar cuesta nueve veces lo que cuesta encuestar, y los vecinos se parecen 0.05. ¿Cuántos hogares por manzana?» *Cerca de 13.*
- **Se sabe que aprendió:** cambia el barrio o el precio y, antes de calcular, dices si convienen más manzanas o más hogares por manzana.
- **Variante con enemigo:** a mitad del campo, una manzana no deja entrar. Decides si la reemplazas, si repartes sus encuestas o si vuelves. Se une con la dinámica 7.

### 3.6 Dinámica 4. Auditoría de una ficha técnica (capítulo 2)
- **Encargo:** «Te llega un informe: 100 hogares, margen de error de ±1.6 soles, 95 % de confianza. En letra chica dice que se entrevistó a cuatro manzanas completas. ¿Lo firmas?»
- **Apuesta:** «De cien encuestas hechas así, ¿cuántas incluirían el valor real dentro de su margen?» La mayoría dirá 95.
- **Revelación:** cien intervalos, como en «Lanza las redes». Los que fallan quedan en blanco.

| Barrio | Margen que declara | Margen real | Intervalos que aciertan | Si se calcula por manzanas |
|---|---|---|---|---|
| Parecidos | 1.5 | 7.4 | 3 de cada 10 | 93 % |
| Mezclados | 1.6 | 4.7 | 5 de cada 10 | 93 % |
| Revueltos | 1.7 | 2.6 | 8 de cada 10 | 92 % |

- **Explicación:** la encuesta puede estar bien hecha, y lo que falla es la cuenta. Con cuatro manzanas no tienes cien datos independientes, y por eso al corregir se usa t con tres grados de libertad.
- **Gemelo:** «600 encuestas, 12 por manzana, vecinos que se parecen 0.10. La ficha técnica dice ±4.0 puntos. ¿Cuánto debería decir?» *±5.8: el efecto de diseño es 2.1, y el margen crece con su raíz.*
- **Se sabe que aprendió:** ante una ficha técnica, preguntas cuántas manzanas hubo antes de mirar el tamaño de la muestra.

### 3.7 Dinámica 5. ¿A quién le toca? (capítulo 4)
- **Encargo:** «Un programa sube el gasto en 3 soles a quien lo recibe. Solo alcanza para 450 hogares. Elige a quiénes y mide si funcionó».
- **Qué haces:** escoges una de cinco maneras de repartir. La Ciudad se pinta.
- **Apuesta:** la diferencia que vas a encontrar entre quienes recibieron y quienes no.
- **Revelación:** primero la resta. Después aparece lo que en la vida real nunca ves: cada hogar sin el programa, en punteado.

| Quién recibe | Diferencia que ves | De eso es programa | De eso es a quién elegiste |
|---|---|---|---|
| Los 450 que menos gastan | −12.0 | +3 | −15.0 |
| Los dos distritos más pobres | −10.7 | +3 | −13.7 |
| Se anotan solos los que más gastan | +12.0 | +3 | +9.0 |
| Sorteo por hogar | +3.0 (±0.6) | +3 | 0 en promedio |
| Sorteo por manzana | +3.0 (±2.7) | +3 | 0 en promedio |

- **El golpe:** el programa bien focalizado parece un desastre y el que llegó a los acomodados parece un éxito. El efecto fue idéntico. Mucha más gente no lo arregla, porque aquí se midió a los 900.
- **Explicación:** `lo que ves = efecto + diferencia que ya había`. El sorteo no borra la diferencia de una vez concreta: hace que en promedio sea cero.
- **Puente al capítulo 2:** sortear manzanas también es justo, pero cuesta más de cuatro veces en precisión. Con vecinos *mezclados* baja a ±1.7.
- **Gemelo:** «Los del programa terminaron en 40 y los demás en 55. Antes de empezar, ya estaban 18 por debajo. ¿Cuánto aportó el programa, y qué estás suponiendo?» *3, suponiendo que sin programa la distancia seguía en 18. Es la puerta al capítulo 9.*
- **Se sabe que aprendió:** frente a cualquier «los beneficiarios están peor», preguntas cómo entraron.
- **Buen arranque:** el antes y después sin grupo de control del capítulo 10 de tu libro, que el plan ya propone para abrir este capítulo.

### 3.8 Dinámica 6. Publica o calla (capítulos 3 y 4)
- **Encargo:** «Hay un programa con un efecto escondido. Puede ser cero. Tienes una sola encuesta. Decide el tamaño y, con el resultado, si lo publicas o lo callas».
- **Apuesta:** cuánto crees que vale el efecto y cuán seguro estás.
- **Salida:** un estudio, su diferencia y su intervalo. Publicas o callas.
- **Revelación:** el efecto real y lo que habrían encontrado mil equipos como el tuyo. Los que publican quedan en azul.

| Efecto real | Encuestas | Lo detectan | Los que publican dicen, en promedio |
|---|---|---|---|
| 3 | 200 | 18 % | 7.1 |
| 5 | 100 | 23 % | 10.1 |
| 5 | 200 | 43 % | 7.6 |
| 5 | 500 | 79 % | 5.6 |
| 0 | 200 | 5 % | 6.5, y todos se equivocan |

Dos grupos iguales, desviación 20.

- **Lo que se descubre:** con poca muestra no solo se escapan efectos. Los que salen, salen inflados. [Gelman y Carlin](https://sites.stat.columbia.edu/gelman/research/published/PPS551642_REV2.pdf) sitúan el inicio del problema cuando el poder baja de 50 %.
- **Explicación:** para superar la valla con poca gente, tu muestra tuvo que salir exagerada.
- **Gemelo:** «Desviación 10, quieres detectar 2 puntos con 80 % de poder. ¿Cuántos por grupo?» *393.* Y sin calcular: «Un estudio chico encuentra un efecto enorme. ¿Qué piensas primero?»
- **Se sabe que aprendió:** eliges el tamaño antes de ver el resultado y desconfías del efecto grande de un estudio chico.

### 3.9 Dinámica 7. La segunda visita (capítulo 13, versión breve en el 2)
- **Encargo:** «La mitad no abre la puerta, y quienes más gastan abren menos. Elige qué hacer». En *mezclados*, no en la ciudad actual.
- **Apuesta:** «¿Tu promedio va a salir alto, bajo o bien? ¿Por cuánto?»
- **Revelación:** tu montaña y la línea roja. Con la opción A, la montaña es angosta y está en otro sitio.

| Estrategia | Visitas | Completas | Sesgo | Azar | Error total |
|---|---|---|---|---|---|
| A. 400 hogares, una visita | 400 | 205 | −3.8 | 0.5 | 3.9 |
| A, con pesos por distrito | 400 | 205 | −3.0 | 0.5 | 3.1 |
| B. 200 hogares, reemplazo por un vecino | 414 | 200 | −2.8 | 0.6 | 2.9 |
| C. 200 hogares, hasta tres visitas | 355 | 163 | −1.9 | 0.6 | 2.0 |
| C, con pesos por distrito | 355 | 163 | −1.5 | 0.5 | 1.6 |

- **Lo que se descubre:** B entrega 200 de 200, y en el informe se ve perfecta. Aun así conserva casi tres cuartas partes del sesgo. C hace menos visitas, junta menos encuestas y se equivoca la mitad que A.
- **Ojo con la ciudad actual:** en *parecidos*, B sale mejor que C sin pesos (error 1.1 contra 2.0), porque el vecino es casi el mismo hogar. Es la razón más fuerte para el cambio 1.2.
- **Explicación:** `sesgo = proporción que no responde × (promedio de quienes responden − promedio de quienes no)`. El tamaño de la muestra no aparece en esa cuenta.
- **Gemelo:** «Responde 60 %, con promedio 20. Los que no responden promedian 30. ¿Cuánto te equivocas? ¿Y si duplicas la muestra?» *4 por debajo, y lo mismo al duplicar.*
- **Se sabe que aprendió:** cuando la respuesta es baja, propones volver a visitar o comparar con los que faltan, no agrandar la muestra.
- **Límite del modelo:** cada visita es independiente y nadie rechaza para siempre. En campo real la tercera visita rinde menos.

### 3.10 Dinámica 8. El filtro (capítulo 3, Bayes)
- **Encargo:** «En La Ciudad, 1 de cada 10 hogares recibe un programa. Tu pregunta filtro lo detecta 90 % de las veces, pero 15 % de los que no lo reciben dice que sí. Un hogar contestó que sí. ¿Qué probabilidad hay de que lo reciba?»
- **Apuesta:** un porcentaje. Muchos dirán cerca de 90.
- **Salida:** tocas, uno por uno, hogares que dijeron que sí, y cada uno muestra si recibe el programa. Diez no bastan: con diez puede salir desde 1 hasta 7. Sigue hasta 60.
- **Revelación:** la ciudad entera. De 202 o 203 que dicen que sí, 81 lo reciben: **40 %**.
- **Explicación:** no la fórmula primero, sino la cuenta con hogares: 81 verdaderos y 121 o 122 falsos. Los falsos ganan porque salen de un grupo nueve veces más grande.
- **Gemelo:** «5 de cada 100, detecta 90 %, falsa alarma 10 %.» *32 %.* Se resuelve en papel, con mil hogares imaginados.
- **Se sabe que aprendió:** empiezas por cuántos son, antes de mirar qué tan buena es la pregunta.
- **Se coordina con:** la tabla de doble entrada que propone el informe 03.

### 3.11 Catálogo por capítulo
**D** es una de las ocho especificadas. **I** marca «inventar primero» y **E**, «ejemplo primero».

| Cap. | Dinámica | Qué haces | Resultado que ves | Qué aprendes | Cómo se sabe |
|---|---|---|---|---|---|
| 1 | La montaña antes de verla (D1) | Apuestas el ancho | Tus topes sobre la montaña | Error estándar | Predices con otro tamaño |
| 1 | Inventa una medida (D2, I) | Armas una cuenta | Tu orden contra el real | Varianza | Encuentras dónde falla el rango |
| 1 | Elige a ojo | Escoges 25 hogares «al azar», dos veces | Tu promedio contra el de un sorteo | Por qué se sortea | Dices hacia dónde te fuiste |
| 2 | Encargo de campo (D3, I) | Repartes un presupuesto | Tu error y el mejor posible | Conglomerados y costo | Ajustas al cambiar el barrio |
| 2 | Auditoría (D4) | Firmas o no una ficha técnica | Cuántas veces acierta | Efecto de diseño | Corriges un margen |
| 2 | Reparte cien (I) | Asignas encuestas a cuatro distritos disparejos | ±0.80 parejo; ±0.64 en el mejor reparto | Neyman | Das más a donde hay más variación |
| 3 | El filtro (D8) | Tocas hogares que dijeron sí | 40 %, no 90 % | Bayes | Lo haces con mil imaginados |
| 3 | Publica o calla (D6) | Eliges tamaño y decides | Mil equipos como el tuyo | Poder e inflación | Desconfías del efecto grande |
| 4 | ¿A quién le toca? (D5, I) | Repartes un programa | La resta y lo que ya había | Selección y sorteo | Preguntas cómo entraron |
| 5 | Dos flechas, una silueta | Mueves la matriz hasta calzar | El faro sobre la silueta | Columnas como destinos | Escribes la matriz sin arrastrar |
| 6 | La sombra más corta (E) | Mueves un punto sobre un plano | La distancia, que baja hasta el ángulo recto | Proyección | Dices por qué el error queda perpendicular |
| 7 | Baja a ciegas (E) | Solo ves la pendiente bajo tus pies | Tu camino al terminar | Derivada cero | Distingues un fondo de un descanso |
| 8 | La recta a mano | Mueves la recta | La suma de cuadrados crece o baja | Mínimos cuadrados | Predices qué hace un caso extremo |
| 9 | Dibuja lo que no pasó | Trazas el futuro sin programa | 7 mirando antes y después, −2 mirando solo el final, 3 con las dos restas | Diferencias en diferencias | Dices qué supones |
| 10 | El corte del padrón | Eliges cuán cerca del corte mirar | De cerca es incierto; de lejos engaña | Regresión discontinua | Justificas tu ancho |
| 11 | Llena el área (E) | Apuestas la proporción entre dos valores | El área pintada | Densidad e integral | Estimas sin tabla |
| 12 | Presupuesto con regla (E) | Buscas el máximo sobre una línea | El punto donde las curvas se tocan | Lagrange | Lo unes con «Reparte cien» |
| 13 | La segunda visita (D7, I) | Eliges cómo recuperar ausentes | Montaña angosta en otro sitio | Falta de respuesta | Propones volver, no agrandar |
| 13 | Calza los totales (I) | Cambias pesos para cumplir dos metas | Arreglas una y se mueve la otra | Calibración | Explicas por qué se repite |
| 14 | Gira la regla (E) | Giras un eje sobre una nube | La dispersión sube y baja | Componentes principales | Apuntas al eje a ojo |
| 15 | ¿Qué ciudad fue? (E) | Eliges la proporción que mejor explica tus datos | La curva de verosimilitud | Máxima verosimilitud | Dices qué cambia con más datos |

**Números del catálogo:**
- **Reparte cien:** distritos de 225 hogares con dispersión 3, 4, 6 y 15. El mejor reparto es cerca de 11, 14, 21 y 54.
- **Dibuja lo que no pasó:** tratados de 15 a 22, controles de 20 a 24. Si los tratados ya venían subiendo 2 más, la doble resta da 5 y nada en los datos finales te avisa.
- **El corte del padrón** (efecto real 4, 600 hogares):

| Miras a | Restando promedios | Con una recta a cada lado |
|---|---|---|
| 5 puntos | 2.5 ± 1.6 | 4.1 ± 3.2 |
| 10 puntos | 1.0 ± 1.1 | 4.1 ± 2.2 |
| 20 puntos | −2.1 ± 0.8 | 4.0 ± 1.6 |
| 50 puntos | −7.4 ± 0.5 | 0.5 ± 1.0 |

- **Calza los totales:** 200 casos (90, 30, 50 y 30) y dos metas cruzadas. Tras la primera vuelta, urbano queda en 134 y no en 140. Al terminar, los pesos son 0.83, 2.18, 0.47 y 1.22, y los 200 rinden como 154.
- **«Elige a ojo»** adapta una actividad conocida: en [el ejemplo de Illustrative Mathematics](https://tasks.illustrativemathematics.org/content-standards/tasks/191.html), elegir rectángulos a ojo dio un promedio de 10.14 y el real era 7.4. Con La Ciudad no se sabe hacia dónde te irás: el resultado será tuyo. Su texto es CC BY-NC-SA 4.0; aquí solo se toma la idea.

### 3.12 Dos proyectos de cierre
1. **Tu encuesta, otra vez.** Con un estudio tuyo terminado, apuestas el efecto de diseño de tres preguntas y después lo calculas. Si fallas por mucho en una, esa pregunta merece una nota. Los datos no entran a la app.
2. **Un experimento contigo.** Sorteas qué fichas estudias con dinámica y cuáles solo leyendo, y comparas los gemelos dos semanas después. **No lo tomes como prueba:** con 12 pares de fichas y una mejora real de media desviación, solo la detectarías 28 % de las veces; con 30 pares, 61 %. Es un gran ejercicio de poder para el capítulo 4 y una mala evaluación de la app.

### 3.13 Orden para construir
1. El recorrido de seis pasos con **La montaña antes de verla**, que ya tiene casi todas sus figuras en la maqueta.
2. **Inventa una medida**, que solo usa las casas del capítulo 1.
3. Los tres barrios y **Encargo de campo**.
4. **¿A quién le toca?** y **El filtro**, según el orden sugerido del temario.
5. Las demás, cuando su capítulo se construya.

Si la primera no te obliga a pensar antes de tocar, conviene corregir el recorrido antes de hacer la segunda.

## 4. Lo que conviene descartar
- **Controles sin pregunta.** Dan sensación de entender. Quedan bien en Consultar, no como ejercicio.
- **Puntos, medallas, rachas y rivales.** No está claro que motiven, y chocan con lo que ya decidiste.
- **Personajes, historia larga o ciudad realista.** En juegos educativos, el realismo no aportó.
- **Marcar aprendida una ficha por completar su dinámica.** Mide que estuviste, no que sabes.
- **Fracaso productivo en todo.** En notación nueva y densa, primero va un ejemplo.
- **Pistas permanentes.** Ayudan al comienzo y pueden estorbar cuando ya conoces el tema.
- **Cronómetro.** No leí nada que lo justifique aquí, y apura la parte que importa, que es pensar.
- **Adivinar la correlación mirando nubes.** No busqué evidencia a fondo. Lo dejaría como pausa, porque no obliga a decidir nada.
- **Que la app juzgue tu explicación.** Mejor mostrarte la frase modelo y que compares tú.

## 5. Lo que no se pudo comprobar y lo que te toca decidir

**No se pudo comprobar:**
- No encontré ningún estudio con adultos que ya hacen encuestas y estudian solos. Todo lo que recomiendo viene de aulas.
- No hay evidencia de que un pueblo virtual como La Ciudad enseñe más que otra cosa. Se reporta que gusta.
- Del metaanálisis de fracaso productivo, el de juegos de Wouters y los experimentos de Ashman leí el resumen, no el texto completo. Stats Invaders lo leí en la nota de Stanford.
- Un [experimento en Texas](https://oi2.edb.utexas.edu/ltdb/dissertations/the-impact-of-animation-interactivity-on-novices-learning-of-introductory-statistics/) con 123 estudiantes comparó cuatro niveles de interactividad y halló diferencias, pero no pude leer cuál ganó.
- No leí el artículo de Chang, Lohr y McLaren (1992) sobre enseñar muestreo con simulación; solo vi su ficha.
- Algunos textos se leyeron con un asistente que extrae datos, no página por página. Antes de citar una cifra fuera de la app, conviene abrir el original.
- Los rangos para dar por buena una apuesta (de 0.8 a 1.25) y el límite de cinco minutos son propuestas mías.
- Nada de esto se probó en pantalla.

**Te toca decidir:**
1. **¿Apostar antes de ver, siempre que estudies?** Yo diría que sí en Estudiar y nunca en Consultar.
2. **¿Cambiamos la ciudad del capítulo 2 a vecinos «mezclados»?** Yo diría que sí, y dejar la actual como caso extremo.
3. **¿Usamos precios inventados o los de tus campos?** Los inventados bastan. Si pones los tuyos, que se queden solo en tu computadora.
