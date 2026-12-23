# 07. Evaluación de impacto (capítulos 4, 9 y 10)

Informe para la propuesta de Alejandría. Investigado el 22 y 23 de diciembre de 2026.

**En una línea:** la base del plan es buena, pero los capítulos 9 y 10 se apoyan en textos anteriores a un cambio grande del método, y el capítulo 4 puede contarse con casos peruanos que Gonzalo ya conoce, empezando por la multa por no votar.

**Cómo leer las cifras.** «Leído» quiere decir que abrí la página o el documento enlazado, no solo el resultado del buscador. Los documentos largos los consulté por tramos con una herramienta que extrae lo que se le pregunta, así que no los leí de corrido. «Calculado» quiere decir que lo hice yo en R y que el código está en `07-calculos/`. «Inferido» es criterio mío.

---

## 1. Lo que cambiaría en la propuesta

Ordenado por impacto.

### 1. La entrada escalonada deja de «poder esperar» y pasa a ser la ficha central del capítulo 9
- **Cambio concreto:** en la tabla «Qué matemática pide cada capítulo», el plan deja los «diseños con entrada escalonada» para después. Hay que sacarlos de ahí y crear la ficha 9.4, «Comparaciones prohibidas» (escrita completa en la sección 3).
- **Por qué:** los programas peruanos rara vez empiezan el mismo día en todas partes. Juntos entró a 70 distritos en 2005, a 251 más en 2006 y a 317 más en 2007 ([Young Lives](https://assets.publishing.service.gov.uk/media/58909bf140f0b65934000050/YL-WP153-Impact_of_Juntos_on_nutrition_and_education_in_Peru.pdf)). Con la regresión de siempre se puede obtener un efecto de cero cuando todos los efectos son positivos. Lo comprobé con seis números (sección 3).
- **Esfuerzo:** medio.

### 2. Un caso que recorre los tres capítulos: ¿la multa hace que la gente vote?
- **Cambio concreto:** una pantalla de caso, «Una pregunta, tres métodos», a la que se vuelve desde los capítulos 4, 9 y 10. Tres equipos estudiaron la multa electoral peruana con un experimento, con diferencias en diferencias y con una discontinuidad.
- **Por qué:** es comportamiento electoral peruano, el tema de su tesis. Y muestra algo que ningún manual enseña con un solo caso: los tres métodos coinciden en el signo y no en el tamaño, y la diferencia tiene explicación.
- **Esfuerzo:** medio. Los datos del estudio de diferencias en diferencias tienen paquete de réplica público.

### 3. El efecto local promedio (LATE) se adelanta del capítulo 10 al 4
- **Cambio concreto:** ficha 4.5, «Lo ofrecido y lo recibido» (escrita completa en la sección 3). El 10 la retoma cuando el empujón no es un sorteo.
- **Por qué:** el plan lo ubica en «Cuando no hubo sorteo», pero aparece en casi todo experimento real. En Cuna Más, 36 % de los niños asignados no recibió el programa. Solo pide una división, no una regresión.
- **Esfuerzo:** bajo.

### 4. Diagramas causales en el capítulo 4
- **Cambio concreto:** ficha 4.4 con tres figuras de tres nodos: confusor, mediador y colisionador. El capítulo 8 la usa para «cuándo no controlar».
- **Por qué:** no están en el plan. Son la forma más corta de ver por qué controlar más puede empeorar una estimación. La revisión de su libro ya encontró esa confusión en 11.4 (mezcla mediador y confusor).
- **Esfuerzo:** bajo. Es SVG plano.

### 5. El laboratorio pregunta primero quién recibe el programa
- **Cambio concreto:** en «Medir un programa», agregar un selector antes de los controles actuales: por sorteo entre hogares, por sorteo entre manzanas, a los más pobres. Hoy la maqueta supone siempre sorteo por persona.
- **Por qué:** es la demostración más fuerte que permite La Ciudad. El mismo programa de +3 soles da −12.0 si se entrega a los 450 hogares más pobres, y +3.0 en promedio si se sortea (calculado).
- **Esfuerzo:** bajo.

### 6. Tres piezas que faltan en el temario: control sintético, validez externa y ética
- **Cambio concreto:** control sintético como ficha 9.7; «¿Serviría en otro lugar?» como 4.9; «¿Se puede sortear esto?» como 4.10.
- **Por qué:** ninguna aparece en el índice del plan. La primera tiene un caso peruano de historia económica (el gobierno de Velasco). Las otras dos son las que más se usan en un informe real.
- **Esfuerzo:** medio la primera, bajo las otras.

### 7. Actualizar las lecturas y dos reglas que ya no se sostienen
- **Cambio concreto:** añadir a «Dónde leerlo» las referencias de la sección 2.1. Corregir dos reglas que todavía circulan: «el instrumento es fuerte si F pasa de 10» y «si las tendencias previas no salen significativas, el supuesto se cumple».
- **Esfuerzo:** bajo.

### 8. Corregir tres definiciones del índice de la maqueta
| Entrada | Dice | Propongo |
|---|---|---|
| Aleatorización | «para que los dos grupos se parezcan en todo lo demás» | «para que ninguna diferencia previa favorezca a un grupo. En un sorteo cualquiera pueden salir algo distintos; el error estándar mide cuánto.» |
| Contrafactual | «si el programa no hubiera existido» | «si no hubiera recibido el programa» |
| Errores agrupados | «admiten que las personas de un mismo grupo se parecen entre sí» | «se agrupan por la unidad que se sorteó o que recibió el programa junta, como la manzana o el distrito» |

La segunda importa cuando hay derrames: si el programa no existiera, tampoco cambiarían los vecinos. La tercera sigue a [Abadie, Athey, Imbens y Wooldridge](https://arxiv.org/abs/1710.02926v3): se agrupa por cómo se muestreó o cómo se asignó, no solo porque la gente se parezca.
- **Esfuerzo:** bajo.

### Fichas propuestas y orden

C = completa, B = breve. Las que tienen asterisco están escritas en la sección 3.

| Ficha | Tipo | Idea en una frase | Caso |
|---|---|---|---|
| 4.1 Contrafactual * | C | Lo que le habría pasado a la misma gente sin el programa, que nunca se ve | Cuatro casas |
| 4.2 Sesgo de selección | C | Quienes entran ya eran distintos antes de entrar | Construyendo Perú |
| 4.3 Por qué funciona el sorteo | C | Un sorteo puede fallar; el promedio de todos los sorteos, no | MineduLAB |
| 4.4 Diagramas causales | C | Tres dibujos que dicen qué controlar y qué no | Término de su libro, 11.4 |
| 4.5 Lo ofrecido y lo recibido * | C | El efecto de ofrecer se reparte solo entre quienes aceptan | Cuna Más |
| 4.6 Efecto mínimo detectable | C | Cuenta cuántas unidades sorteaste, no cuántas encuestaste | La Ciudad |
| 4.7 Derrames | B | Si el control también cambia, la comparación se queda corta | Graduación en Cusco |
| 4.8 Casos perdidos | B | Importa quién se fue, no solo cuántos | Beca 18, 25.5 % |
| 4.9 ¿Serviría en otro lugar? | B | Cuatro cosas pueden cambiar: gente, programa, medida y contexto | Laptops, Juntos |
| 4.10 ¿Se puede sortear esto? | B | Cuándo es justo sortear y a quién hay que preguntarle | Comité de ética PUCP |
| 9.1 Dos grupos, dos momentos | C | Restar el cambio de los que no recibieron | Metropolitano de Lima |
| 9.2 Tendencias paralelas | C | El supuesto es sobre un camino que nadie vio | Mi Riego |
| 9.3 Estudio de eventos | C | Mirar antes ayuda, pero no prueba lo de después | Juntos y castigo físico |
| 9.4 Comparaciones prohibidas * | C | Quien ya recibió el programa no sirve como grupo de control | Juntos |
| 9.5 Cuánto aguanta el resultado | B | Qué tan torcidas tendrían que ir las tendencias para borrar el efecto | Juntos, 60 % |
| 9.6 Errores agrupados | B | El número que manda es el de grupos | Sorteo por manzanas |
| 9.7 Control sintético | C | Armar un país parecido con pedazos de otros | Velasco |
| 9.8 Cuando hay dosis | B | Más dinero por distrito no es lo mismo que sí o no | Canon, por desarrollar |
| 10.1 Qué supone cada método | C | Una tabla para elegir y para desconfiar | Todos |
| 10.2 Regresión discontinua * | C | Dos hogares casi iguales, a cada lado de una raya | Pensión 65, JEC |
| 10.3 Corte con filtraciones | B | Cuando cruzar la raya sube la probabilidad, no la asegura | JEC, Beca 18 |
| 10.4 Variable instrumental | C | Algo que empuja y que solo actúa por esa puerta | Servicio militar en Argentina |
| 10.5 Instrumento débil | B | Si empuja poco, el resultado es ruido con decimales | Regla F > 10 |
| 10.6 Emparejar y ponderar | C | Compara parecidos en lo que mediste, y nada más | Construyendo Perú |
| 10.7 La mita como frontera | C | La misma idea en un mapa, y por qué hoy se discute | Dell 2010 |

**Orden de lectura sugerido (inferido):** 4.1 a 4.5; luego 10.2, que se entiende con dos rectas; después 9.1 a 9.4; y al final 10.4, 10.6, 9.7 y 10.7. La 4.6 espera a tamaño de muestra y a conglomerados, como ya dice el plan. Los números de capítulo no cambian.

---

## 2. Hallazgos con su evidencia

### 2.1 Textos y cursos

| Texto | Estado al 23 dic 2026 | Para qué |
|---|---|---|
| [La evaluación de impacto en la práctica](https://publications.iadb.org/publications/spanish/document/La-evaluaci%C3%B3n-de-impacto-en-la-pr%C3%A1ctica-Segunda-edici%C3%B3n.pdf), 2.ª ed. en español, 2017 | Leído el índice. CC BY 3.0 IGO: se puede adaptar citando. No menciona entrada escalonada ni estudio de eventos en lo que pude leer. El control sintético ocupa un recuadro (8.3). La ética es el capítulo 13 | Base en español para 4, 9.1 y 10 |
| [Causal Inference: The Remix](https://mixtape.scunning.com/), Cunningham | Segunda edición del Mixtape. [En papel, 25 ago 2026](https://www.waterstones.com/book/causal-inference/scott-cunningham/9780300272444), 784 páginas. La versión en línea se declara «en proceso». No vi licencia: enlazar, no copiar | Capítulos 9 y 10 del sitio para el 9 de la app; el 11 para control sintético |
| [The Effect](https://theeffectbook.net), Huntington-Klein | [2.ª ed., 2025](https://www.routledge.com/The-Effect-An-Introduction-to-Research-Design-and-Causality/Huntington-Klein/p/book/9781003448969). Versión web gratuita, sin licencia a la vista | El mejor apoyo para diagramas causales (capítulos 6 a 8) |
| [Difference-in-Differences Designs: A Practitioner's Guide](https://www.aeaweb.org/doi/10.1257/jel.20251650), Baker y otros | Journal of Economic Literature, junio 2026. [Versión abierta](https://arxiv.org/pdf/2503.13323v3) | Lectura principal del capítulo 9 |
| [Causal Inference with Differences-in-Differences](https://press.princeton.edu/books/hardcover/9780691264172/causal-inference-with-differences-in-differences), de Chaisemartin y D'Haultfoeuille | Publicado el 8 dic 2026, 360 páginas, con ejercicios en R | Profundización. Es de nivel posgrado |
| [Causal Inference: What If](https://miguelhernan.org/whatifbook), Hernán y Robins | PDF gratuito; el archivo vigente es del 19 ago 2026, con código en R | Consulta. Viene de epidemiología |
| [Curso 101x de J-PAL](https://www.povertyactionlab.org/page/online-courses?lang=en) | Hay edición en español, gratis sin certificado. La de 2026 fue del 8 sep al 20 oct | Acompaña al capítulo 4 |
| Mastering 'Metrics | No encontré segunda edición. Es de antes de los cambios del punto 2.2 | Sigue bien para intuición |

### 2.2 Qué cambió en los métodos

**Diferencias en diferencias.** Es donde más cambió.
- La guía de 2026 propone decidir primero qué efecto se busca y para quién, y armarlo con comparaciones simples de dos grupos y dos momentos. La regresión viene después ([leído](https://arxiv.org/pdf/2503.13323v3), secciones 1 a 5).
- Ponderar cambia la pregunta. En su ejemplo de Medicaid, sin pesos la diferencia es 0.1 y con pesos de población es −2.6: una habla de condados, la otra de personas. Le sirve a Gonzalo, que trabaja con pesos.
- Que las tendencias previas no salgan significativas dice poco. Esas pruebas suelen tener bajo poder, y seguir adelante solo si se pasan puede sesgar el resultado ([Roth, 2022](https://www.aeaweb.org/doi/10.1257/aeri.20210236)).
- Hay una alternativa mejor: decir cuánto tendrían que desviarse las tendencias para borrar el efecto (Rambachan y Roth, descrito en la guía de 2026; en R, paquete HonestDiD).
- Los gráficos de los paquetes nuevos no se leen como los antiguos. Pueden mostrar un quiebre en el momento del programa que sale de cómo se calculan los puntos previos ([Roth, versión de enero de 2026](https://arxiv.org/abs/2401.12309v2)).
- Cuando el tratamiento tiene dosis, comparar dosis entre sí pide un supuesto más fuerte ([American Economic Review, diciembre de 2026](https://www.aeaweb.org/doi/10.1257/aer.20240137)).

**Discontinuidad.**
- No ajustar curvas de grado alto a toda la muestra. Se recomiendan rectas o parábolas cerca del corte ([Gelman e Imbens](https://nber.org/papers/w20405)). La guía práctica de Cattaneo, Idrobo y Titiunik tiene una [segunda parte de 2024](https://arxiv.org/abs/2301.08958) sobre cortes difusos, puntajes discretos y fronteras geográficas.
- En ciencia política, una revisión de los estudios de 2009 a 2018 encontró que la mayoría solo podía detectar efectos grandes y que muchos usaban errores estándar demasiado chicos ([Stommes, Aronow y Sävje](https://arxiv.org/abs/2109.14526)).

**Instrumentos.**
- F > 10 no alcanza. Para usar 1.96 con un 5 % de error de verdad, F tendría que pasar de 104.7; con F = 10 el error estándar se multiplica por 1.75 ([Lee y otros, 2022](https://www.nber.org/system/files/working_papers/w29124/w29124.pdf)). Otra guía prefiere la prueba de Anderson-Rubin incluso con instrumentos fuertes ([Keane y Neal](https://www.cepar.edu.au/publication/practical-guide-weak-instruments)).

**Emparejamiento.**
- Emparejar por puntaje de propensión puede empeorar el balance si se poda demasiado; el puntaje sigue sirviendo para ponderar ([King y Nielsen](https://www.mit.edu/~rnielsen/psnot.pdf)).
- El balance de cuarenta años desde LaLonde: con buen traslape, los métodos modernos dan resultados estables entre sí, pero estable no significa causal ([Imbens y Xu, 2025](https://www.aeaweb.org/doi/10.1257/jep.20251440)).

**Control sintético.** Pide un periodo previo largo, buen ajuste antes del cambio y donantes que no hayan vivido algo parecido. Se revisa quitando donantes uno por uno y adelantando la fecha ([Abadie, 2021](https://aeaweb.org/content/file?id=12409)).

**Validez externa.** Conviene separar cuatro preguntas: otra gente, otra versión del programa, otra medida, otro contexto ([Egami y Hartman](https://www.cambridge.org/core/journals/american-political-science-review/article/elements-of-external-validity-framework-design-and-analysis/2D0914404C84B3F169732FF1D5E39420), CC BY 4.0, se puede adaptar). En unos 600 estudios, la distancia mediana entre un resultado y el promedio de los demás fue de casi 50 % ([Vivalt](https://blogs.worldbank.org/en/impactevaluations/what-do-600-papers-20-types-interventions-tell-us-about-how-much-impact-evaluations-generalize-guest), 2014).

**Ética.** Hay un cuestionario de nueve temas para experimentos sociales ([Asiedu y otros, 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8307908)). En la PUCP, el [reglamento del comité de ética](https://investigacion.pucp.edu.pe/wp-content/uploads/2024/06/2.-Reglamento-del-CEI-CCSSHHyAA.pdf) de Ciencias Sociales (2023) exige aprobación antes de empezar cualquier proyecto con personas, y permite declarar exentos los que usan bases públicas.

### 2.3 Casos reales, por método

#### Una pregunta, tres métodos: la multa por no votar en el Perú

| | Experimento | Diferencias en diferencias | Discontinuidad |
|---|---|---|---|
| Estudio | [León](https://econ-papers.upf.edu/papers/1364.pdf), publicado en 2017 | [Gonzales, León-Ciliotta y Martínez, 2022](https://www.aeaweb.org/doi/10.1257/app.20200482) | [Feierherd, Tuñón y Julcarima-Alvarez, 2022](https://collaborate.princeton.edu/en/publications/does-the-monetary-cost-of-abstaining-increase-turnout-causal-evid/) |
| Qué compara | A 2,275 personas de 10 distritos de la región Lima: a unas se les informó cuánto bajó la multa | Distritos cuya multa bajó más o menos con la reforma de 2006 | Distritos con casi la misma pobreza, a cada lado del corte que fija la multa |
| Resultado | Informar la rebaja bajó la participación 3.1 puntos | S/ 10 más de multa suben la participación cerca de 0.5 puntos | Duplicar la multa sube la participación 1.2 puntos (intervalo de 0.1 a 2.1) |
| Elasticidad | 0.21 | 0.03 | cerca de 0.015 (inferida: 1.2 sobre 81.6) |
| Para quién vale | Votantes que se enteraron | Todo el país, con la información que circula | Distritos cerca del corte |

- **La lección:** el experimento mide qué pasa cuando la gente se entera; los otros dos, qué pasa cuando la ley cambia y muchos no se enteran. El propio equipo de 2022 lo explica así ([versión de 2019](https://aeaweb.org/conference/2020/preliminary/paper/D2FbzsYF)).
- **Un dato para el cierre:** según esa misma versión, cerca del 86 % de los votos que se ganan con más multa son blancos o nulos.
- **Cuidado:** las cifras del segundo estudio salen del borrador de 2019, porque el artículo final es de pago. Del tercero, no usar la frase de que duplicar la multa movería al 8.7 % de los ausentes: con sus números sale 6.5 % y no pude resolver la diferencia.
- **Datos:** el paquete de réplica del segundo está en [openICPSR](https://doi.org/10.3886/E125561V1). No lo abrí ni revisé sus condiciones.

#### Experimentos
- **Cuna Más, visitas a familias** ([informe para el MEF, 2016](https://www.mef.gob.pe/contenidos/presu_publ/ppr/eval_indep/informe_resultados_cuna_mas.pdf)). 180 distritos en 60 tríos; 5,339 niños al final. Asignar el servicio mejoró comunicación en 0.079 desviaciones; recibirlo, 0.122. Participó el 64 %. Es el caso de la ficha 4.5 porque la cuenta se puede rehacer a mano.
- **MineduLAB, videos sobre el valor de estudiar** ([informe, 2018](https://www.minedu.gob.pe/minedulab/pdf/pb-decidiendo-para-un-futuro-mejor-final-2019.pdf)). La deserción urbana a dos años bajó 1.8 puntos, que son 18.8 %. Solo dos de cada tres escuelas recibieron el material en 2016. El informe suma mal las escuelas (1,399 y 1,277 dan 2,676, no 2,626), así que conviene no citar el total.
- **Una laptop por niño** ([BID, 2025](https://publications.iadb.org/publications/english/document/Research-Insights-Do-Children-Benefit-from-Personal-Laptops-in-the-Long-Run.pdf)). 296 escuelas rurales con laptops y 235 de control. Sin efecto en matemática ni lectura; terminar la secundaria a tiempo bajó 3.1 puntos. Buen ejemplo de un «no» que enseña.
- **Programa de graduación en Cusco**, dentro de un estudio en seis países ([Science, 2015](https://economics.mit.edu/sites/default/files/2022-08/science.1260799.pdf)). Sorteó comunidades y después hogares, para poder medir derrames. El Perú fue de los sitios con resultados más débiles: el consumo no mejoró de forma significativa.

#### Diferencias en diferencias
- **Juntos y castigo físico** ([Journal of Development Economics, 2026](https://bettercarenetwork.org/sites/default/files/2026-01/peru_cash_transfer_punishment.pdf)). Es el caso más completo para el capítulo 9: usa la ENDES 2010-2019, entrada escalonada, estimadores nuevos y prueba de sensibilidad. Las palmadas de las madres bajan 2.0 puntos. El resultado aguanta hasta que las tendencias se desvíen cerca de 60 % de la mayor desviación previa.
- **Metropolitano de Lima** ([IZA, documento 12019](https://docs.iza.org/dp12019.pdf)). Compara a quienes viven a menos de 1.5 km de la troncal con quienes viven entre 2 y 6 km, con ENAHO. El empleo sube 3.9 puntos cerca de la troncal y nada claro cerca de los alimentadores. Solo tiene tres años previos.
- **Mi Riego** ([informe para el MEF, 2019](https://mef.gob.pe/contenidos/archivos-descarga/Informe_FINAL_Mi%20Riego_publicar.pdf)). Sirve para aprender a desconfiar: solo dos momentos, así que no puede mirar tendencias previas, y acepta resultados al 85 %.

#### Discontinuidad
- **Pensión 65** ([NBER, 2016](https://www.nber.org/papers/w22995.pdf)). Corte en el puntaje de pobreza. El gasto por adulto equivalente sube 40 %. La proporción que trabaja baja 4 puntos, que el [resumen del MEF](https://www.mef.gob.pe/contenidos/presu_publ/ppr/eval_indep/policy_brief_pension65.pdf) presenta como 9 %. El documento no trae prueba de manipulación del puntaje.
- **Jornada Escolar Completa** ([versión de 2026](https://eprints.lancs.ac.uk/235474/1/manuscript_with_tables_10Jan2026_JHR_Resubmission.pdf)). Entraban las secundarias con ocho secciones o más. Matemática sube 0.185 desviaciones. En la [versión de 2021](https://docs.iza.org/dp14240.pdf) era 0.243: buen ejemplo de cuánto se mueve un número entre versiones.
- **Beca 18** ([MEF, 2019](https://www.mef.gob.pe/contenidos/archivos-descarga/Policy_brief_Beca18_Cohorte_2013_(efectos_de_mediano_plazo).pdf)). Matrícula de 24 puntos más en universidades. Perdió al 25.5 % de la muestra.
- **Seguro Integral de Salud** ([Journal of Public Economics, 2017](https://core.ac.uk/download/420836176.pdf)). Con ENAHO y solo Lima Provincia. Sube el uso de servicios, y también el gasto de bolsillo.

#### Historia económica con estos métodos
- **La mita** ([Dell, 2010](https://econometricsociety.org/publications/econometrica/2010/11/01/persistent-effects-perus-mining)). La frontera de la mita es el corte: dentro, el consumo es cerca de 25 % menor y la desnutrición crónica 6 puntos mayor. Pero [Conley y Kelly](https://www.ucd.ie/economics/t4media/WP2024_17.pdf) rehicieron 30 estudios de este tipo ([publicado en 2025](https://ideas.repec.org/a/eee/inecon/v153y2025ics0022199624001545.html)) y, al tomar en cuenta que los lugares cercanos se parecen, el valor p de la mita pasa de 0.001 a entre 0.06 y 0.19, según en cuántos grupos se divida el mapa. Otro trabajo, un [preprint de 2025](https://ideas.repec.org/p/arx/papers/2506.18947.html), encuentra efectos aún mayores. La discusión sigue abierta, y así debería contarla la app.
- **El legado de Velasco** ([Martinelli y Vega, Economía PUCP, 2019](https://revistas.pucp.edu.pe/index.php/economia/article/download/21589/21221)). Un Perú sintético hecho con otros países de la región. La brecha del PIB por habitante sería de 10 % en 1975, 30 % en 1980 y hasta 50 % en 1990. Los autores estiman en 0.13 la probabilidad de ver algo así por azar, y el dato de 1990 se mezcla con el gobierno de 1985 a 1990.

#### Emparejamiento e instrumentos
- **Construyendo Perú** ([informe para el MEF, 2012](https://www.mef.gob.pe/contenidos/presu_publ/ppr/eval_indep/informe_construyendo_peru.pdf)). Empareja a 975 beneficiarios con 6,588 personas de ENAHO. Los ingresos suben entre S/ 85 y S/ 128 a corto plazo y nada a mediano plazo. No había línea de base.
- **Servicio militar y delito en Argentina** ([J-PAL](https://www.povertyactionlab.org/print/pdf/node/1593?lang=en)). El sorteo por el número de documento empuja a servir. Haber servido sube cerca de 4 % la tasa de delito.
- **Bonos escolares en Colombia** ([J-PAL](https://www.povertyactionlab.org/print/pdf/node/1430?lang=en)). Ganar el sorteo sube 15 puntos la asistencia a colegio privado y 10 puntos la probabilidad de terminar octavo grado.

**Tres evaluaciones de Juntos, tres respuestas.** Útil para la ficha 4.9. Entre hermanos, la desnutrición crónica severa baja 13.4 puntos en los expuestos antes de los 4 años (Young Lives, enlazado arriba). La [evaluación del MEF de 2017](https://mef.gob.pe/contenidos/presu_publ/presu_sect/2017_Programa_JUNTOS_EI_pdf.pdf) no ve efecto en desnutrición y sí en gasto (5.7 %). La de 2026 ve menos castigo físico. Cambian la gente, la medida y el momento, así que no se contradicen.

El MEF dice tener 24 evaluaciones de impacto, repartidas [por sector](https://www.mef.gob.pe/es/presupuesto-publico-sp-18162/5357-evaluaciones-de-impacto). Es la mejor cantera de casos.

### 2.4 Errores típicos de lectura

Cada uno puede ser una pregunta de «Piénsalo antes de verlo».

| Lo que se suele leer | Qué está mal | Ejemplo |
|---|---|---|
| «Mejoró después del programa, entonces funcionó» | Falta saber qué habría pasado igual | Capítulo 10 de su libro |
| «Los que participaron están peor, entonces no sirve» | Un programa para pobres llega a pobres | La Ciudad: −12.0 cuando el efecto es +3 |
| «No fue significativo, entonces no hay efecto» | Puede faltar muestra | Juntos 2017 lo advierte |
| «Bajó 9 %» leído como 9 puntos | Eran 4 puntos | Pensión 65 |
| «El efecto es 0.12» sin decir para quién | Vale para quienes aceptaron por el sorteo | Cuna Más |
| «Las tendencias previas son iguales, supuesto probado» | Lo que importa pasa después, y la prueba ve poco | Roth, 2022 |
| «El efecto vale para todos los beneficiarios» | En una discontinuidad vale cerca del corte | Beca 18, Pensión 65 |
| «p = 0.13, no hay nada» | Con 14 países de comparación, el menor p posible es 1/15 = 0.067 | Velasco |
| «Encuestaron a 5,000, es preciso» | Cuenta cuántos distritos se sortearon | Cuna Más: 180 distritos |
| «Controlaron por todo» | Controlar algo que cambió por el programa borra parte del efecto | Ficha 4.4 |
| «Emparejaron, es como un experimento» | Solo se parecen en lo que se midió | Construyendo Perú |
| «Tres resultados de treinta son significativos» | Con treinta pruebas, alguno sale por azar | Pensión 65: con la corrección, depresión pasa a p = 0.124 |
| «Funcionó en el piloto, funcionará en todo el país» | Cambia quién lo ejecuta y quién se entera | Multa: 0.21 contra 0.03 |

---

## 3. Ejemplos listos para usar

Todos los números se comprobaron en R 4.3.3. La Ciudad es la de la maqueta: el mismo generador con la misma semilla, 900 hogares, promedio de 21.6 soles.

**Una convención visual nueva:** lo que nunca se observa se dibuja con contorno punteado y sin relleno. Lo observado va lleno. La maqueta ya usa el punteado para «el lugar de donde partió», así que no estorba. Rojo sigue siendo el valor real y azul lo estimado.

### Ficha 4.1. Contrafactual
*counterfactual, potential outcomes*

**La idea en una frase.** Es lo que le habría pasado a la misma gente, en el mismo momento, si no hubiera recibido el programa.

**La figura.** Las cuatro casas del capítulo 1. Cada una tiene dos alturas: su gasto sin programa y su gasto con programa. Solo una es real y va llena; la otra va punteada. Tocas una casa para darle o quitarle el programa, y las dos alturas cambian de lugar. Un botón, «Hacer trampa», rellena las punteadas.

| Casa | Sin programa | Con programa | Efecto |
|---|---|---|---|
| A | 2 | 5 | 3 |
| B | 4 | 6 | 2 |
| C | 6 | 7 | 1 |
| D | 8 | 8 | 0 |

El efecto promedio real es 1.5. A la casa más pobre le ayuda más, y a la D no le cambia nada.

**El principio.** Lo que ves cuando comparas a quienes recibieron con quienes no es una suma de dos cosas:

> diferencia que ves = efecto en quienes recibieron + distancia que ya había entre los grupos

La segunda parte es el **sesgo de selección**. En símbolos: E[Y | D=1] − E[Y | D=0] = E[Y₁ − Y₀ | D=1] + (E[Y₀ | D=1] − E[Y₀ | D=0]). Al tocar cada término se enciende su parte: el efecto son los tramos punteados de las casas con programa; la distancia previa, la diferencia entre las dos bases.

**Lo que pasa según quién lo recibe:**

| Reciben | Diferencia que ves | Efecto en ellas | Distancia previa |
|---|---|---|---|
| A y B, las más pobres | −1.5 | 2.5 | −4 |
| A y C | 0 | 2.0 | −2 |
| A y D | 1.5 | 1.5 | 0 |
| B y C | 1.5 | 1.5 | 0 |
| B y D | 3 | 1.0 | 2 |
| C y D, las menos pobres | 4.5 | 0.5 | 4 |

Mira la primera fila. El programa ayudó a las dos casas y, aun así, parece que las perjudicó. Mira la última: casi no hizo nada y parece un éxito.

Ahora promedia la columna de lo que ves: da 1.5, justo el efecto real. Eso hace un sorteo. No acierta siempre, pero no se inclina hacia ningún lado. Es la misma idea de insesgado del capítulo 1, con otra pregunta.

**Cuándo vale.** Siempre que puedas decir con claridad qué es «no recibir». Se complica cuando el programa también cambia a los vecinos, porque entonces ya nadie está en la situación de «sin programa».

**En tus encuestas.** Un antes y después no resuelve el problema: usa el pasado como si fuera el contrafactual. Si todas las casas suben 1 sol porque el año fue bueno, el antes y después de A y B da 3.5, cuando el efecto en ellas es 2.5.

**El mismo cálculo en R**

```r
y0 <- c(A = 2, B = 4, C = 6, D = 8)   # sin programa
y1 <- c(A = 5, B = 6, C = 7, D = 8)   # con programa

grupos <- combn(4, 2)                 # las seis maneras de elegir dos casas
dif <- apply(grupos, 2, function(i) mean(y1[i]) - mean(y0[-i]))

dif            # lo que verías en cada caso
mean(dif)      # 1.5
mean(y1 - y0)  # 1.5, el efecto real
```

**Piénsalo antes de verlo.** Un programa se entrega a las dos casas más pobres y ayuda a las dos. Comparas su gasto con el de las otras. ¿Qué ves?
- *Que gastan más:* Tendría que ayudarles tanto como para pasar a las otras. Mueve la casa A y mira cuánto falta.
- *Que gastan menos:* Sí. Ya gastaban 4 soles menos y el programa les dio 2.5.
- *Que gastan igual:* Eso pasa si reciben A y C. Pruébalo.

**Ejercicios moviendo la figura**
1. Elige dos casas para que la diferencia que ves sea justo el efecto promedio. *Hay dos respuestas: A y D, o B y C.*
2. Con A y B en el programa, cambia el gasto de A sin programa, sin tocar su efecto, hasta que la diferencia sea 0. *A tiene que gastar 5 sin programa y 8 con él.*
3. Haz que el efecto sea 2 en todas las casas. ¿Desaparece el sesgo cuando reciben A y B? *No. La diferencia es −2: el sesgo sigue en −4, porque depende de quién entra y no de cuánto ayuda.*

**Ejercicios para calcular**
1. Quienes recibieron gastan 19 en promedio; los demás, 22. Sabes que sin programa los primeros habrían gastado 16. ¿Efecto en ellos y sesgo? *3 y −6.*
2. Una capacitación atrae a gente con más ganas de trabajar: sin ella, 50 % de los inscritos tendría empleo, contra 40 % de los no inscritos. Después, 58 % de los inscritos trabaja. ¿Qué parte de los 18 puntos es efecto? *8 puntos.*
3. Un antes y después muestra 7 puntos de mejora. En zonas parecidas sin programa la mejora fue de 5. ¿Cuánto le atribuirías, y qué estás suponiendo? *2 puntos, si ambas zonas habrían cambiado igual. Es la puerta al capítulo 9.*

**Error típico.** Decir que el grupo de control «es» el contrafactual. Es un reemplazo, y cada método de estos capítulos es una razón distinta para creer que el reemplazo es bueno.

**Antes y después.** Se apoya en esperanza. Abre la puerta a sesgo de selección, sorteo y todo lo que sigue.

**Dónde leerlo.** La evaluación de impacto en la práctica, capítulo 3. The Remix, capítulo 3. Mastering 'Metrics, capítulo 1.

---

### Ficha 4.5. Lo ofrecido y lo recibido
*intention to treat (ITT), local average treatment effect (LATE), compliers*

**La idea en una frase.** Si solo algunos aceptan, el efecto de ofrecer el programa es el efecto de recibirlo, repartido entre todos los que recibieron la oferta.

**La figura.** La Ciudad con 450 hogares sorteados. Los que reciben la oferta se marcan; los que además participan crecen 3 soles. Un control cambia cuántos aceptan. Debajo, dos barras azules: la chica es el efecto de ofrecer; la grande, el de recibir.

**El principio.**

> efecto en quienes participan por la oferta = efecto de ofrecer ÷ diferencia en participación

Vale con tres condiciones: que la oferta sea al azar, que solo actúe a través de la participación, y que no haya quien participe justo porque *no* le ofrecieron.

**Con datos reales.** Cuna Más sorteó distritos en 2013. Participó el 64 % de los niños asignados. El informe da las dos columnas, y puedes rehacer la segunda:

| Área | Efecto de asignar | ÷ 0.64 | Lo que reporta el informe |
|---|---|---|---|
| Comunicación | 0.079 | 0.123 | 0.122 |
| Resolución de problemas | 0.064 | 0.100 | 0.098 |
| Motricidad fina | 0.061 | 0.095 | 0.094 |
| Personal y social | 0.066 | 0.103 | 0.102 |

Las diferencias son de redondeo y de los controles que usa el informe.

**Tres maneras de equivocarse.** En La Ciudad, el programa da 3 soles a quien participa. Acepta el 61 % de los hogares a los que se les ofrece, sobre todo los más pobres. Promedios de 2,000 sorteos:

| Comparas | Resultado |
|---|---|
| A quienes participaron con todos los demás | −3.1 |
| A quienes aceptaron con el grupo sin oferta | −1.2 |
| A todos los que tuvieron oferta con los que no | 1.8 |
| Lo anterior, dividido entre la participación | 3.0 |

Las dos primeras rompen el sorteo: comparan a gente que se eligió a sí misma. La tercera es correcta y responde otra pregunta.

**Cuál reportar.** Los dos. Quien decide si financiar el programa necesita el efecto de ofrecerlo, porque no puede obligar a nadie. Quien quiere saber si el programa sirve necesita el otro.

**Cuándo falla.** Si la oferta ya cambia algo por su cuenta. Una familia que recibe la visita de inscripción y se anima a llevar al niño al centro de salud, aunque no se inscriba, rompe la segunda condición.

**El mismo cálculo en R**

```r
con <- 23.8; sin <- 22.0           # gasto promedio con oferta y sin oferta
participa_con <- 0.60; participa_sin <- 0

ofrecer <- con - sin
recibir <- ofrecer / (participa_con - participa_sin)
c(ofrecer = ofrecer, recibir = recibir)   # 1.8 y 3.0
```

**Piénsalo antes de verlo.** En un sorteo de becas, 40 % de los ganadores no la usa. Alguien propone sacarlos del análisis, porque «no recibieron nada». ¿Qué pasa?
- *Queda más limpio:* Quienes no la usan no son cualquiera. Al sacarlos solo de un lado, los grupos dejan de parecerse.
- *Se rompe el sorteo:* Sí. En el grupo de control también hay gente que no la habría usado, y no sabes quiénes son.
- *Da igual:* Solo si quienes no la usan fueran iguales al resto, y casi nunca lo son.

**Ejercicios moviendo la figura**
1. Baja la aceptación a la mitad. ¿Qué barra cambia? *La de ofrecer se reduce a la mitad; la de recibir se queda en 3 y se vuelve más imprecisa.*
2. Haz que acepten primero los hogares más ricos. ¿Cuál de las cuatro filas de la tabla sigue bien? *Las dos últimas.*
3. Deja que 10 % del grupo sin oferta consiga el programa por su cuenta. ¿Entre cuánto divides ahora? *Entre la diferencia de participación, no entre la participación del primer grupo.*

**Ejercicios para calcular**
1. Efecto de ofrecer: 1.8. Participa 70 % con oferta y 10 % sin ella. ¿Efecto en quienes participan por la oferta? *1.8 ÷ 0.60 = 3.0.*
2. En MineduLAB la deserción bajó 1.8 puntos y dos de cada tres escuelas recibieron los videos. Si ninguna del control los recibió, ¿cuánto bajó en las que sí? *2.7 puntos.*
3. Si acepta la mitad, ¿cuánta muestra más necesitas para detectar el mismo efecto en quienes reciben? *Cuatro veces más: el efecto que buscas se reduce a la mitad, y la muestra crece con el cuadrado* ([J-PAL](https://www.povertyactionlab.org/resource/power-calculations)).

**Error típico.** Leer 0.122 como el efecto que tendría Cuna Más en cualquier niño. Vale para quienes participaron porque les tocó.

**Antes y después.** Se apoya en contrafactual y sorteo. Abre la puerta a variable instrumental y a corte con filtraciones.

**Dónde leerlo.** La evaluación de impacto en la práctica, capítulo 5. The Remix, capítulo 7.

---

### Ficha 9.4. Comparaciones prohibidas
*staggered adoption, forbidden comparisons*

**La idea en una frase.** Cuando un programa llega en fechas distintas, quien ya lo recibió no sirve para saber qué le habría pasado a quien recién lo recibe.

**La figura.** Dos manzanas en tres años. Sin programa, ambas subirían 1 sol por año (línea punteada). La temprana lo recibe en el año 2 y su efecto crece: 2 soles, luego 6. La tardía lo recibe en el año 3, con efecto de 2.

| | Año 1 | Año 2 | Año 3 |
|---|---|---|---|
| Temprana | 10 | **13** | **18** |
| Tardía | 10 | 11 | **14** |
| Sin programa, cualquiera | 10 | 11 | 12 |

En negrita, los momentos con programa. Un conmutador elige qué comparación se dibuja.

**Las dos comparaciones**
- **Permitida, del año 1 al 2:** la temprana sube 3 y la tardía, todavía sin programa, sube 1. La resta da 2. Correcto.
- **Prohibida, del año 2 al 3:** la tardía sube 3 y la temprana sube 5. La resta da −2. El programa ayudó a la tardía y parece que le quitó.

La temprana sube 5 porque su efecto todavía está creciendo, no porque esa sea la tendencia normal.

**El principio.** La regresión habitual, con efectos fijos de grupo y de año, mezcla las dos. Aquí las promedia por igual: (2 + (−2)) ÷ 2 = **0**. Los tres efectos reales son 2, 6 y 2, y la regresión dice que no pasó nada.

Si el efecto no cambiara con el tiempo, la regresión acertaría. El problema aparece cuando crece, se apaga o es distinto entre grupos, que es lo normal.

**Cómo se arregla.** Compara cada grupo solo con quienes todavía no reciben el programa o nunca lo recibieron. Después promedia esos efectos con pesos que elijas y puedas explicar. Eso hacen, cada uno a su manera, los métodos de Callaway y Sant'Anna, Sun y Abraham, y Borusyak, Jaravel y Spiess.

Con una tercera manzana que nunca recibe (10, 11 y 12), los tres efectos salen exactos: 2, 6 y 2. La regresión habitual, con esa misma manzana, da 2.0, cuando el promedio de los tres es 3.3.

**Con datos reales.** Juntos entró por distritos desde 2005. Un estudio de 2026 usa estos métodos con la ENDES y encuentra que las palmadas de las madres bajan 2.0 puntos. Calcula el efecto con cuatro métodos y dan parecido, que es la revisión que conviene pedir.

**El mismo cálculo en R**

```r
d <- data.frame(
  manzana  = rep(c("temprana", "tardia"), each = 3),
  anio     = rep(1:3, 2),
  gasto    = c(10, 13, 18,  10, 11, 14),
  programa = c(0, 1, 1,  0, 0, 1)
)

coef(lm(gasto ~ programa + manzana + factor(anio), data = d))["programa"]
# cero, salvo el redondeo de la computadora
```

**Piénsalo antes de verlo.** Los tres efectos reales son positivos: 2, 6 y 2. ¿Puede la regresión habitual dar cero?
- *No, tendría que estar entre 2 y 6:* Así sería si promediara efectos. Pero una de sus comparaciones resta parte de un efecto.
- *Sí:* Y también puede salir negativa. Sube a 10 el efecto de la temprana en el año 3.
- *Solo con pocos datos:* No es azar. Aquí no hay ruido, y con un millón de manzanas iguales daría lo mismo.

**Ejercicios moviendo la figura**
1. Haz que el efecto de la temprana no crezca. ¿Qué da la regresión? *2, el valor correcto.*
2. Encuentra un caso donde la regresión dé negativo con todos los efectos positivos. *Con el año 3 de la temprana en 10 de efecto, da −2.*
3. Agrega la manzana que nunca recibe. ¿Qué comparaciones nuevas aparecen? *La temprana y la tardía contra ella, las dos permitidas.*

**Ejercicios para calcular**
1. Una zona pasa de 20 a 26 y otra, sin programa, de 18 a 21. ¿Efecto? *3.*
2. Efectos de la temprana 1 y luego 4; de la tardía, 3. ¿Qué da la comparación prohibida, y qué da la regresión? *3 − (4 − 1) = 0; y (1 + 0) ÷ 2 = 0.5.*
3. Todos los distritos terminan recibiendo el programa, y los últimos entran en 2010. ¿Hasta qué año puedes estimar efectos sin comparaciones prohibidas? *Hasta 2009.*

Para generar variantes: con dos grupos y tres momentos, efectos a y b en la temprana y c en la tardía, la prohibida da c − (b − a) y la regresión da (a + c − (b − a)) ÷ 2. Lo comprobé con 1,000 juegos de números al azar.

**Error típico.** Creer que el arreglo elimina el supuesto. Sigue haciendo falta que, sin programa, los grupos hubieran cambiado igual.

**Antes y después.** Se apoya en tendencias paralelas y efectos fijos. Abre la puerta a estudio de eventos y a sensibilidad.

**Dónde leerlo.** Baker y otros (2026), sección 5. The Remix, capítulo 10. Metrics y La evaluación de impacto en la práctica no lo tratan.

---

### Ficha 10.2. Regresión discontinua
*regression discontinuity, running variable, cutoff*

**La idea en una frase.** Si un puntaje decide quién entra, compara a quienes quedaron apenas a cada lado de la raya.

**La figura.** Cada hogar de La Ciudad es un punto: a lo ancho, su puntaje de pobreza; a lo alto, su gasto. Una línea vertical marca el corte en 20. Dos rectas azules llegan a la línea, una por cada lado, y el escalón entre ellas es el efecto. Arrastras los bordes de la ventana para decidir qué tan lejos miras.

**El principio.** Si nadie puede acomodar su puntaje, quienes sacaron 19.9 y 20.1 son casi iguales. Lo único que cambia de golpe en la raya es el programa, así que el escalón es su efecto **en ese punto**.

**Lo que pasa al mover la ventana.** El efecto real es 3 soles. Promedios de 2,000 repeticiones:

| Miras | Hogares | Resultado | Cuánto varía |
|---|---|---|---|
| A todos los que reciben contra todos los que no | 900 | −9.8 | 0.2 |
| Una recta a cada lado, con toda la ciudad | 900 | 1.7 | 0.5 |
| Ventana de 8 puntos | 621 | 3.0 | 0.9 |
| Ventana de 4 puntos | 343 | 3.0 | 1.2 |
| Ventana de 2 puntos | 176 | 3.0 | 1.7 |

Más ancho es más preciso y puede apuntar mal. Más angosto apunta bien y tiembla. En la práctica, un paquete elige la ventana buscando el equilibrio.

**Cuándo falla**
- **Si la gente acomoda su puntaje.** Se ve como un montón de casos justo del lado conveniente. Por eso se dibuja cuántos hay a cada lado antes de mirar resultados.
- **Si en la misma raya cambia otra cosa.** En el Perú, el mismo puntaje de pobreza abre más de un programa.
- **Si el puntaje tiene pocos valores.** En la Jornada Escolar Completa el corte era ocho secciones: no hay escuelas con 7.9.

**Con datos reales.** Pensión 65 usó el puntaje de pobreza. Entre quienes quedaron cerca del corte, el gasto del hogar por adulto subió cerca de 40 %. Eso no dice qué le pasó al adulto mayor más pobre, que está lejos de la raya.

**El mismo cálculo en R**

```r
set.seed(1)
n <- 5000
puntaje  <- rnorm(n, 20, 6)
programa <- puntaje <= 20
gasto    <- 8 + 0.7 * puntaje + 3 * programa + rnorm(n, 0, 6)

lejos   <- puntaje - 20
ventana <- 4
peso    <- pmax(0, 1 - abs(lejos) / ventana)   # pesa más lo que está cerca

m <- lm(gasto ~ programa * lejos, weights = peso, subset = peso > 0)
coef(m)["programaTRUE"]        # cerca de 3
mean(gasto[programa]) - mean(gasto[!programa])   # sale negativo
```

Es una versión para entender. Para un informe, el paquete `rdrobust` elige la ventana y corrige el intervalo.

**Piénsalo antes de verlo.** Una beca se da desde 14 de nota. ¿A quién le dice algo el resultado?
- *A todos los becados:* Entre ellos hay gente con 19, que no tiene con quién compararse cerca.
- *A quienes sacaron cerca de 14:* Sí. Si te preguntan por subir o bajar un poco el corte, es justo el dato que necesitas.
- *A quienes no la recibieron:* Solo a quienes les faltó poco.

**Ejercicios moviendo la figura**
1. Abre la ventana hasta el borde. ¿Hacia dónde se va el escalón? *Se achica: la recta se acomoda a puntos lejanos.*
2. Activa «algunos acomodan su puntaje». ¿Qué cambia primero, el escalón o el conteo de hogares? *El conteo: aparece un montón a la izquierda de la raya.*
3. Mueve el corte a un lugar falso, donde no hay programa. ¿Qué escalón esperas? *Ninguno. Si aparece, algo anda mal.*

**Ejercicios para calcular**
1. En la raya, la recta de quienes reciben llega a 19.0 y la otra a 16.5. ¿Efecto? *2.5.*
2. Al cruzar el corte de ocho secciones, la participación en la Jornada Escolar Completa sube 47.9 puntos. Si la nota sube 0.116 desviaciones en el mismo lugar, ¿cuál es el efecto de participar? *0.116 ÷ 0.479 = 0.24, la misma división de la ficha 4.5.* (El 0.116 está calculado hacia atrás desde el 0.243 de la versión de 2021.)
3. Con ventana de 4 el resultado es 3.0 con error de 1.2. ¿Se distingue de cero al 95 %? *Sí, apenas: 3.0 ÷ 1.2 = 2.5.*

**Error típico.** Mirar solo el escalón. Primero va el conteo de casos a cada lado.

**Antes y después.** Se apoya en regresión y en contrafactual. Abre la puerta a corte con filtraciones y a la mita como frontera.

**Dónde leerlo.** La evaluación de impacto en la práctica, capítulo 6. The Remix, capítulo 6. Cattaneo, Idrobo y Titiunik, A Practical Introduction, para aplicarla.

---

### Prueba de entrada del capítulo 4

1. **Un distrito recibe un programa y la pobreza baja de 30 % a 25 %. ¿Cuánto se debe al programa?** Cinco puntos / *No se puede saber con eso* / Nada, porque pudo ser azar. Lleva a 4.1.
2. **Los inscritos en un curso ganan más que los no inscritos. ¿Qué falta saber?** *Cuánto habrían ganado sin el curso* / Cuántos se inscribieron / Cuánto costó el curso. Lleva a 4.2.
3. **Hiciste un sorteo y el grupo con programa salió con más mujeres. ¿Falló el sorteo?** *No, eso puede pasar en un sorteo bien hecho* / Sí, hay que repetirlo hasta que queden iguales / Sí, el resultado ya no sirve. Lleva a 4.3.
4. **De los que ganaron la vacante, un tercio no fue. ¿A quiénes comparas para no romper el sorteo?** A los que fueron con los que perdieron / *A todos los que ganaron con todos los que perdieron* / A los que fueron con todos los demás. Lleva a 4.5.
5. **Sorteas 4 distritos y encuestas a 2,000 personas. ¿Qué limita tu precisión?** Las 2,000 personas / *Los 4 distritos* / Las dos por igual. Lleva a 4.6.

La respuesta correcta va en cursiva. En la app hay que variar su posición.

### El laboratorio, con el nuevo selector

Programa de +3 soles para 450 de los 900 hogares de La Ciudad (calculado, 4,000 sorteos; el estratificado, 2,000):

| Quién recibe | Lo que ves en promedio | Cuánto varía | Efecto mínimo detectable |
|---|---|---|---|
| Los 450 más pobres | −12.0 | no hay azar | no aplica |
| Sorteo entre hogares | 3.0 | 0.60 | 1.7 soles |
| Sorteo entre manzanas | 3.0 | 2.66 | 7.4 soles |
| Sorteo entre manzanas, dentro de cada distrito | 3.0 | 0.99 | 2.8 soles |

El efecto mínimo detectable usa 80 % de poder y 5 % de significancia: 2.8 veces la variación.

**Texto de resultado para la app:** «Encuestaste a los mismos 900 hogares. Al sortear manzanas en vez de hogares, el efecto más chico que puedes ver pasa de 1.7 a 7.4 soles. Tu programa de 3 soles deja de verse. Si sorteas dentro de cada distrito, vuelve a 2.8.»

Une el capítulo 2 con el 4: en La Ciudad los hogares de una manzana se parecen mucho (correlación intraclase de 0.77). Es más alta que en casi cualquier encuesta real, así que conviene avisarlo en pantalla.

### Pantalla «Una pregunta, tres métodos»

1. La pregunta, sola: «Si duplicas la multa por no votar, ¿cuánta gente más vota?». Gonzalo apuesta un número.
2. Tres paneles, uno por método. Cada uno muestra a quién compara, y después el resultado.
3. Una recta con los tres resultados en azul y su apuesta en tinta.
4. Pregunta de cierre: «¿Por qué el experimento da más?». La respuesta está en que a esa gente se le avisó.
5. Una línea final: «Los tres dicen que la multa mueve poco o algo. Ninguno dice que mueva mucho».

No hay línea roja en esa figura: aquí nadie conoce el valor real, y decirlo es parte de la lección.

---

## 4. Lo que conviene descartar

- **Un capítulo aparte para aprendizaje automático causal.** Pide regresión y mucha muestra antes. Basta con una mención en 10.6.
- **Una ficha por cada estimador nuevo de diferencias en diferencias.** Comparten la idea de la 9.4. Los nombres van en una lista breve.
- **El árbol de decisión que «elige el método por ti».** Da una seguridad que no existe. La tabla de la 10.1 muestra qué supone cada uno y deja la decisión en quien lee.
- **La jerarquía de métodos con medallas.** Un experimento con mucha gente perdida puede ser peor que una buena discontinuidad.
- **Usar los casos del MEF como ejemplos de resultado firme.** Sirven para practicar la lectura crítica; varios informes admiten poco poder o supuestos que no pueden revisar.
- **Copiar tablas o figuras de los estudios.** Se citan las cifras y se dibuja todo de nuevo.
- **Contar la mita como un hecho cerrado.** Hoy es un debate, y así enseña más.

---

## 5. Lo que no pude comprobar y lo que le toca decidir a Gonzalo

**No pude leer o comprobar**
- El artículo final de Gonzales, León-Ciliotta y Martínez (2022) es de pago. Las cifras son del borrador de 2019 y pueden haber cambiado.
- De la guía de Baker y otros no llegué a la parte final sobre entrada escalonada. Lo que digo de la 9.4 lo sostiene mi cálculo y la introducción de la guía. Antes de publicar la ficha hay que leer su sección 5 completa.
- De The Remix, capítulo 10, solo pude leer el índice de las secciones sobre estimadores nuevos.
- De La evaluación de impacto en la práctica leí el índice y el capítulo 1. No verifiqué las cifras de su caso de práctica (el programa HISP), así que no lo uso.
- Los valores p corregidos de la mita salen del documento de trabajo de 2024; no comparé con la versión publicada en 2025.
- No abrí los paquetes de réplica ni confirmé sus condiciones de uso. Tampoco probé los paquetes de R (`did`, `rdrobust`, `HonestDiD`) ni si corren dentro del navegador.
- No revisé las 24 evaluaciones del MEF una por una, ni encontré una evaluación de dosis con canon que pudiera recomendar para la 9.8.
- El código de las fichas usa solo R base y se ejecutó sin errores.

**Le toca decidir a Gonzalo**
1. ¿La multa por no votar es el caso que recorre los tres capítulos? Es lo que recomiendo. La alternativa es Juntos, con más datos y menos variedad de métodos.
2. ¿La mita y Velasco entran como fichas completas o como lecturas al final? Recomiendo completas, por su gusto por la historia económica. Son dos fichas más por construir.
3. ¿El capítulo 4 crece de cuatro a diez fichas? Si parece mucho, las primeras cinco bastan para una primera versión.
