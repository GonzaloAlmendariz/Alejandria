# 19. Motivación y constancia para estudiar solo

Investigación para la propuesta de Alejandría, 23 de diciembre de 2026. Habla del diseño de la app para cualquier adulto que estudia solo y trabaja. No evalúa a Gonzalo.

## En pocas palabras

La gente deja los cursos en línea sobre todo porque no encuentra tiempo, y ningún aviso le devuelve ese tiempo. Pedirle que planifique o recordarle que estudie movió poco o nada en los experimentos grandes. Lo que sí está en manos del diseño es que empezar cueste casi nada, que terminar deje buen recuerdo y que volver después de un mes no tenga castigo.

El plan ya acertó en lo principal: sin rachas, sin deudas y retomar donde quedaste. Este informe lo completa con cuatro momentos que todavía no están diseñados (empezar, atascarse, cerrar, volver) y corrige un punto de la maqueta que puede dejar encerrado a quien no acierta.

---

## 1. Lo que cambiaría en la propuesta

Ordenado por impacto. El esfuerzo supone la base técnica del plan.

### 1.1 Que el modo Estudiar nunca se cierre con llave
**Dónde:** las dos fichas de la maqueta, modo Estudiar. **Esfuerzo:** bajo.

Hoy la maqueta dice: "Haz tu apuesta y el resto de la ficha aparece cuando aciertes". Quien no acierta solo sale cambiando a Consultar o probando opciones hasta dar con la buena.

**Cambio:** la ficha se abre después de la primera apuesta, sea correcta o no. Lo que se pide es comprometerse con una respuesta, no acertarla. Si falló, la figura arranca mostrando justo su caso, y la pregunta vuelve al final con otros números.

**Texto nuevo de entrada:** "Primero la pregunta, abajo. Apuesta por una respuesta y se abre el resto."

### 1.2 Un botón "No me sale" con cuatro salidas
**Dónde:** todo ejercicio y toda pregunta en modo Estudiar. **Esfuerzo:** medio, sobre todo de contenido.

Está visible desde el primer intento, no después de fallar. Cada toque da un paso más:

1. **Verlo más chico:** la misma pregunta con las cuatro casas en vez de los 900 hogares.
2. **Una pista:** dice qué mirar en la figura. No da el número.
3. **Resuelto hasta la mitad:** los pasos hechos menos el último, que queda para él.
4. **Dejarlo para otro día:** guarda la pregunta y pasa a otra cosa. No cuenta como error.

Si tres intentos seguidos fallan en la misma idea, la app ofrece ella misma "Verlo más chico". Si la misma pregunta queda trabada en dos días distintos, deja de repetirla y ofrece la ficha anterior de la que depende.

### 1.3 Cerrar cada sesión con algo que sale bien y una nota para volver
**Dónde:** pantalla nueva, corta, al final de Estudiar. **Esfuerzo:** bajo.

- **El último ejercicio no es el más duro.** Es de dificultad media y sobre algo que ya se vio ese día.
- **Una nota de una línea:** "¿Dónde retomarías?" Viene escrita por la app y se puede cambiar. La figura queda guardada como estaba.
- **Se puede salir sin pasar por el cierre.** Si cierra la ventana, la app guarda sola el lugar y una nota automática.

### 1.4 Diseñar el regreso con el mismo cuidado que la portada
**Dónde:** el bloque "Seguir leyendo" de la portada, que cambia según el tiempo sin estudiar. **Esfuerzo:** medio.

| Tiempo sin estudiar | Qué muestra la portada |
|---|---|
| Hasta 7 días | Solo la nota que dejó y "Seguir" |
| De 8 a 30 días | La figura donde la dejó, una frase que recuerda la idea y "Seguir" |
| Más de 30 días | Tres puertas: seguir donde estaba, un repaso corto o empezar por otra cosa |

Los cortes de 7 y 30 días son una propuesta mía, no salen de un estudio. Conviene que sean un ajuste fácil de cambiar.

Reglas fijas: nunca se dice cuántos días pasaron, nunca se acumulan repasos (como máximo tres preguntas, aunque hayan pasado tres meses) y lo dominado no se borra. Una ficha dominada hace mucho puede pedir una pregunta de repaso, pero no pierde lo ganado.

### 1.5 Separar el taller del estudio
**Dónde:** la app y las instrucciones del repositorio. **Esfuerzo:** bajo.

El plan ya advierte que construir la app puede reemplazar a estudiar, y pone una regla: no hacer otro capítulo completo sin terminar el 1 como estudiante. Una regla escrita en un documento se olvida; propongo ponerla donde actúe:

- **"Anotar para la app":** un botón discreto en modo Estudiar. Guarda la idea ("este color no se lee", "falta un ejemplo con aulas") y devuelve al ejercicio. Las notas se ven recién fuera de la sesión.
- **Una línea en el `CLAUDE.md` del repositorio:** "Antes de construir un capítulo completo nuevo, pregúntame si ya terminé de estudiar el anterior y qué anoté al usarlo. Si digo que no, propón arreglar lo anotado en vez de construir."

Él puede saltarse la regla con una palabra. Es un freno que uno mismo se pone, no un candado.

### 1.6 Elegir el tamaño, no la meta
**Dónde:** al entrar a Estudiar. **Esfuerzo:** bajo.

Tres botones: **Una pregunta**, **Una ficha**, **Un rato largo**. La meta es una tarea que depende de él, no un resultado ni una fecha. "Una pregunta" es una sesión completa y se cierra igual que las otras.

El tiempo estimado solo aparece cuando la app ya lo midió con sus propias sesiones ("las últimas te tomaron unos 12 minutos"). Antes de eso no promete nada.

### 1.7 Conectar cada ficha con una pregunta suya
**Dónde:** el bloque "En tus encuestas" de cada ficha y uno nuevo, "En tus lecturas". **Esfuerzo:** medio.

- **"En tus encuestas"** ya existe. Debe usar los números como él los usa en el trabajo (aulas, pesos, margen de error), no solo cambiar los nombres de un ejercicio genérico.
- **"Mi caso":** un campo opcional donde pega una duda real, como "¿cuántas aulas necesito si dentro de cada una contestan parecido?". Al volver a esa ficha, su duda aparece arriba. Sin nombres de clientes ni datos de estudios.
- **"En tus lecturas":** un puente por capítulo, no por ficha. Hay cuatro listos en la sección 3.6.

### 1.8 La belleza en la figura que explica
**Dónde:** regla para la guía visual. **Esfuerzo:** bajo.

La estética cuenta y aquí hay razones para cuidarla. Tiene dos límites:

- **Lo decorativo va en las puertas:** portada, apertura de capítulo y cierre. Junto a una fórmula o un ejercicio, todo lo dibujado explica algo.
- **Lo que se ve claro puede parecer aprendido.** Por eso ninguna ficha se da por dominada por haberla recorrido, solo por resolver.

### 1.9 Una fecha propia, si él la quiere
**Dónde:** ajuste opcional por capítulo, apagado al inicio. **Esfuerzo:** bajo.

Un curso sin ninguna fecha también pierde gente. Se puede poner una fecha para terminar un capítulo. Moverla no deja marca. Pasada la fecha, desaparece sin aviso.

---

## 2. Hallazgos y su evidencia

### 2.1 Por qué se abandonan los cursos

**Comprobado**
- Entre 34 personas entrevistadas de dos cursos, 21 dieron la falta de tiempo como razón. El curso cedía ante el trabajo y la familia. [Eriksson, Adawi y Stöhr, 2017](https://link.springer.com/article/10.1007%2Fs12528-016-9127-8)
- En 92 entrevistas de cuatro cursos de HarvardX, el principal desafío también fue el tiempo. La dificultad del material vino después, sobre todo cuando un requisito previo no estaba bien explicado. [Veletsianos, Reich y Pasquini, 2016](https://journals.sagepub.com/doi/full/10.1177/2332858416657002)
- En los cursos de Harvard y MIT, terminaba cerca del 3 % de los participantes en 2017-18. El 52 % de los inscritos nunca entró al contenido. [Reich y Ruipérez-Valiente, 2019](https://webs.um.es/jruiperez/papers/journals/2019_Science_MOOCPivot_postprint.pdf)
- Una revisión en español de 63 estudios (2020 a 2024) apunta a la gestión del tiempo, la autorregulación y las responsabilidades laborales y familiares. Su resumen no da porcentajes. [Cuadernos de Investigación Educativa](https://revistas.ort.edu.uy/cuadernos-de-investigacion-educativa/article/view/4117)
- En la educación a distancia, querer volver después de una pausa depende de si la experiencia gustó. Volver de verdad depende más de lo práctico, como tener un trabajo. [Estudio en España, resumen en ERIC](https://eric.ed.gov/?id=EJ1207611)

**Inferido:** Alejandría es una app de consulta, así que "terminar" es mala medida. Entrar, resolver una duda del trabajo y salir es un uso logrado. La app no debería tratarlo como sesión incompleta.

### 2.2 Planificar y recordar: menos de lo que se promete

**Comprobado**
- El experimento más grande, con unas 269 mil personas en 247 cursos, probó planes, contraste mental, compromiso ante otros y escribir por qué el curso importa. Los planes subieron un poco la actividad de las primeras semanas y no cambiaron cuántos terminan. [Kizilcec y otros, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7334459)
- Pedir que se agende día y hora no ayudó en un curso con 18,043 inscritos. Los efectos de más largo plazo salieron levemente negativos. [Baker, Evans y Dee, 2016](https://tom-dee.github.io/files/AERA%20Open%202016.pdf)
- Una ventana para fijar la próxima sesión, con correo de recordatorio, tampoco tuvo efecto general en 15,574 personas. Es un documento de trabajo preliminar. [Rzepka y otros](https://rem.rc.iseg.ulisboa.pt/lese/5e3/files/Papers/planning-prompts_Rzepka.pdf)

**Dónde chocan las fuentes:** un metaanálisis de 642 pruebas encuentra que los planes del tipo "si pasa esto, entonces hago esto" sí funcionan, con efectos de 0.27 a 0.66 desviaciones. Rinden más si la persona ya está motivada y repasa el plan. [Sheeran, Listrom y Gollwitzer](https://kops.uni-konstanz.de/handle/123456789/69905) Mi lectura es que sirven para actos puntuales y se diluyen en un esfuerzo de meses, que es también lo que sugieren los autores del estudio grande.

**Consecuencia:** el plan de la próxima sesión puede existir como opción que él abre. No como paso obligatorio ni como aviso.

### 2.3 Lo que sí mostró efecto

| Qué | Resultado | Cuánto confiar |
|---|---|---|
| **Límite propio a las distracciones** | En un curso de estadística con 657 personas, elegir un tope diario de internet que distrae subió 11 puntos los que terminan y 0.29 desviaciones la nota. Los recordatorios y el bloqueo por sesión no. [Patterson](https://ecommons.cornell.edu/server/api/core/bitstreams/35c4fce5-f8c6-4314-b586-8e33f37f62bc/content) | Medio: experimento, pero un solo curso y voluntarios |
| **Metas de tarea** | Fijarse cuántos exámenes de práctica hacer subió la práctica y la probabilidad de una B+ o más (4.9 puntos). Fijarse una nota no hizo nada. En las mujeres no se vio efecto. [Clark, Gill, Prowse y Rush](https://www.nber.org/papers/w23638.pdf) | Medio: cerca de 4,000 universitarios |
| **Premiar el regreso** | De 53 programas para ir al gimnasio, el mejor daba un premio mínimo por volver tras faltar: 27 % más visitas que el grupo de comparación. Solo el 8 % de los programas dejó un efecto medible al terminar. [Milkman y otros, 2021](https://Www.Gwern.net/doc/statistics/prediction/2021-milkman.pdf) | Medio: es ejercicio, no estudio |
| **Margen para fallar** | Una meta exigente con dos "salvavidas" por semana llevó a cumplir 4.0 días, contra 2.8 con la misma meta sin margen. [Sharif y Shu](https://anderson-review.ucla.edu/wp-content/uploads/2021/03/Sharif-Shu_EmergencyReserveFailure_OBHDP2019.pdf) | Medio: pasos diarios, cuatro semanas |
| **Terminar con algo más llevadero** | Tras una lista muy difícil, agregar ítems de dificultad media hizo que el 73 % y el 78 % prefirieran repetir la sesión más larga. [Finn, 2010](https://pmc.ncbi.nlm.nih.gov/articles/PMC2970645) | Bajo a medio: 44 y 27 estudiantes. Recordaron algo menos de lo difícil |
| **Repartir en varias sesiones** | A igual tiempo total, más sesiones se asocian con mejores resultados. [20 cursos de HarvardX](https://www.learning-analytics.info/index.php/JLA/article/view/4256) y [747 personas de un curso de psicología](https://pmc.ncbi.nlm.nih.gov/articles/PMC7076029) | Medio: es asociación, no experimento |
| **Registrar el avance** | En 138 estudios, seguir el propio avance ayuda a cumplir la meta, más si queda por escrito. Mejora justo lo que se registra. [Nota de la APA](https://www.apa.org/news/press/releases/2015/10/progress-goals) | Alto en general, poco específico |

De la última fila sale una regla: registrar "resolví este ejercicio sin ayuda", nunca "entré hoy". Se mejora lo que se mide.

### 2.4 Rachas, puntos e insignias

**Comprobado**
- **Ver una racha rota desanima.** En una app simulada de portugués, con registro a la vista, eligió seguir el 92 % de quienes veían su racha intacta y el 45 % de quienes la veían rota. El comportamiento previo era el mismo. Con la racha intacta la gente sigue más que sin registro, así que la ganancia existe, pero se paga el día que se rompe. Duele más si la persona siente que fue su culpa, y menos si se puede reparar. [Silverman y Barasch](https://udspace.udel.edu/bitstreams/7e3e3b64-8bf2-4527-ac93-94a160358165/download)
- **La racha cambia lo que se hace.** Cuando GitHub quitó el contador en 2016, bajaron las rachas largas, el trabajo de fin de semana y los días con una sola contribución mínima. [Moldon, Strohmaier y Wachs](https://ar5iv.labs.arxiv.org/html/2006.02371)
- **En Duolingo** hay usuarios que cuentan culpa, ansiedad y abandono tras perder una racha. Son 15 entrevistas a personas que admitieron hacer trampa y mensajes de foros, así que muestra que pasa, no cuánto pasa. [Estudio cualitativo, 2022](https://ar5iv.labs.arxiv.org/html/2203.16175)
- **Premiar por participar** en algo que ya interesaba baja el interés posterior (−0.40 desviaciones en 55 estudios). El comentario verbal positivo lo sube (+0.33). [Deci, Koestner y Ryan, 2001](https://www.selfdeterminationtheory.org/SDT/documents/2001_DeciKoestnerRyan.pdf)
- **El efecto se gasta.** Con 756 estudiantes, empezó a caer a las cuatro semanas y después se recuperó en parte. [Estudio en Brasil](https://link.springer.com/article/10.1186/s41239-021-00314-6)

**A favor, para ser justos:** el juego no es veneno. Un metaanálisis encuentra mejoras en aprendizaje (0.49) y en motivación (0.36), aunque la de motivación deja de ser clara en los estudios más rigurosos. [Sailer y Homner](https://link.springer.com/article/10.1007/s10648-019-09498-w) Otro encuentra una mejora pequeña en motivación (0.26) y casi nada en sentirse competente. [Li, Hew y Du](https://repository.hku.hk/handle/10722/348034)

**Consecuencia:** se queda el juego que está dentro de la materia (mover casas, lanzar redes, calzar la matriz) y sale el que se le pega encima.

### 2.5 Sesiones cortas

**Comprobado**
- La duración ideal no está establecida. Una revisión de 40 estudios encuentra rangos de 1 a 15 minutos y dice que no hay acuerdo. No calcula un efecto conjunto. [Microaprendizaje, 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11774797/)
- El famoso dato de los seis minutos es sobre cuánto se mira un video, no sobre cuánto se aprende. Los autores lo aclaran. [Guo, Kim y Rubin, 2014](https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf?_blank)
- Faltar un día casi no afecta la formación de un hábito, pero faltar muchos sí. El promedio fue de 66 días, con un rango enorme, de 18 a 254. [Resumen de Lally y otros](https://bps.org.uk/research-digest/how-form-habit)

**Inferido:** la unidad de la sesión debe ser una idea cerrada (una ficha, una pregunta), no una cantidad de minutos.

### 2.6 Dejar algo a medias

El consejo popular dice que lo inconcluso se queda en la memoria. Un metaanálisis de 2025 no lo confirma: se recuerda igual lo terminado y lo interrumpido. Lo que sí aparece es que la gente retoma una tarea interrumpida cerca de dos de cada tres veces. [Ghibellini y Meier](https://www.kog.psy.unibe.ch/e48276/e1785865/s41599-025-05000-w1_ger.pdf)

Y anotar en un minuto dónde uno se quedó y qué falta deja la cabeza más libre para lo siguiente. Ese estudio no midió si se retoma mejor. [Leroy y Glomb, nota de la Universidad de Washington](https://www.washington.edu/news/2018/01/16/task-interrupted-a-plan-for-returning-helps-you-move-on/)

**Consecuencia:** la nota de cierre se justifica porque ahorra el arranque y permite soltar el tema. No porque "deje intriga".

### 2.7 Atascarse

**Comprobado**
- Seguir intentando sin avanzar es común: entre los alumnos que pasaron de diez problemas en un tema, unos tres de cada cuatro no llegaron a dominarlo o no lo retuvieron. No pedir pistas se asocia con quedarse dando vueltas. Eran escolares y la relación no prueba causa. [Kai y otros](https://learninganalytics.upenn.edu/ryanbaker/ShiminJEDM.pdf)
- **Hay resultados cruzados sobre cuándo ayudar.** En 61 escolares, la pista a pedido enseñó más que la automática. [Razzaq y Heffernan](https://web.cs.wpi.edu/~nth/pubs_and_grants/papers/2010/ITS/Razzaq%20Hints%20Is%20It%20Better%20to%20Give%20or%20Wait.pdf) En 100 universitarios, un paso a medio hacer puesto en la pantalla ayudó a quienes sabían menos, y casi nadie pedía ayuda por su cuenta. [Maniktala y otros, 2020](https://ar5iv.labs.arxiv.org/html/2009.13371)
- Tratarse con comprensión después de fallar una prueba llevó a estudiar más, no menos. [Breines y Chen, 2012, resumen](https://pubmed.ncbi.nlm.nih.gov/22645164/)

**Consecuencia:** ayuda a pedido siempre visible, y un solo ofrecimiento automático tras tres fallos. Junta las dos evidencias.

### 2.8 Estética

**Comprobado**
- El color agradable y las figuras con rasgos humanos mejoran un poco la comprensión (0.32), la transferencia (0.33) y la motivación (0.26), y hacen que el material parezca menos difícil. En universitarios la mejora de motivación fue menor, entre 0.11 y 0.23. [Metaanálisis de Brom y otros, 2018](https://artemis.ms.mff.cuni.cz/main/papers/emodesign_manuscript_1rev_180928_FINAL_norev.pdf)
- Con 66 estudiantes de educación superior, una versión más cuidada del mismo entorno de evaluación subió el desempeño, las ganas de seguir usándolo y el tiempo voluntario de práctica. [Miller, resumen](https://experts.umn.edu/en/publications/aesthetics-and-e-assessment-the-interplay-of-emotional-design-and/)
- Lo atractivo que no viene al caso perjudica: así salió en 58 estudios con más de 7,500 estudiantes. [Universidad Estatal de Washington](https://news.wsu.edu/press-release/2020/03/19/seductive-details-inhibit-learning)
- Una clase dada con soltura hizo que los estudiantes creyeran haber aprendido más. Rindieron igual que los de la clase torpe. [Resumen de Carpenter y otros, 2013](https://digest.bps.org.uk/2013/05/14/engaging-lecturers-can-breed-overconfidence/)

**Inferido:** esto respalda lo que él dijo, que cuando algo se ve elegante lo motiva más. Respalda también la regla de la maqueta de reservar el amarillo para lo que se mueve.

### 2.9 Conectar con el trabajo y los intereses

La evidencia es más floja de lo que se suele decir.

- Escribir por qué la materia importa no mejoró motivación ni notas en cursos en línea de estadística y métodos (117 estudiantes, notas ya muy altas). [Universidad Estatal de Oregón, 2025](https://ecampus.oregonstate.edu/research/wp-content/uploads/Goldman-Soicher-2025.pdf)
- En el experimento grande, ese mismo ejercicio subió cerca de 2.8 puntos los que terminan entre alumnos de países menos desarrollados, solo en cursos donde ellos venían rezagados. Donde no había rezago, los bajó 1.6 a 1.7 puntos. [Kizilcec y otros, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7334459)
- Adaptar problemas de álgebra a los intereses redujo las trampas para avanzar y subió el interés. Hacerlo en profundidad, con los números tal como se usan en esa afición, bajó el aburrimiento, pero solo rindió mejor en quienes ya usaban números ahí. Son 106 escolares. [Bernacki y Walkington, 2018](https://link.springer.com/10.1007/s40593-018-0168-1)

**Consecuencia:** no pedirle que escriba sobre la importancia del tema. Poner sus casos en los ejercicios, con los números que él de verdad usa.

### 2.10 El tono

En Lima, 261 universitarios leyeron el mismo sílabo en tono que da opciones o en tono que ordena. Con el primero dijeron tener más ganas propias de ir a clase (0.63 desviaciones). Es lo que declararon sobre un curso imaginario, no conducta. [Herrera, Lira-Delcore y Lira Luttges, 2025](https://frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1536821/pdf)

### 2.11 El argumento en contra de "sin fechas"

Dos versiones del mismo curso de programación: en la semana final seguía el 45 % con fechas fijas y el 13 % sin ellas. Cada quien eligió su versión y las reglas de nota eran distintas, así que no prueba que la fecha cause la diferencia. [Ihantola y otros, 2020](https://core.ac.uk/download/362153597.pdf) Alcanza para no descartar la fecha voluntaria del punto 1.9.

---

## 3. Listo para usar

### 3.1 Recorrido de una sesión

| Momento | Qué pasa | Qué guarda la app |
|---|---|---|
| **Abrir** | Portada con buscador y, debajo, su nota y "Seguir" | Nada |
| **Elegir** | Una pregunta, Una ficha o Un rato largo | Tamaño elegido |
| **Entrar** | La figura tal como la dejó, ya movible | Nada |
| **Recordar** | Una pregunta de una ficha anterior, con números nuevos | Respuesta y si usó ayuda |
| **Estudiar** | Apuesta, figura, idea, fórmula, ejercicio | Intentos, ayuda usada, ideas para la app |
| **Cerrar** | Un ejercicio de dificultad media y la nota | Nota, estado de la figura, próximo paso |

El plan pone tres preguntas de repaso al empezar. Sugiero que una vaya al inicio y las demás se repartan, para que la entrada sea ligera. El número exacto le toca al informe 18.

Si entra a consultar, nada de esto aparece. Al pie de la ficha queda un solo botón: **Guardar para estudiar**.

### 3.2 Textos para empezar

**Portada, con nota propia**
> La media de la muestra
> Te dejaste esta nota: "volver a los seis cuadrados, no me convence el n − 1".
> **Seguir**

**Portada, sin nota**
> La media de la muestra
> Ibas por los seis cuadrados. Falta ver qué pasa al dividir entre n − 1.
> **Seguir**

**Elegir tamaño**
> ¿Cuánto quieres hacer hoy?
> **Una pregunta** · **Una ficha** · **Un rato largo**

**Primera vez que abre la app**
> Puedes buscar algo puntual o empezar por la media de la muestra. Si solo vienes a consultar, la app no te va a pedir nada más.

### 3.3 Textos cuando algo no sale

**Botón, siempre visible**
> **No me sale**

**Primer paso**
> Probemos con cuatro casas. Es la misma pregunta y aquí se puede contar a mano.

**Segundo paso, ejemplo de esperanza**
> Mira los seis promedios juntos, no uno por uno. ¿Alrededor de qué número se acomodan?

**Tercer paso**
> Te dejo hecho todo menos el último paso. Ese es tuyo.

**Cuarto paso**
> Queda guardada para otro día. A veces basta con dormirla.

La última frase tiene gracia, pero no la respaldé con un estudio. Si se prefiere ir a lo seguro: "Queda guardada para otro día. Sigamos con otra cosa."

**Tras tres intentos fallidos, una sola vez**
> Esta se está poniendo terca. ¿La vemos más chica?
> **Verla más chica** · **Seguir intentando**

**Trabada en dos días distintos**
> Puede que el problema venga de antes. Esta pregunta se apoya en la varianza, y esa ficha es corta.
> **Ver varianza** · **Dejarla por ahora**

**Respuesta equivocada, forma general**
> Primero, qué da esa respuesta. Después, qué mirar.
> Ejemplo, con 100 encuestas y un error de 2 que se quiere bajar a 1 (la respuesta es 400): "200 saldría si el error bajara al mismo ritmo que sube la muestra. Baja con la raíz. Mira qué pasa al pasar de 100 a 400."

La maqueta ya responde así y está muy bien. Conviene volverlo norma para todos los ejercicios.

### 3.4 Textos para cerrar

**Al terminar una ficha**
> Hoy viste por qué se divide entre n − 1. La próxima vez toca el error estándar, que sale de aquí.
> Para retomar: "seis cuadrados, dividir entre n − 1" **Cambiar la nota**
> **Terminar** · **Una más**

**Al terminar una sola pregunta**
> Listo por hoy.
> **Terminar** · **Una más**

**Si deja una ficha a la mitad**
> Lo dejamos aquí. La figura queda como está.

**Al terminar un capítulo**
> Con esto ya puedes abrir Lohr y leer las secciones 2.3 a 2.5 y la 2.7. Prueba con tres de sus ejercicios. Si alguno se traba, tráelo.
> **Anotar cómo me fue**

**Al dominar una ficha**
> La resolviste en dos días distintos, con otros números y sin ayuda. Esta ya la tienes.

El elogio, cuando lo hay, dice qué hizo. No dice cómo es él ("¡qué capo!") ni lo compara con nadie.

### 3.5 Textos para volver

**De 8 a 30 días**
> Estabas con cuatro casas y seis muestras. La idea era que ningún promedio está obligado a acertar, pero entre todos dan justo el real.
> **Seguir** · **Verlo desde el principio**

**Más de 30 días**
> Todo sigue donde lo dejaste. ¿Por dónde quieres entrar?
> **Seguir con el error estándar**
> **Un repaso corto**, tres preguntas
> **Otra cosa**, ver el temario

**Si en el repaso corto falla dos o tres**
> Normal, esto se borra si no se usa. Te propongo volver a la ficha de esperanza antes de seguir. Es rápida si ya la viste.
> **Ver esperanza** · **Seguir igual**

**Algo que valga la vuelta:** la mejor idea del estudio del gimnasio fue premiar el regreso. Aquí el premio no son puntos. Al volver tras una pausa larga, la figura de entrada puede ser una que todavía no ha visto, como La Ciudad vista de noche o con otro reparto del gasto. Es una inferencia mía, no algo probado.

### 3.6 Puentes con sus lecturas

Cuatro puentes con cuentas comprobadas o fuente leída. Uno por capítulo, al inicio o al cierre.

**Capítulo 1, con Piketty: la desigualdad también encarece la muestra**
> Dos ciudades de 900 hogares tienen el mismo gasto promedio. En una casi todos gastan parecido (S = 5). En la otra hay pocos hogares que gastan muchísimo (S = 20). Entrevistas a 100 en cada una. ¿En cuál te equivocas más, y cuánto?
> **Respuesta:** en la desigual, cuatro veces más. El error estándar es 0.47 en la primera y 1.89 en la segunda.

**Capítulo 1 o 3, con Rawls: promedio contra peor caso**
> No sabes qué lugar te va a tocar, y los cuatro son igual de probables. La sociedad A reparte 4, 20, 30 y 46. La B reparte 14, 16, 20 y 26. ¿Cuál eliges?
> **Por esperanza, A:** promedia 25 contra 19. **Mirando al que queda peor, B:** su mínimo es 14 contra 4.
> Harsanyi defendió lo primero y Rawls lo segundo. La cuenta no decide quién tiene razón, solo muestra en qué se separan.

Es una versión simplificada: Rawls habla de libertades y bienes básicos, no de un solo número. Fuente: [Enciclopedia de Filosofía de Stanford, sección 6.2](https://plato.stanford.edu/ENTRIES/original-position/)

**Capítulo 10, con el Perú colonial: el borde de la mita**
> Entre 1573 y 1812 unos distritos tuvieron que mandar trabajadores a las minas, y sus vecinos no. Melissa Dell comparó a los que quedaron apenas a cada lado de ese límite. Hoy los hogares del lado de la mita consumen cerca de 25 % menos.
> **Pregunta:** ¿por qué comparar solo cerca del borde y no toda la zona con el resto del país?

Fuente: [Dell, 2010](https://econometricsociety.org/publications/econometrica/2010/11/01/persistent-effects-perus-mining). Es el mejor de los cuatro: regresión discontinua, historia económica y Perú a la vez.

**Capítulo 10, con Weber: ¿fue la ética protestante?**
> En la Prusia del siglo XIX los condados protestantes eran más prósperos. Becker y Woessmann proponen otra razón: para leer la Biblia había que aprender a leer. Usan la distancia a Wittenberg como variable instrumental.
> **Pregunta:** ¿qué tendría que ser cierto sobre esa distancia para que la comparación valga?

Fuente: [Becker y Woessmann, 2009, resumen](https://econpapers.repec.org/RePEc:oup:qjecon:v:124:y:2009:i:2:p:531-596.)

### 3.7 Un experimento consigo mismo

Encaja en el capítulo 4 y convierte la constancia en materia de estudio. La app sortea en cada sesión si abre con la figura o con una pregunta, y registra si la sesión se cerró.

Antes de empezar conviene calcular qué se podría ver. Si con una apertura termina 60 % de las sesiones y con la otra 80 %:

| Sesiones por apertura | Probabilidad de detectarlo |
|---|---|
| 20 | 19 % |
| 40 | 41 % |
| 80 | 75 % |
| 90 | cerca de 80 % |

Calculado con la prueba exacta de Fisher, dos colas, al 5 %. Supone sesiones independientes, y las de una misma persona no lo son del todo.

La lección es la buena: con 40 sesiones en total casi seguro no se ve nada, y eso no significa que dé igual. Para decidir el diseño basta con preguntarle qué apertura prefiere.

### 3.8 Qué registrar y qué no

**Registrar en el propio aparato:** ejercicio resuelto o no, si usó ayuda, fecha para espaciar el repaso, nota de cierre, estado de la figura, ideas para la app.

**No registrar ni mostrar:** días sin entrar, días seguidos, minutos totales, comparación entre semanas, consultas como si fueran estudio.

La fecha se guarda porque el repaso la necesita. Lo que no se hace es convertirla en reproche.

---

## 4. Lo que conviene descartar

- **Rachas, también las "amables" con congelador.** Reparar la racha atenúa el golpe, pero mantiene el foco en no faltar.
- **Puntos, niveles, insignias y ligas.** No hay con quién competir, y premiar por entrar puede restarle gusto a algo que ya interesa.
- **Avisos y correos por defecto.** Los recordatorios no mostraron efecto donde se probaron. Si algún día quiere uno, que lo encienda él.
- **Obligar a planificar la próxima sesión.** Sin efecto en los estudios grandes y con señales negativas en uno.
- **Porcentaje de avance del curso.** Con quince capítulos, casi siempre mostraría lo que falta. La maqueta ya lo evita con el señalador.
- **Contador de repasos pendientes.** Es una racha rota con otro nombre.
- **Frases motivacionales, felicitaciones con ruido visual y mascotas.** Suenan a folleto y no dicen nada del trabajo hecho.
- **Pedirle que escriba por qué quiere aprender.** En estadística en línea no cambió nada, y en los cursos masivos ayudó a unos y perjudicó a otros.
- **Mensajes de culpa**, del tipo "te extrañamos" o "hace 12 días que no entras".
- **Bloqueador de distracciones propio.** La evidencia de Patterson es buena, pero la Mac ya trae modos de concentración. Construirlo sería más taller y menos estudio.
- **Vender la sesión corta como atajo.** Una demostración o una deducción larga necesita su rato. Para eso está "Un rato largo".

---

## 5. Lo que no se pudo comprobar y lo que decide Gonzalo

**Límites de esta investigación**
- Leí las páginas con una herramienta que extrae y resume. No pude abrir los archivos originales para cotejar cada cifra en su tabla. Antes de citar un número en otro lado, conviene verlo en el original.
- Algunos artículos largos quedaron leídos hasta cerca del 85 %: Silverman y Barasch, Patterson, Clark, y el de GitHub, entre otros.
- De Miller, Breines y Chen, Becker y Woessmann, Dell, el metaanálisis de planes, el estudio español sobre pausas y la revisión de 63 estudios solo leí el resumen. De Carpenter, Lally, Harkin, Leroy y los detalles atractivos leí notas de prensa o reseñas.
- No incluí el estudio de Hanus y Fox (2015), muy citado contra las insignias, porque solo pude leer una reseña. Un experimento posterior en física, con 102 y 88 estudiantes, no halló efecto de insignias ni tablas de posiciones en el rendimiento. [Balci y otros, 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC8916940)
- No encontré estudios sobre alguien que construye y a la vez usa su propia app para estudiar. El punto 1.5 es una inferencia a partir del plan y del estudio de los límites propios.
- Casi toda la evidencia viene de universitarios o de cursos masivos, no de una sola persona con una app a medida.
- Los puentes de la sección 3.6 pueden cruzarse con los informes 07, 11 y 13. La cantidad de repaso es del 18 y el tutor es del 20.

**Lo que le toca decidir**
1. Si quiere que la app le proponga el tamaño de la sesión o prefiere entrar directo.
2. Si acepta que Claude le pregunte por el capítulo anterior antes de construir uno nuevo.
3. Si quiere "En tus lecturas" dentro de los capítulos o en una sección aparte.
4. Si alguna vez querrá una fecha o un recordatorio. Sugiero empezar sin ninguno.
