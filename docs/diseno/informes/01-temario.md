# 01. El temario frente a cursos y maestrías

Investigación del 22 de diciembre de 2026 (hora de Lima). Compara los 15 capítulos del plan con más de 30 programas, cursos y libros que publican su contenido.

**En una frase:** la parte de estadística, regresión e impacto resiste bien la comparación. La parte de encuestas, que es tu oficio, quedó corta: tiene dos capítulos de quince, deja la falta de respuesta para el final y no dice nada sobre cuestionarios ni sobre muestras no probabilísticas.

La propuesta pasa de 15 a 20 capítulos: 16 de recorrido y 4 en un estante opcional. Tres de los capítulos que se suman salen de partir otros que ya cargaban demasiado, tres son nuevos y uno desaparece al juntar el cálculo.

---

## 1. Lo que cambiaría en la propuesta

Ordenado por impacto. El capítulo 1, La media de la muestra, no se toca.

### 1. Adelantar la falta de respuesta y la calibración

- **Cambio:** sacar ambos temas del capítulo 13 y darles uno propio, el nuevo 7, «Quién falta». El 13 se queda solo con la varianza y pasa a ser el 16.
- **Por qué:** hoy el 13 pide el 12 (varias variables y Taylor), que pide el 5, el 7 y el 11. Para entender por qué ponderas por sexo y edad tendrías que pasar antes por matrices, derivadas e integrales: seis capítulos previos. Lo que de verdad hace falta es la covarianza y los pesos. En el orden nuevo son tres capítulos previos. El cálculo solo lo necesita la linealización de la varianza.
- **Esfuerzo:** bajo ahora, porque el capítulo aún no existe.

### 2. Sumar «La pregunta también falla» (nuevo 8)

- **Cambio:** un capítulo sobre medición y error total de encuesta. Fichas completas: mapa del error total, sesgo contra varianza, fiabilidad. Breves: validez de un índice, modo y encuestador, pregunta sensible con experimento de lista.
- **Por qué:** es el vacío más grande. Los programas completos de encuestas que revisé enseñan cuestionario o medición. Alejandría hoy solo explica el error de elegir a quién preguntar, no el de qué se pregunta. Y ese segundo error no baja con más muestra (hay un ejemplo calculado en la sección 3).
- **Esfuerzo:** medio.

### 3. Sumar «Muestras sin sorteo» (nuevo 9)

- **Cambio:** un capítulo sobre cuotas, paneles voluntarios, cómo combinarlos con una muestra sorteada y respuestas generadas con IA.
- **Por qué:** Lohr le dedica el capítulo 15, que el plan deja «sin capítulo por ahora». Es también el tema que más se está moviendo. Y hace pareja con «Cuando nadie sorteó el programa»: el mismo problema, visto desde el muestreo y desde el impacto.
- **Esfuerzo:** medio.

### 4. Partir los dos capítulos que cargan demasiado

- **El 2, «Estratos y conglomerados»**, resume cuatro capítulos de Lohr (3, 5, 6 y 7). Pasa a ser «Estratos y pesos» (nuevo 5) y «Conglomerados y etapas» (nuevo 6). La especialización del INEI le da a ese mismo contenido dos cursos de 30 horas.
- **El 3, «Distribuciones, pruebas y poder»**, ya está partido en el orden sugerido, que lo visita en dos momentos distintos. Pasa a ser «Probabilidad condicional y covarianza» (nuevo 2) y «Tamaño, pruebas y poder» (nuevo 4).
- **Esfuerzo:** bajo.

### 5. Que el número sea el orden

- **Cambio:** renumerar. Hoy el recorrido es 1, 3, 4, 3, 2, 5, y hay que explicar que «el número identifica al capítulo, no obliga a seguirlo».
- **Por qué:** en una app de consulta el número es lo primero que ves. Si cada capítulo pide solo capítulos con número menor, el índice se explica solo. Lo comprobé con un script: en la propuesta se cumple en los 20.
- **Esfuerzo:** bajo hoy y alto cuando haya fichas construidas. Hay que corregir la maqueta, donde matrices es el 5 y pasaría a ser el 10.

### 6. Enseñar «los dos sorteos» como la idea que une la app

- **Cambio:** una ficha completa en el capítulo 3 que ponga lado a lado sortear a quién entrevistas y sortear a quién le das el programa.
- **Por qué:** Neyman trató ambas cosas con el mismo modelo de urnas. El plan dice que muestreo e impacto comparten el error estándar; en realidad comparten algo más profundo, que es el sorteo. Además es muy visual y reutiliza las cuatro casas del capítulo 1.
- **Esfuerzo:** bajo.

### 7. Meter las respuestas de sí o no

- **Cambio:** una ficha completa de regresión logística en «Regresión» (13), y Rao-Scott como ficha completa en el 16.
- **Por qué:** en una encuesta casi todo es una categoría, y el temario solo trata promedios. Análisis de Datos Categóricos es obligatorio en la maestría de la PUCP. Tu libro ya presenta `glm()`, así que el salto es corto.
- **Esfuerzo:** bajo.

### 8. Juntar el cálculo y crear un estante

- **Cambio:** derivadas, Taylor, gradiente y Lagrange van en un solo capítulo (nuevo 12). Integrales, valores propios e inferencia formal pasan al estante, junto con uno nuevo sobre modelos multinivel y áreas pequeñas.
- **Por qué:** el curso de matemática para politólogos de Harvard junta derivadas, Taylor e integrales en un capítulo y optimización en otro. Ninguno de los cuatro del estante hace falta para trabajar.
- **Esfuerzo:** bajo.

---

## El temario propuesto completo

Las fichas completas llevan figura que se mueve; las breves, idea, fórmula, ejemplo y dónde leerlo.

### Recorrido

| Capítulo | Fichas completas | Fichas breves | Necesita |
| --- | --- | --- | --- |
| **1. La media de la muestra** | Esperanza; varianza; por qué n − 1; error estándar | Población y muestra; intervalo de confianza | Nada |
| **2. Probabilidad condicional y covarianza** | Probabilidad condicional; Bayes; covarianza; varianza de una suma | Independencia; esperanza condicional | 1 |
| **3. Contrafactual y experimentos** | Resultados potenciales; sesgo de selección; los dos sorteos | Qué quieres estimar; dibujar las causas; abandono y contagio; experimento dentro de una encuesta | 1, 2 |
| **4. Tamaño, pruebas y poder** | Límite central; tamaño de muestra; poder y efecto mínimo | Binomial, normal y t; valor p y permutación; errores I y II | 1, 2 |
| **5. Estratos y pesos** | El peso; estratos; repartir la muestra; el costo de pesos desiguales | El marco; muestreo sistemático | 1 |
| **6. Conglomerados y etapas** | Correlación intraclase; efecto de diseño; dos etapas | Tamaño efectivo; cuántos por manzana; método del cubo; sortear un programa por manzanas | 2, 5 |
| **7. Quién falta** | Cuándo sesga no contestar; ajuste por no respuesta; calibración | Tasa de respuesta; imputación; recorte de pesos | 2, 5 |
| **8. La pregunta también falla** | Mapa del error total; sesgo contra varianza; fiabilidad | Validez de un índice; modo y encuestador; pregunta sensible y experimento de lista | 1, 2 (y 3 para el experimento de lista) |
| **9. Muestras sin sorteo** | Muchos datos mal elegidos; combinar con una muestra sorteada | Cuotas; ponderar un panel voluntario; respuestas que no dio una persona | 2, 7 |
| **10. Matrices como transformaciones** | Vector y combinación lineal; matriz; determinante | Base; producto | Nada |
| **11. Sistemas, inversa y proyección** | Inversa; rango e independencia; proyección | Eliminación | 10 |
| **12. Derivadas, Taylor y optimización** | Derivada; Taylor; mínimos y máximos; gradiente | Límite; regla de la cadena; Lagrange | Nada |
| **13. Regresión** | Mínimos cuadrados; variable omitida; cuándo no controlar; respuesta de sí o no | Frisch-Waugh-Lovell; interacción; errores robustos; pesar o no la regresión; predecir no es explicar | 4 para usarla; 11 y 12 para deducirla |
| **14. Diferencias en diferencias y panel** | Dos grupos y dos momentos; tendencias paralelas; efectos fijos | Errores agrupados; entrada escalonada; control sintético | 3, 13 |
| **15. Cuando nadie sorteó el programa** | Emparejamiento; regresión discontinua; variable instrumental | Puntaje de propensión; efecto local; qué método pide cada caso | 3, 13 |
| **16. Varianza en muestras complejas** | Réplicas; linealización; Rao-Scott | Razón y subgrupos; grados de libertad; ¿este dato se publica? | 6, 7, 12 |

### Estante, para una maestría o por gusto

| Capítulo | Fichas completas | Fichas breves | Necesita |
| --- | --- | --- | --- |
| **17. Modelos multinivel y áreas pequeñas** | Encogimiento parcial | Regresión multinivel con posestratificación; áreas pequeñas | 9, 13 |
| **18. Integrales y densidades** | Área y densidad | Esperanza continua; densidad conjunta | 12 |
| **19. Valores propios e índices** | Valor propio; componentes principales | SVD; análisis factorial | 8, 11 |
| **20. Inferencia formal** | Verosimilitud | Consistencia y eficiencia; límite central, demostración; Cramér-Rao; a priori y a posteriori | 4, 12, 18 |

Son 57 fichas completas y 56 breves; 52 y 46 sin contar el estante. Es bastante para una sola persona, así que la regla del plan sigue en pie: ningún otro capítulo completo hasta terminar el 1 como estudiante.

### Tres recorridos

| Si quieres | Capítulos |
| --- | --- |
| Diseñar y ponderar mejor tus encuestas | 1, 2, 5, 6, 7, 8 y 9; el 16 cuando ya tengas el 12 |
| Llegar pronto a la evaluación de impacto | 1, 2, 3, 4, 13, 14 y 15 |
| Preparar la prueba de la Maestría en Estadística de la PUCP | 1, 2, 4, 10, 11 y 13, más consistencia y eficiencia del 20 |

El segundo importa. Diferencias en diferencias pasa del 9 al 14, pero para llegar no hace falta pasar por los capítulos de encuestas ni por los de matemática. Pide cinco capítulos antes; hoy pide cuatro, y el quinto sale solo de partir el 3.

### De dónde sale cada uno

| Antes | Ahora | Qué pasó |
| --- | --- | --- |
| 1 | 1 | Igual |
| 2 | 5 y 6 | Partido |
| 3 | 2 y 4 | Partido |
| 4 | 3 | Sube, y suma los dos sorteos |
| 5 y 6 | 10 y 11 | Iguales |
| 7 y 12 | 12 | Juntos |
| 8 | 13 | Suma respuestas de sí o no y el tema de los pesos |
| 9 | 14 | Suma entrada escalonada, breve |
| 10 | 15 | Igual |
| 11 | 18 | Al estante |
| 13 | 7 y 16 | Partido |
| 14 | 19 | Al estante, unido a la construcción de índices |
| 15 | 20 | Al estante |
| No estaba | 8, 9 y 17 | Nuevos |

### Lohr, capítulo por capítulo

El plan dejaba sin capítulo el 10, el 12 y del 14 al 16. Con este cambio quedan fuera el 12, el 13 y las poblaciones raras del 14.

| Lohr, 3.ª edición | Alejandría |
| --- | --- |
| 2. Muestras simples | 1 |
| 3. Estratos | 5 |
| 4. Razón y regresión | 16 (razón) y 7 (posestratificación) |
| 5, 6 y 7. Conglomerados, probabilidades desiguales, encuestas complejas | 5 y 6 |
| 8. Falta de respuesta | 7 |
| 9 y 10. Varianza y datos categóricos | 16 |
| 11. Regresión con encuestas | 13 y 16 |
| 12 y 13. Dos fases y tamaño de una población | Fuera; ver la sección 4 |
| 14. Poblaciones raras y áreas pequeñas | 17 (solo áreas pequeñas) |
| 15. Muestras no probabilísticas | 9 |
| 16. Calidad de la encuesta | 8 |

---

## 2. Hallazgos con su evidencia

Comprobado significa que leí la página del programa. Lo que concluyo a partir de eso va marcado como inferido.

### Qué enseñan los programas y qué tenía Alejandría

| Tema | Dónde aparece | En el plan actual |
| --- | --- | --- |
| Cuestionario y medición | [Maryland](https://academiccatalog.umd.edu/graduate/courses/surv/) (cinco cursos), [Michigan](https://surveydatascience.isr.umich.edu/education/masters-program/curriculum/), [CIS](https://www.cis.es/documents/d/guest/calendario-xxxiv-curso-posgrado2026_-pdf-xsig), [INEI](https://www.inei.gob.pe/media/ENEI/servicios_participante/Plan_Capacitacion_2026_v6F.pdf), [U. de Chile](https://uchile.cl/cursos/235209/diploma-en-tecnicas-de-encuestas), [Rochester](https://www.sas.rochester.edu/psc/syllabi/20242025/512_PSCI_SurveyMethodsSpring2025.pdf) | No está |
| Error total de encuesta | Maryland y Michigan, dos cursos cada uno; Rochester, en sus lecturas | No está |
| Falta de respuesta, pesos e imputación | Maryland, INEI, [CEPAL](https://www.cepal.org/es/cursos/curso-analisis-encuestas-hogares-r), [ITAM](https://estadistica.itam.mx/sites/default/files/est-24123temasselecmuestreo.pdf), [Complutense](https://biblioteca.ucm.es/data/cont/docs/400-2017-10-23-17-18%20607141%20Muestreo%20avanzado-Sanchez%20Carrion%20M%20MetInvCCSS.pdf), [Southampton](https://www.southampton.ac.uk/courses/2026-27/modules/stat6134) | En el 13, tras el cálculo |
| Muestras no probabilísticas | [Lohr 15](https://www.routledge.com/Sampling-Design-and-Analysis/Lohr/p/book/9780367279509), Maryland (dentro de Fundamentals of Inference), Complutense, Rochester (dos sesiones) | No está |
| Respuestas categóricas | [PUCP](https://posgrado.pucp.edu.pe/maestria/estadistica/plan-de-estudios/) (obligatorio), CEPAL, Southampton, CIS, Maryland | Solo Rao-Scott, en el índice |
| Multinivel o áreas pequeñas | CEPAL, Maryland, Lohr 14, [EMOS](https://cros.ec.europa.eu/system/files/2025-07/EMOS_Learning_Outcomes_2025.pdf) | Aplazado |
| Diagramas causales | [The Effect](https://www.routledge.com/The-Effect-An-Introduction-to-Research-Design-and-Causality/Huntington-Klein/p/book/9781003448969), cuatro capítulos | No está |
| Experimentos, diferencias en diferencias, discontinuidad, emparejamiento e instrumentos | [Uniandes](https://economia.uniandes.edu.co/sites/economia/files/media/meca/pracademicos/202610/MECA-4402-Evaluacion-de-Impacto-2026-10-Rachid-Laajaj.pdf), [CIES](https://cies.org.pe/wp-content/uploads/2025/01/Evaluacion-de-Impacto-brochure-2025.pdf); [Economía de la PUCP](https://facultad-ciencias-sociales.pucp.edu.pe/wp-content/uploads/2026/04/Plan-de-estudios-Economia-vf-08-abril-2026.docx.pdf), los cuatro últimos | Completo |

### Los vacíos ya los había señalado el propio oficio

Un artículo de 2015 en [Survey Practice](https://www.surveypractice.org/article/2855-training-for-the-modern-survey-statistician) define qué debe saber quien trabaja en encuestas. Pone el error total, la psicología de la respuesta y el cuestionario en el núcleo común, y las áreas pequeñas y los modelos multinivel recién en el doctorado. También nombra carencias de la formación habitual. Tres coinciden con este temario:

- La enseñanza de encuestas suele quedarse en un solo curso de muestreo.
- Los marcos muestrales se enseñan menos de lo que se usan.
- La ponderación se corta en el inverso de la probabilidad, cuando en la práctica faltan los ajustes por no respuesta y la calibración.

De ahí salen la ficha «El marco», el lugar del capítulo 7 y que áreas pequeñas vaya al estante.

### Cortes de capítulo

- La [especialización del INEI](https://www.inei.gob.pe/media/ENEI/servicios_participante/Plan_Capacitacion_2026_v6F.pdf) separa diseños básicos (estratos y conglomerados de una etapa) y avanzados (dos y tres etapas, probabilidades desiguales, no respuesta), con 30 horas cada curso.
- [Técnicas de Muestreo I de la UNAM](https://matematicas.posgrado.unam.mx/wp-content/uploads/2024/06/Tecnicas-de-muestreo_obligatorio.pdf) usa cinco de sus nueve temas para lo que Alejandría metía en el capítulo 2, sin contar razón.
- [MIT 18.05](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/calendar/) ve la probabilidad condicional en la clase 3, la covarianza en la 7 y las pruebas desde la 17. Eso respalda partir el capítulo 3. **Inferido:** juntar condicional y covarianza es decisión mía, porque las dos responden cuánto te dice una cosa sobre otra y son lo que te falta para seguir.
- El [curso de matemática para politólogos de Harvard](https://iqss.github.io/prefresher/Math-Prefresher-for-Political-Scientists.pdf) mete derivadas, Taylor e integrales en un capítulo y optimización con restricciones en otro.

### Dónde Alejandría se aparta de los cursos, y está bien

- **Empieza por la media, no por la probabilidad.** MIT 18.05 y [14.310x](https://ocw.mit.edu/courses/14-310x-data-analysis-for-social-scientists-spring-2023/pages/calendar/) hacen lo contrario. Aquí funciona porque las seis muestras de cuatro casas se cuentan a mano. Tú ya lo decidiste y no veo razón para cambiarlo.
- **Adelanta los experimentos.** En 14.310x llegan en la semana 7. En Alejandría pueden ir terceros porque solo piden el capítulo 1 y la probabilidad condicional.

### Lo emergente que sí te sirve

- **Paneles voluntarios.** Una [revisión de 2025 en Survey Methodology](https://www150.statcan.gc.ca/n1/pub/12-001-x/2025001/article/00008-eng.htm) ordena los métodos en dos familias: combinar con una muestra probabilística o trabajar solo con la voluntaria. En su [texto completo](https://eprints.soton.ac.uk/505304/2/Use_of_nonprobability_samples_for_official_statistics_state_of_the_art.pdf) los autores los llaman primeros intentos que necesitan más prueba. Por eso propongo dos fichas completas sobre la idea y dejar los métodos en breve.
- **Más datos no arreglan una mala selección.** Un [informe de 2024 de la OPRE](https://acf.gov/sites/default/files/documents/opre/opre_nonprobability_samples_brief_september2024.pdf), una oficina federal de Estados Unidos, recoge el planteamiento de Meng: si participar se relaciona con lo que mides, el error puede crecer con el tamaño de la población.
- **Respuestas que no dio una persona.** Un estudio publicado en PNAS en octubre de 2026, según lo resume [UCLA Anderson Review](https://anderson-review.ucla.edu/ai-bots-posing-as-humans-arent-yet-an-existential-threat-to-quality-online-research), marcó como posible IA entre 6 % y 41 % de los participantes según la plataforma, con 2.4 % de falsas alarmas entre humanos verificados. El [grupo de trabajo de AAPOR](https://aapor.org/wp-content/uploads/2026/05/Responsible-AI-Integration-In-Survey-Research.pdf) pide hablar de «respuestas sintéticas» y no de «muestras sintéticas». Las cifras envejecen rápido: ficha breve, con fecha.
- **El marco después del censo.** La encuesta poscensal del INEI estimó una omisión de 4.25 % en el Censo 2025, con 11.26 % en Madre de Dios, según una [presentación en la CEPAL](https://www.cepal.org/sites/default/files/2026-11/1220-jose-garcia-godos-2.pdf). Es el mejor ejemplo local posible para la ficha «El marco». Cuando el censo queda viejo, la alternativa son las grillas de población; una [revisión](https://pmc.ncbi.nlm.nih.gov/articles/PMC7488014) encontró 43 encuestas así en 29 países, con precisión por celda desconocida.
- **¿Este dato se publica?** Las [recomendaciones regionales de la CEPAL de 2024](https://repositorio.cepal.org/server/api/core/bitstreams/f04569e6-4f38-42e7-a32b-e0b298e0ab9c/content) evalúan una cifra por su tamaño efectivo, sus grados de libertad y su coeficiente de variación. Es una ficha que puedes usar en el trabajo al día siguiente.
- **Áreas pequeñas ya se hace aquí.** Una [tesis de 2024 de la Maestría en Estadística de la PUCP](https://alicia.concytec.gob.pe/vufind/Record/PUCP_981fcb027b6ce1b3a9bb3a29c3451616/Details) estimó indicadores de 37 distritos de Ica con la ENAHO y los comparó con el censo.

### Los dos sorteos

[Fienberg y Tanur](https://stat.cmu.edu/~brian/905-2008/papers/Fienberg-Tanur-1996.pdf) muestran que asignar un tratamiento al azar es paralelo a sacar una muestra de una población finita, y lamentan que se haya perdido esa conexión. [Lin, Dudoit, Nolan y Speed](https://www.degruyterbrill.com/document/doi/10.1515/jci-2023-0073/html) defienden enseñarlo con cajas de boletos en todos los niveles: cada boleto trae los dos resultados y solo se ve uno. Una [presentación en Michigan](https://surveydatascience.isr.umich.edu/sites/default/files/Mike%20Elliott%20SLIDES%20seminar%2001.17.2024_0.pdf) extiende el paralelo a la no respuesta y a la puntuación de propensión, que es lo que une los capítulos 7 y 15.

### Cuándo agrupar errores y cuándo pesar

- [Abadie, Athey, Imbens y Wooldridge](https://arxiv.org/abs/1710.02926v3) dan dos motivos para agrupar errores estándar: que la muestra se haya sacado por grupos o que el programa se haya asignado por grupos. Es otra vez la idea de los dos sorteos.
- [Solon, Haider y Wooldridge](https://www.nber.org/papers/w18859) distinguen pesar para describir una población de pesar una regresión causal, donde a veces no toca. De ahí la ficha «Pesar o no la regresión».
- [Roth y coautores](https://arxiv.org/abs/2201.01194v3) ordenan los métodos nuevos de diferencias en diferencias, entre ellos los de entrada escalonada. Hoy el plan los aplaza; una ficha breve alcanza para que sepas que el caso existe.

---

## 3. Ejemplos listos para usar

Todos los números salen de un script propio.

### Ficha «Los dos sorteos» (capítulo 3)

**La idea:** un sorteo decide a quién escuchas; otro decide quién recibe el programa. En los dos casos el azar vuelve comparable lo que ves con lo que no ves.

**Figura:** las cuatro casas del capítulo 1, que gastan 2, 4, 6 y 8. A la izquierda se sortean dos para entrevistar. A la derecha se sortean dos para recibir un programa que suma 3 a cada una.

| Casas con programa | Diferencia de promedios |
| --- | --- |
| 2 y 4 | −1 |
| 2 y 6 | 1 |
| 2 y 8 | 3 |
| 4 y 6 | 3 |
| 4 y 8 | 5 |
| 6 y 8 | 7 |

El promedio de las seis es 3, el efecto verdadero. Es la misma demostración que ya hiciste con los promedios de las seis muestras.

**Pregunta de apuesta:** ¿alguna asignación haría creer que el programa hace daño? Sí, la primera: da −1 aunque el programa sume 3 a todas las casas.

### Ficha «Sesgo contra varianza» (capítulo 8)

**La idea:** más encuestas reducen el azar, no una pregunta mal hecha.

Una proporción de 50 % y una pregunta que infla el resultado en 5 puntos:

| Encuestas | Error estándar | Error total típico |
| --- | --- | --- |
| 600 | 2.04 | 5.40 |
| 1 200 | 1.44 | 5.20 |
| 2 400 | 1.02 | 5.10 |
| 10 000 | 0.50 | 5.02 |

El error total típico es la raíz de sesgo² más error estándar². Multiplicar por cuatro la muestra, de 600 a 2 400, mejora 0.3 puntos.

**Figura:** un triángulo rectángulo. Un cateto es el sesgo, fijo; el otro, el error estándar, que se encoge al mover la muestra. La hipotenusa casi no cambia.

### Ficha «Cuándo sesga no contestar» (capítulo 7)

Contesta el 40 %. Entre ellos aprueba el 50 %; entre los que no contestaron, el 35 %.

- Valor real: 0.4 × 50 + 0.6 × 35 = 41 %.
- Sesgo: 0.6 × (50 − 35) = 9 puntos.

**Pregunta de apuesta:** si la tasa de respuesta sigue en 40 % pero ambos grupos aprueban igual, ¿cuánto es el sesgo? Cero. Una tasa baja es un riesgo, no una prueba de sesgo.

### Ficha «Muchos datos mal elegidos» (capítulo 9)

**La idea:** el error de una muestra voluntaria es el producto de tres cosas: cuánto se relaciona participar con lo que mides, qué parte de la población falta y cuánto varía lo que mides.

`error = ρ × √((1 − f) / f) × σ`

Es una igualdad exacta para cada muestra, no una aproximación. La comprobé en una población simulada de 9 000 casos con participación sesgada: los dos lados dieron 2.035137.

Con 25 millones de adultos, una proporción de 50 % y participación apenas relacionada con la respuesta:

| Respuestas en línea | Relación ρ | Error | Equivale a un sorteo de |
| --- | --- | --- | --- |
| 10 000 | 0.001 | 2.5 puntos | unas 400 personas |
| 10 000 | 0.005 | 12.5 puntos | 16 personas |
| 100 000 | 0.005 | 3.9 puntos | unas 160 personas |

El 25 millones es un número redondo de ejemplo. En la vida real ρ no se conoce; la ficha sirve para probar qué pasaría.

### Ficha «Efecto de diseño» (capítulo 6)

`efecto = 1 + (entrevistas por manzana − 1) × correlación intraclase`, con manzanas del mismo tamaño.

| Entrevistas por manzana | Correlación | Efecto | 1 000 encuestas valen por |
| --- | --- | --- | --- |
| 10 | 0.05 | 1.45 | 690 |
| 20 | 0.05 | 1.95 | 513 |
| 25 | 0.20 | 5.80 | 172 |

Las correlaciones son supuestas. La última fila imita lo que pasa al encuestar aulas enteras, donde los estudiantes se parecen más entre sí.

### Ficha «El costo de pesos desiguales» (capítulo 5)

Cien encuestados, la mitad con peso 1 y la mitad con peso 3. La fórmula de Kish da 1.25: valen por 80. Vale cuando los pesos no tienen relación con lo que mides.

### Datos para el índice de la app

```
1  La media de la muestra                   estadística  -
2  Probabilidad condicional y covarianza    estadística  1
3  Contrafactual y experimentos             impacto      1,2
4  Tamaño, pruebas y poder                  estadística  1,2
5  Estratos y pesos                         muestreo     1
6  Conglomerados y etapas                   muestreo     2,5
7  Quién falta                              muestreo     2,5
8  La pregunta también falla                muestreo     1,2
9  Muestras sin sorteo                      muestreo     2,7
10 Matrices como transformaciones           matemática   -
11 Sistemas, inversa y proyección           matemática   10
12 Derivadas, Taylor y optimización         matemática   -
13 Regresión                                estadística  4
14 Diferencias en diferencias y panel       impacto      3,13
15 Cuando nadie sorteó el programa          impacto      3,13
16 Varianza en muestras complejas           muestreo     6,7,12
17 Modelos multinivel y áreas pequeñas      estante      9,13
18 Integrales y densidades                  estante      12
19 Valores propios e índices                estante      8,11
20 Inferencia formal                        estante      4,12,18
```

La parte «Muestreo» ahora incluye cuestionario y no respuesta. Convendría llamarla «Encuestas».

---

## 4. Lo que conviene descartar

- **Un capítulo de aprendizaje automático.** Pesa en varias maestrías: la PUCP pide dos cursos y la [UNI](https://fieecs.uni.edu.pe/wp-content/uploads/2023/12/Programa_MCIES-V3_compressed.pdf) gira en torno a él. No responde ninguna de las tres preguntas de la app. Basta la ficha breve «Predecir no es explicar».
- **Series de tiempo.** Aparecen en economía y finanzas, no en encuestas ni en evaluación.
- **Análisis real y teoría de la medida.** Solo los pide un camino matemático, como la UNI.
- **Un capítulo de R.** Ya lo manejas y cada ficha trae su código.
- **Un capítulo bayesiano propio.** MIT 18.05 le da varias clases, pero aquí se reparte bien entre Bayes (2), encogimiento parcial (17) y a priori (20).
- **Partir «Cuando nadie sorteó el programa» en tres.** Uniandes da una semana a cada método, pero para consulta funcionan mejor juntos, con la ficha que ayuda a elegir.
- **Muestreo en dos fases y captura y recaptura** (Lohr 12 y 13). No los pondría hasta que un estudio tuyo los necesite.
- **Cramér-Rao como ficha completa.** No aparece en el [temario de la prueba de la PUCP](https://posgrado.pucp.edu.pe/wp-content/uploads/2021/10/Temario-M.-Estadistica.pdf); breve y en el estante.

---

## 5. Lo que no pude leer y lo que decides tú

**Límites de esta revisión**

- Leí las páginas con un lector que extrae el contenido, no cada PDF línea por línea. De los documentos muy largos (INEI, AAPOR, PUCP Economía, CEPAL, grillas de población) no alcancé las últimas páginas.
- De Michigan, INEI, la U. de Chile y la PUCP vi nombres de cursos o resúmenes, no sílabos completos. Que un tema no aparezca ahí no prueba que no se enseñe.
- El temario de la Complutense es de 2017-2018. El de Economía de la U. del Pacífico es de 2020 y no lo usé.
- No abrieron: el libro de la CEPAL sobre diseño y análisis de encuestas de hogares, las Notas de Técnicas de Muestreo de Luis Valdivieso (PUCP), los dos artículos de PNAS y el original de Meng. Las notas de Valdivieso valen la pena: están en español y son de un docente de la PUCP. Quizá las abras desde tu cuenta.
- No encontré publicado el plan de la maestría en estadística de San Marcos ni el de La Molina; de La Molina y la UNSAAC solo vi pregrado.
- La maestría nueva de Ciencias Sociales de la PUCP no se contrastó: según el plan, aún no publica sus cursos.
- Las fichas de la sección 3 no se han probado contigo ni en la app.

**Decisiones de Gonzalo**

1. **¿Renumerar ahora?** Lo recomiendo, porque después de construir fichas cuesta mucho más.
2. **¿Entran los capítulos 8 y 9?** Si solo cabe uno, elegiría el 8: el error de medición está en todas tus encuestas, y el panel voluntario solo en algunas.
3. **¿Qué construir después del capítulo 1?** El orden propuesto sigue con el 2. Si pesa más el trabajo que el impacto, después irían 5, 6 y 7.
4. **¿Se construye el estante?** No hasta que elijas maestría.
