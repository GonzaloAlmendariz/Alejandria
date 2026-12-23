# 05. Muestreo complejo y casos reales

Investigación del 22 y 23 de diciembre de 2026. Los números de los ejemplos se calcularon con R 4.3.3 (paquetes `survey` 4.2.1 y `sampling` 2.10) y, donde se indica, también en JavaScript.

**En una frase:** el capítulo 13 está al final y pide cálculo, pero casi todo lo que contiene lo usas hoy y no lo necesita. Conviene adelantarlo, corregir el mapa con Lohr y abrir un capítulo 16 para pesos, ausencias y muestras difíciles.

---

## 1. Lo que cambiaría en la propuesta

Ordenado por impacto.

### 1.1 Adelantar el capítulo 13 y quitarle el cálculo como requisito
- **Cambio:** pasa a llamarse «El error en una muestra compleja» y se lee justo después del 2, no entre el 11 y el 15. Pide los capítulos 1, 2 y la covarianza del 3. Solo la ficha de linealización pide derivadas (capítulo 7), y se puede saltar.
- **Por qué:** el plan lo hace depender del capítulo 12, varias variables y Taylor. Eso vale para deducir la linealización. Las réplicas son primas del bootstrap, que Gonzalo ya explica bien en su libro, y Rao-Scott en una tabla de dos por dos se hace a mano con una varianza y una división (ficha A).
- **Esfuerzo:** bajo. Es cambiar orden, requisitos y diagrama.

### 1.2 Rao-Scott en aulas como ficha completa, con dos tablas iguales y conclusiones opuestas
- **Cambio:** la ficha A de este informe entra completa en el 13. La figura tiene diez aulas y un interruptor: comparar por turno o por sexo. La tabla no cambia, 60 % contra 40 %. La conclusión sí: por turno la diferencia deja de ser concluyente (p = 0.118) y por sexo se mantiene (p = 0.013).
- **Por qué:** muestra lo que casi nunca se dice. La corrección no castiga siempre: depende de si lo que comparas cambia entre aulas o dentro de ellas.
- **Esfuerzo:** medio. El cálculo ya está escrito y probado en JavaScript (3.4), sin R dentro del navegador.

### 1.3 Corregir el mapa entre Lohr y la app
- **Cambio:** en el plan y en el filtro de Lohr de la maqueta (constante `LO`), así:

| Lohr, 3.ª ed. | Hoy en el plan | Debería ir a |
|---|---|---|
| 8. Falta de respuesta | 13 | 16, nuevo |
| 9. Estimación de varianza | 13 | 13 |
| 10. Datos categóricos en encuestas complejas | sin capítulo | **13**. Es donde está Rao-Scott |
| 14. Poblaciones raras y áreas pequeñas | sin capítulo | 16 |
| 15. Muestras no probabilísticas | sin capítulo | 16 |
| 12, 13 y 16 | sin capítulo | siguen fuera; el 12 (dos fases), solo como ficha breve |

- **Por qué:** el índice de la maqueta manda Rao-Scott al 13, pero el plan deja sin capítulo justo la parte de Lohr que lo explica. Los títulos salen del [índice de la editorial](https://www.routledge.com/Sampling-Design-and-Analysis/Lohr/p/book/9780367279509).
- **Esfuerzo:** bajo.

### 1.4 Un capítulo 16 nuevo: «Pesos, ausencias y muestras difíciles»
- **Cambio:** cuatro fichas completas (falta de respuesta, calibración y raking, muestras no probabilísticas, un alumno en varias aulas) y cuatro breves (redes de referidos, áreas pequeñas, paneles, dos fases).
- **Por qué:** el 13 mezcla dos preguntas distintas. Una es cuánto baila mi estimación, que es varianza. La otra es si está corrida hacia un lado, que es sesgo. Con una muestra enorme la primera desaparece y la segunda no.
- **Esfuerzo:** alto, repartido. Las breves pueden salir con la primera tanda de consulta.

### 1.5 Un bloque «Diseños que ya usas» al final del capítulo 2
- **Cambio:** dos fichas completas: sorteo en dos pasos con probabilidad proporcional al tamaño (ficha C) y método del cubo (ficha B). El hilo 04 lleva la base: pesos, estratos, conglomerados, correlación intraclase y efecto de diseño.
- **Por qué:** Gonzalo los usó sin conocer la teoría. El cubo además es, literalmente, un objeto 3D que se gira, y no pide nada de los capítulos 5 y 6.
- **Esfuerzo:** medio.

### 1.6 Un tipo de contenido nuevo: «Leer una ficha técnica»
- **Cambio:** una pantalla corta por encuesta real, con cinco preguntas fijas: qué se sorteó primero, cuántos casos por conglomerado, qué se conoce del error, cómo se corrigen las ausencias y qué no dice. Empezar con ENDES, ENAHO, DEVIDA escolar y ENPOVE.
- **Por qué:** la ENDES peruana declara que usa el método del cubo. La teoría que parecía rara está en una encuesta que él conoce.
- **Esfuerzo:** bajo. La tabla de 2.3 ya trae los datos.

### 1.7 Un control de parecido en La Ciudad
- **Cambio:** agregar una regla «cuánto se parecen los de un mismo grupo» y un modo «aulas» con la misma cuadrícula: 36 aulas de 25 alumnos en 4 facultades.
- **Por qué:** calculé la correlación intraclase de la ciudad de la maqueta y da 0.77. Sirve para que el efecto se vea, pero en escuelas reales lo publicado va de 0.00 a 0.21 (2.1). Sin aviso, enseñaría que todo conglomerado destruye la precisión.
- **Esfuerzo:** bajo en datos, medio en interfaz.

### 1.8 Un ajuste de redacción en la maqueta
- **Cambio:** «Método del cubo: sorteo que elige una muestra cuyos promedios **ya calzan**…» debería decir «**casi** calzan».
- **Por qué:** el calce exacto suele ser imposible; la última parte del algoritmo existe para eso.
- **Esfuerzo:** bajo.

### Cómo quedarían los capítulos

| Capítulo | Completas | Breves, solo consulta |
|---|---|---|
| 2, bloque final | Dos etapas y probabilidad proporcional al tamaño; método del cubo | Cuántos por conglomerado; sorteo sistemático |
| 13. El error en una muestra compleja | El conglomerado último; réplicas; Rao-Scott en aulas; linealización (opcional) | Subgrupos sin borrar casos; otras pruebas (Wald); grados de libertad; coeficiente de variación publicable |
| 16. Pesos, ausencias y muestras difíciles | Falta de respuesta; calibración y raking; muestras no probabilísticas; un alumno en varias aulas | Redes de referidos; áreas pequeñas; paneles; dos fases |

Orden sugerido dentro del 13: conglomerado último, réplicas, Rao-Scott, linealización. Lo primero que se ve es la idea que sostiene a las demás: **mira cuánto cambian las aulas entre sí y olvida lo que pasa adentro**.

---

## 2. Hallazgos con su evidencia

Marco **[leído]** lo que está en la página enlazada, **[calculado]** lo que comprobé con código y **[inferido]** lo que es conclusión mía.

### 2.1 Rao-Scott

- **[leído]** La corrección de primer orden divide la chi cuadrado común entre un promedio de efectos de diseño. La de segundo orden también usa cuánto varían esos efectos entre celdas y ajusta los grados de libertad. Las fórmulas están en la [documentación de SAS](https://go.documentation.sas.com/api/docsets/statug/v_023/content/statug_surveyfreq_details71.htm).
- **[leído]** En R, `svychisq()` usa por defecto la versión F de segundo orden; `statistic = "Chisq"` es la de primer orden ([ayuda del paquete](https://faculty.washington.edu/tlumley/old-survey/html/svychisq.html), una versión antigua de la página). En el [ejemplo del autor](https://faculty.washington.edu/tlumley/old-survey/example-chisq.html) la misma tabla da p = 0.022 con F, 0.006 con primer orden y 0.147 con Wald ajustada. Conviene decir siempre cuál se usó.
- **[leído]** Una [comparación de 2025](https://econpapers.repec.org/RePEc:taf:amstat:v:79:y:2025:i:4:p:480-491) entre SAS, R, Python y SUDAAN halla resultados parecidos entre programas para una misma prueba, y valores p distintos entre pruebas. Leí solo el resumen.
- **[leído]** Ignorar el diseño infla las falsas alarmas: con efecto de diseño 2 pasan de 5 % a 30 %, y con 3, a 54 % ([Kim y Rao, 2016](https://www.statcan.gc.ca/en/conferences/symposium2016/program/14737-eng.pdf)).
- **[leído] Las fuentes no coinciden en que siempre funcione bien.** En una [simulación con pesos desiguales y sin conglomerados](https://arxiv.org/pdf/1902.08944), la de primer orden rechazó 2 % en vez de 5 %. Con celdas muy poco frecuentes puede [no existir](https://pmc.ncbi.nlm.nih.gov/articles/PMC4567525): si una celda queda vacía, no se calcula.
- **[calculado]** Simulé 20 aulas de 25 alumnos, sin ninguna diferencia real, 4000 veces por caso. Porcentaje de falsas alarmas; lo correcto es 5:

| Parecido dentro del aula | Compara por turno: común | Rao-Scott 1.er orden | Rao-Scott F | Compara por sexo: común | Rao-Scott F |
|---|---|---|---|---|---|
| 0 | 5.1 | 6.1 | 4.1 | 4.6 | 4.4 |
| 0.02 | 10.7 | 6.8 | 5.4 | 5.0 | 4.7 |
| 0.05 | 18.8 | 6.2 | 4.6 | 5.0 | 4.9 |
| 0.10 | 30.0 | 7.0 | 5.4 | 5.4 | 5.0 |
| 0.20 | 42.7 | 6.2 | 4.5 | 5.0 | 5.0 |

  El margen de la simulación es de unos 0.7 puntos cerca de 5 %. Con 20 aulas, la versión F es la que mejor respeta el 5 %.
- **[inferido]** Cuando la variable de comparación se reparte dentro de cada aula (sexo, edad), la chi cuadrado común se equivoca poco. Cuando es del aula o de la facultad (turno, ciclo, docente), se equivoca mucho. Esta simulación supone que la brecha entre sexos es la misma en todas las aulas; si varía de aula en aula, también hay que corregir.
- **[leído]** El parecido entre alumnos de una misma escuela, en 21 países europeos, va de 0.00 a 0.21 según el tema. Medianas: autoestima 0.02, alcohol en el último mes 0.05, tabaquismo regular 0.13 ([estudio](https://pmc.ncbi.nlm.nih.gov/articles/PMC5757888/); las medianas se sacaron de su tabla). Es por escuela, no por aula. No encontré uno por aula para el Perú.

### 2.2 Método del cubo

- **[leído]** Cada muestra posible es una esquina de un cubo de N dimensiones, y las condiciones de equilibrio cortan ese cubo con un plano. La fase de vuelo camina al azar por el corte hasta una esquina o hasta donde ya no puede seguir. La fase de aterrizaje resuelve lo que quedó a medias, soltando las condiciones lo menos posible ([Deville y Tillé, 2004](https://scispace.com/pdf/efficient-balanced-sampling-the-cube-method-3p7kld5x2u.pdf)).
- **[leído]** Estratificar es un caso particular de equilibrar. Los autores recomiendan pocas variables, relacionadas con lo que mides, y usar equilibrio y calibración juntos. Lo consideran muy apropiado para poblaciones chicas, como las unidades de la primera etapa ([Tillé, 2011](https://www150.statcan.gc.ca/n1/pub/12-001-x/2011002/article/11609-eng.pdf)).
- **[leído]** La [ficha técnica de la ENDES 2022](https://proyectos.inei.gob.pe/endes/2022/DOCUMENTOS/FICHA_TECNICA_ENDES_2022.pdf) dice de su muestreo equilibrado: «se le conoce también como el método del cubo». Lo aplica a conglomerados y a viviendas, con niños menores de 5 años y mujeres en edad fértil entre las variables de equilibrio. La de [2026](https://cdn.www.gob.pe/uploads/document/file/3041581/8604-ficha-tecnica-2026.pdf) lo mantiene.
- **[calculado]** En la ciudad de la maqueta, sorteando 8 de 36 manzanas y entrevistando a todos, el error estándar es 2.55 soles al azar y 0.94 con dos manzanas por distrito. Con el cubo, equilibrando distrito y un gasto anterior que inventé, muy relacionado con el actual (correlación 0.97), baja a 0.70. Con una variable menos relacionada la ganancia sería menor.

### 2.3 Encuestas reales

| Encuesta | Qué se sortea primero | Casos por conglomerado | Dato que enseña algo |
|---|---|---|---|
| [ENDES 2026](https://cdn.www.gob.pe/uploads/document/file/3041581/8604-ficha-tecnica-2026.pdf), Perú | Conglomerado, proporcional al tamaño y equilibrado | 10 viviendas en urbano, 15 en rural | Método del cubo; 36 760 viviendas |
| [ENAHO 2024](https://proyectos.inei.gob.pe/iinei/srienaho/Descarga/DocumentosMetodologicos/2024-63/01_Ficha_Tecnica.pdf), Perú | Conglomerado de unas 140 viviendas, proporcional al tamaño | En Lima, 6.6 en promedio (6244 entre 944) | 11 840 viviendas, cerca de un tercio, son panel |
| [DEVIDA escolar 2017](https://copolad.eu/wp-content/uploads/attachments/Estudio_Nacional_sobre_Prevencion_y_Consumo_de_Drogas_en_Estudiantes_de_Secundaria_2017.pdf), Perú | Colegio; después el aula, con todos los presentes | 23 alumnos por aula y 113 por colegio | Efecto de diseño supuesto: 1.1 a 1.7 en provincias, 2.5 en Lima |
| [II ENPOVE 2022](https://www.inei.gob.pe/media/encuestas/documentos/enpove/Ficha_Tecnica_2022_enpove.pdf), Perú | Segmentos de cinco viviendas, en una sola etapa | 3 viviendas (3680 entre 1228) | Población difícil de ubicar: el marco une cartografía y registros migratorios |
| [Barómetro de las Américas 2023](https://iep.org.pe/wp-content/uploads/2024/04/AB-2023-Peru.-Presentacion-23-de-abril-de-2024.pdf), Perú | Varias etapas, con estratos | No lo dice | Declara ±2.5 % con 1535 casos: es el margen de una muestra simple [calculado] |
| [Casen 2024](https://observatorio.ministeriodesarrollosocial.gob.cl/storage/docs/casen/2024/Ficha_tecnica_Casen_2024.pdf), Chile | Conglomerado de viviendas | No lo dice | Publica su tasa de respuesta: 74.1 % |
| [ENIGH 2024](https://www.inegi.org.mx/contenidos/programas/enigh/nc/2024/doc/889463924517.pdf), México | Conglomerado de 80 a 160 viviendas | 5 en ciudades grandes, 24 en el resto | Varianza por conglomerado último; efecto de diseño de 1.17 a 3.73 según el estado |
| [ERCE 2019](https://dgecold.mep.go.cr/sites/all/files/dgec_mep_go_cr/documentos/manual_de_uso_de_las_bases_de_datos.pdf), UNESCO | Escuela; después aulas completas | Aula entera | Entrega 100 pesos replicados; el manual usa la variante de Fay |

Los promedios por conglomerado de ENAHO, DEVIDA y ENPOVE los dividí yo **[calculado]**.

Tres lecciones que salen de aquí:

1. **No existe «el» efecto de diseño de una encuesta.** En la [ENDES 2019](https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Endes2019/pdf/ApendiceB.pdf), «actualmente unida» tiene 2.153 y anemia de 6 a 35 meses, 1.266. INEI publica el cociente de errores estándar, así que hay que elevarlo al cuadrado para compararlo con el efecto de diseño usual: 4.6 y 1.6 **[calculado]**. Es un error fácil de cometer al leer tablas ajenas.
2. **El conglomerado que cuenta es el primero que se sorteó.** En DEVIDA es el colegio, no el aula. Declarar el aula en R dejaría fuera el parecido entre aulas de un mismo colegio **[inferido]**.
3. **Decir «prueba de chi cuadrado» no alcanza.** El informe de DEVIDA compara prevalencias por sexo así y, en la parte que leí, no dice si corrigió por el diseño. Por sexo el riesgo suele ser menor, según 2.1; por tipo de colegio sería otra historia **[inferido]**.

Para más contexto, CEPAL estimó [efectos de diseño por país](https://repositorio.cepal.org/server/api/core/bitstreams/feb8c8be-6434-41f2-8fd9-f12f71a0739a/content) con encuestas de alrededor de 2020. Chile va de 2.2 en ocupación a 8.3 en pobreza extrema dentro de una misma encuesta. La tabla del Perú está al final del anexo 2 y no la alcancé a leer.

### 2.4 Varianza: linealización y réplicas

- **[leído]** El método del conglomerado último toma toda la variación entre unidades de la primera etapa y es muy usado por las oficinas de estadística ([CEPAL, 2024](https://repositorio.cepal.org/server/api/core/bitstreams/f04569e6-4f38-42e7-a32b-e0b298e0ab9c/content)). El mismo documento lista las réplicas: grupos aleatorios, repetidas balanceadas, jackknife y bootstrap.
- **[calculado]** Con los datos de escuelas de California que trae `survey` (15 distritos sorteados), el error estándar del promedio sale 23.8 linealizando, 26.6 con jackknife y 23.1 con bootstrap. Son caminos distintos para el mismo problema: se parecen y no coinciden.
- **[calculado]** Filtrar la base antes de declarar el diseño cambia el error. En los mismos datos, el total de matrícula de secundaria tiene error 228 997 si se hace bien (`subset()` sobre el diseño) y 191 863 si se borran casos antes. Se perdieron los 7 distritos que no tenían secundaria.

### 2.5 Pesos, falta de respuesta y muestras difíciles

- **[leído]** Calibrar es mover los pesos lo menos posible para que la muestra reproduzca totales conocidos. El raking es una de las distancias posibles; la lineal equivale al estimador de regresión, y se pueden poner topes, aunque muy apretados pueden no tener solución ([Devaud y Tillé, 2019](https://libra.unine.ch/bitstreams/9e007fb7-bad7-45c1-83b2-eb9ab7a8d289/download)).
- **[leído]** En una muestra no probabilística, el error es el producto de tres cosas: la relación entre contestar y lo que se mide, la parte de la población que quedó fuera y lo variada que es la respuesta. En Estados Unidos, 2016, 2.3 millones de respuestas valían para el voto por Trump lo que unas 400 al azar ([Meng, 2018](https://par.nsf.gov/servlets/purl/10207573)). Rehíce la cuenta y da 402 **[calculado]**.
- **[leído]** El grupo de trabajo de AAPOR concluye que no hay un marco único para estas muestras, que toda inferencia descansa en supuestos que deben declararse y que su transparencia debe ser mayor ([informe de 2013](https://www.aapor.org/wp-content/uploads/2022/11/NPS_TF_Report_Final_7_revised_FNL_6_22_13.pdf)).
- **[leído]** Muestras por referidos: en dos redes reales el efecto de diseño típico fue 5.9 y 11, y los intervalos «del 95 %» atraparon el valor real entre 42 % y 72 % de las veces ([Goel y Salganik, 2010](https://pmc.ncbi.nlm.nih.gov/articles/PMC2872407)). El estimador usual pondera por el inverso de la cantidad de contactos y supone, entre otras cosas, que los cupones se reparten al azar ([Gile y Handcock](https://arxiv.org/pdf/0904.1855)).
- **[leído] Un caso de Lima que salió mal y enseña mucho.** En 2011 se probaron referidos para llegar a hombres que tienen sexo con hombres y mujeres trans: 24 semillas reclutaron a 103 personas, la mediana fue una sola ola y dos cadenas aportaron el 52 %. Los autores no aplicaron el estimador porque no alcanzaba ([estudio](https://pmc.ncbi.nlm.nih.gov/articles/PMC4065637)).
- **[leído]** Áreas pequeñas: el estimador de Fay-Herriot combina el dato directo del lugar con lo que predice un modelo, y pesa más el modelo donde la muestra es chica. Chile lo usa para comunas desde Casen 2015 ([Molina, CEPAL, 2019](https://repositorio.cepal.org/server/api/core/bitstreams/5792f51b-c686-4624-9673-6bf6f6fa0d9d/content)). El mapa de pobreza 2018 del Perú usó otro camino, ELL: un modelo de gasto ajustado en la ENAHO y aplicado a cada hogar del censo, para 1874 distritos ([INEI en CEPAL](https://d7.cepal.org/sites/default/files/presentations/estimacion-areas-pequenas-provincias-distritos-peru-inec.pdf)).
- **[leído]** Muestreo indirecto: si llegas a una persona por varios caminos, su peso se reparte entre todos los caminos posibles, y así el estimador es insesgado ([Statistics Canada](https://www150.statcan.gc.ca/n1/pub/12-001-x/2013001/article/11829/section2-eng.htm)).
- **[inferido] Esto toca directamente a las encuestas universitarias en aulas.** Un alumno con seis cursos puede caer por seis aulas; uno con tres, por la mitad. Ver 3.5.

### 2.6 Software

| Para qué | Función | Estado |
|---|---|---|
| Declarar el diseño, varianza, Rao-Scott, raking, réplicas | [`survey`](https://cran.r-project.org/web/packages/survey/): `svydesign`, `svychisq`, `rake`, `calibrate`, `as.svrepdesign`, `subset` | Probado. La página de CRAN que leí muestra la 4.4-8, con guías sobre subgrupos, áreas pequeñas y dos fases |
| Sorteo equilibrado y proporcional al tamaño | [`sampling`](https://search.r-project.org/CRAN/packages/sampling/sampling.pdf): `samplecube`, `balancedcluster`, `balancedtwostage`, `UPsystematic`, `calib` | Probado `samplecube` y `UPsystematic` (2.10) |
| Muestras no probabilísticas | [`nonprobsvy`](https://arxiv.org/pdf/2504.04255) | Leído, sin probar. Necesita además una muestra probabilística o totales de referencia |
| R dentro del navegador | `survey` 4.5-2 figura [compilado para navegador](https://r-forge.r-universe.dev/api/packages/survey) | Compila; no lo ejecuté. Hoy no hace falta para estas fichas (3.4) |

---

## 3. Ejemplos listos para usar

Las fichas siguen el orden de la guía visual de la maqueta.

### 3.1 Ficha A, completa. Rao-Scott en aulas (*Rao-Scott test*) · Capítulo 13

**Figura.** Diez aulas vistas desde arriba, cinco de la mañana y cinco de la noche, cada una con 20 carpetas. Contestó «sí» quien está en tinta. Al lado, la tabla de dos por dos, que no cambia nunca.
- Mando 1, *Comparar por*: turno o sexo. Con turno, las aulas se juntan en dos bloques. Con sexo, cada aula se parte en dos mitades.
- Mando 2, *Mirar*: alumnos o aulas. En alumnos se ven 200 puntos sueltos. En aulas quedan diez barras con su porcentaje, y se nota cuánto cambia una de otra.
- Abajo, dos marcas azules sobre una regla de valor p: la prueba común y la corregida. Una línea roja en 0.05.

**La idea en una frase.** Es la chi cuadrado de siempre, dividida entre lo que tu muestra perdió por encuestar aulas enteras.

**Los números.**

| Aula | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Turno | mañana | mañana | mañana | mañana | mañana | noche | noche | noche | noche | noche |
| «Sí», de 20 | 16 | 8 | 12 | 15 | 9 | 12 | 4 | 8 | 11 | 5 |
| Mujeres que dicen «sí», de 10 | 9 | 4 | 8 | 9 | 5 | 8 | 3 | 4 | 8 | 2 |
| Varones que dicen «sí», de 10 | 7 | 4 | 4 | 6 | 4 | 4 | 1 | 4 | 3 | 3 |

Por turno: 60 de 100 contra 40 de 100. Por sexo: 60 de 100 contra 40 de 100. La chi cuadrado común da 8.00 en las dos, con p = 0.005.

**Resultado.**

| Comparación | Divisor | Rao-Scott F | p |
|---|---|---|---|
| Por turno | 2.60 | 3.07 (1 y 8 grados de libertad) | 0.118 |
| Por sexo | 0.83 | 9.60 (1 y 9 grados de libertad) | 0.013 |

**Una pregunta, antes de ver el resultado.** «Dos tablas idénticas, los mismos 200 alumnos. ¿En cuál le crees más a la diferencia?»
- *En la de sexo.* Correcto. Cada aula compara a mujeres y varones entre sí, así que lo raro de esa aula afecta a los dos lados y se cancela.
- *En la de turno.* Es al revés. Ahí solo hay cinco aulas contra cinco: si te tocaron dos aulas entusiastas en la mañana, la diferencia puede ser de ellas y no del turno.
- *Igual en las dos.* La tabla dice lo mismo, pero no cuenta cómo se juntaron esos 200 casos.

**En símbolos**, para dos grupos de igual tamaño y aulas iguales:

1. Porcentaje de cada aula: 0.80, 0.40, 0.60, 0.75 y 0.45 en la mañana. Su varianza, entre 4, es 0.03125. En la noche da lo mismo.
2. Varianza real de la diferencia: 0.03125 / 5 + 0.03125 / 5 = **0.0125**.
3. Varianza si los 200 fueran sueltos: 0.6 × 0.4 / 100 + 0.4 × 0.6 / 100 = **0.0048**.
4. Divisor: 0.0125 / 0.0048 = **2.604**.
5. Corregida: 8.00 / 2.604 = **3.072**. Se compara con una F de 1 y 8 grados de libertad, porque hay diez aulas y dos turnos.

Por sexo, el paso 2 usa la diferencia mujeres menos varones de cada aula. Su varianza es 0.04; entre 10 aulas, 0.004. El divisor es 0.833.

Al tocar cada número se enciende su parte: el paso 2 levanta las diez barras; el 3 las borra y deja puntos sueltos.

**Cuándo vale.** Encuestas con estratos, conglomerados o pesos. En tablas más grandes hay un divisor por cada comparación y se usa su promedio; la versión F ajusta además por lo distintos que son. Cuidado con pocas aulas y con celdas casi vacías. No arregla una muestra mal elegida ni la falta de respuesta.

**En tus encuestas.** Declara como conglomerado lo primero que sorteaste. Si sorteaste facultades y después aulas, es la facultad. Reporta qué prueba usaste: «chi cuadrado con corrección de Rao-Scott de segundo orden». El tamaño del divisor cuenta otra parte de la historia: aquí 100 alumnos por turno valen lo que unos 38 sueltos.

**El mismo cálculo en R.**

```r
library(survey)
si    <- c(16, 8, 12, 15, 9,  12, 4, 8, 11, 5)      # "sí" por aula, de 20 alumnos
base  <- data.frame(
  aula  = rep(1:10, each = 20),
  turno = rep(c("mañana", "noche"), each = 100),
  resp  = unlist(lapply(si, function(s) rep(c("sí", "no"), c(s, 20 - s)))),
  peso  = 1)

chisq.test(table(base$turno, base$resp), correct = FALSE)   # 8.00, p = 0.005

dis <- svydesign(ids = ~aula, strata = ~turno, weights = ~peso, data = base)
svychisq(~turno + resp, dis)                                # F = 3.07, p = 0.118
```

**Antes y después.** Se apoya en varianza, efecto de diseño y conglomerado último. Abre la puerta a regresión logística con encuestas.

**Dónde leerlo.** Lohr, capítulo 10; ayuda de `svychisq`.

**Ejercicios.**
1. Las cinco aulas de la mañana dicen todas 12 de 20 y las de la noche todas 8 de 20. ¿Cuánto vale el divisor? *Cero: las aulas de un turno no varían. La fórmula se rompe, y en la práctica es señal de revisar los datos.*
2. La chi cuadrado común da 8 y hay ocho grados de libertad. ¿Desde qué divisor deja de ser significativa al 5 %? *Desde 1.50, porque el corte de F es 5.32 y 8 / 5.32 = 1.50.*
3. Con 200 alumnos, ¿qué ayuda más en la comparación por turno: 20 aulas de 10 o 5 aulas de 40? *20 aulas de 10. La información sobre el turno viene de cuántas aulas hay.*

**Laboratorio que la acompaña.** «Cien encuestas donde no hay nada que encontrar»: 20 aulas de 25, sin diferencia real. Una regla mueve el parecido entre compañeros de 0 a 0.20, y se cuentan las falsas alarmas de cada prueba. Debe salir cerca de la tabla de 2.1. En 0.10 y por turno, alrededor de 30 de 100 con la prueba común y 5 con la corregida.

### 3.2 Ficha B, completa. Método del cubo (*cube method*) · Capítulo 2

**Figura.** Un cubo que se gira, con tres aulas de 10, 20 y 30 alumnos. Cada eje es un aula: 0 si no sale, 1 si sale. Sus ocho esquinas son las ocho muestras posibles. En el centro, un punto azul: cada aula tiene probabilidad un medio.
- Botón *Cortar*: aparece el plano de las muestras equilibradas, las que estiman bien el total de 60 alumnos. Corta al cubo en un paralelogramo de cuatro puntas.
- Botón *Volar*: el punto sale en una dirección al azar dentro del corte, choca con un borde y sigue por él hasta una punta.
- Botón *Aterrizar*: aparece solo si la punta no es una esquina del cubo.

**La idea en una frase.** Sortea entre todas las muestras posibles, pero caminando solo por donde los totales que ya conoces salen bien.

**Los números.** Con probabilidad un medio, cada alumno elegido vale por dos.

| Punta del corte | Qué significa | Total estimado |
|---|---|---|
| (0, 0, 1) | Sale solo el aula de 30 | 60, exacto |
| (1, 1, 0) | Salen las de 10 y 20 | 60, exacto |
| (0, 1, 1/3) | Sale la de 20 y la de 30 queda en duda | hay que aterrizar |
| (1, 0, 2/3) | Sale la de 10 y la de 30 queda en duda | hay que aterrizar |

Aterrizar en (0, 1, 1/3) es sortear el aula de 30 con probabilidad un tercio. Si sale, el total estimado es 100; si no, 40. Se perdió el equilibrio, pero cada aula conserva su probabilidad de un medio.

**Resultado.** En 20 000 repeticiones, entre 42 y 46 % de los vuelos terminó en una esquina exacta, según cómo se sortee la dirección; el resto tuvo que aterrizar. El error típico del total queda cerca de 21 alumnos, contra 37.4 si cada aula se decide con una moneda. Con tres aulas aterrizar pesa mucho; con más aulas pesa cada vez menos.

**Una pregunta.** «¿Por qué no elegir a mano la muestra que mejor calza?» *Porque dejaría de ser un sorteo. En el cubo cada aula conserva su probabilidad, y por eso se puede calcular el error.*

**En símbolos.** Para cada variable conocida x, la suma de x / π entre las elegidas debe ser casi igual a la suma de x entre todas. Tocar x cambia la inclinación del plano; tocar π mueve el punto de partida.

**Cuándo vale.** Necesitas el dato de equilibrio de **todas** las aulas antes de sortear. Pocas variables y relacionadas con lo que mides. Si después calibras, calibra también con esas variables. El cálculo del error no es el de una muestra simple: se hace con lo que queda sin explicar por ellas.

**En tus encuestas.** Con 8 aulas de 36 no alcanza para estratificar a la vez por turno, ciclo y tamaño. El cubo acerca los tres. En una prueba con respuestas inventadas que dependían de turno y ciclo, el error bajó de 4.4 a 2.1 puntos frente a sortear solo proporcional al tamaño. La ENDES lo usa.

**En R.**

```r
library(sampling)
set.seed(1)
marco <- data.frame(aula = 1:36,
                    alumnos = round(runif(36, 15, 45)),
                    turno   = rep(0:1, 18),
                    ciclo   = rep(1:4, each = 9))
pik <- inclusionprobabilities(marco$alumnos, 8)     # proporcional al tamaño, 8 aulas
X   <- cbind(pik,                                   # fija el número de aulas
             alumnos = marco$alumnos,
             noche   = marco$turno * marco$alumnos,
             ciclo   = marco$ciclo * marco$alumnos)
s <- samplecube(X, pik, comment = FALSE)            # 1 = elegida
rbind(estimado = colSums((X / pik)[s > 0.5, ]),
      real     = colSums(X))
```

Salen 8 aulas y 1096 alumnos, exactos. Alumnos de noche: 548 contra 529. Ciclo: 3014 contra 2701. Por eso «casi calzan», y con ocho aulas el casi se nota.

**Antes y después.** Se apoya en probabilidad de inclusión y estratos. Abre la puerta a calibración. Con el capítulo 6 se entiende el corte como un sistema de ecuaciones.

**Dónde leerlo.** Deville y Tillé (2004); Tillé (2011), más aplicado.

**Ejercicio.** Tres aulas del mismo tamaño y se eligen exactamente dos. ¿Qué figura es el corte? *Un triángulo con puntas (1,1,0), (1,0,1) y (0,1,1). Todas son esquinas: nunca hay que aterrizar y cada muestra sale un tercio de las veces.* Comprobado con `samplecube`: 33.5, 33.8 y 32.7 %.

### 3.3 Ficha C, completa. Dos sorteos: el aula y el alumno (*two-stage sampling*, *PPS*) · Capítulo 2

**Figura.** Cuatro aulas de 40, 30, 20 y 10 alumnos como bloques de largo proporcional, puestos en fila sobre una regla de 100. Una flecha cae al azar: el aula de 40 ocupa más regla y sale más veces. Después, dentro del aula, se encienden cinco carpetas.

**La idea en una frase.** El aula grande tiene más opciones de salir, pero dentro de ella cada alumno tiene menos; las dos cosas se cancelan.

**Los números.** Se elige un aula.

| Aula | Proporcional al tamaño y 5 alumnos | Aula al azar y 5 alumnos | Aula al azar y todos | Proporcional al tamaño y todos |
|---|---|---|---|---|
| 40 | 40/100 × 5/40 = **5 %** | 3.1 % | 25 % | 40 % |
| 30 | 30/100 × 5/30 = **5 %** | 4.2 % | 25 % | 30 % |
| 20 | 20/100 × 5/20 = **5 %** | 6.3 % | 25 % | 20 % |
| 10 | 10/100 × 5/10 = **5 %** | 12.5 % | 25 % | 10 % |
| ¿Hace falta ponderar? | No | Sí | No, pero no sabes cuántos encuestarás | **Sí** |

**El error que más importa.** La última columna: sortear proporcional al tamaño y encuestar al aula completa. Si las aulas de 40, 30, 20 y 10 dicen «sí» en 40, 50, 60 y 70 %, el valor real es 50 %. Juntando a todos los alumnos sin pesos se tiende a 46.7 %, porque las aulas grandes entran dos veces: por el sorteo y por su tamaño. Se arregla con el peso, o promediando los promedios de las aulas.

**Una pregunta.** «Sorteaste las aulas en proporción a su tamaño y encuestaste a todos los presentes. ¿Necesitas pesos?» *Sí.*

**Cuándo vale.** El «5 %» exige saber el tamaño real del aula. Si el registro dice 40 y hay 32, el peso se corrige.

**En tus encuestas: ¿cuántos por aula?** Con un parecido de 0.08:

| Diseño | Alumnos | Valen lo que… |
|---|---|---|
| 20 aulas de 25 | 500 | 171 sueltos |
| 50 aulas de 10 | 500 | 291 sueltos |

El número más conveniente por aula depende del costo: raíz de (costo de entrar al aula / costo de un alumno más) × (1 − parecido) / parecido. Si entrar cuesta como 10 cuestionarios, conviene cerca de 11. Si cuesta como 100, unos 34, o sea el aula completa. En encuestas autoaplicadas un alumno más casi no cuesta: encuestar a todos es razonable, y lo que hay que cuidar es el **número de aulas**.

**En R.** `svydesign(ids = ~aula, strata = ~facultad, weights = ~peso, data = base)`, con `peso = 1 / (prob_aula * prob_alumno)`.

**Antes y después.** Se apoya en probabilidad condicional y peso. Abre la puerta a conglomerado último y falta de respuesta.

**Dónde leerlo.** Lohr, capítulos 5 y 6.

**Ejercicios.** 1. Se eligen 2 de esas aulas proporcional al tamaño y 5 alumnos en cada una. ¿Probabilidad de un alumno del aula de 20? *2 × 20/100 × 5/20 = 10 %.* 2. ¿Y cuánto vale su peso? *10.*

### 3.4 Rao-Scott en el navegador, probado contra R

Sirve para tablas de cualquier tamaño, con estratos, conglomerados y pesos. Los tres casos de prueba dieron lo mismo que `svychisq`: las dos comparaciones de la ficha A y una tabla de 3 × 4 con 600 casos, 24 conglomerados, 4 estratos y pesos desiguales (F = 0.36565, 5.0232 y 100.464 grados de libertad en ambos).

```js
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,a,k)=>s+a*B[k][j],0)));
const tr=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const resuelve=(A,B)=>{const n=A.length,M=A.map((r,i)=>[...r,...B[i]]);
  for(let i=0;i<n;i++){let p=i;for(let r=i;r<n;r++)if(Math.abs(M[r][i])>Math.abs(M[p][i]))p=r;[M[i],M[p]]=[M[p],M[i]];
    for(let r=0;r<n;r++)if(r!==i){const f=M[r][i]/M[i][i];for(let c=i;c<M[0].length;c++)M[r][c]-=f*M[i][c]}}
  return M.map((r,i)=>r.slice(n).map(x=>x/r[i]))};

// d: [{f, c, w, upm, estrato}], con f de 0 a R-1 y c de 0 a C-1
export function raoScott(d,R,C){
  const K=R*C,N=d.length,W=d.reduce((s,x)=>s+x.w,0),p=Array(K).fill(0);
  for(const x of d)p[x.f*C+x.c]+=x.w/W;
  const pf=[...Array(R)].map((_,i)=>p.slice(i*C,i*C+C).reduce((a,b)=>a+b,0));
  const pc=[...Array(C)].map((_,j)=>p.reduce((s,v,k)=>k%C===j?s+v:s,0));
  let X2=0;p.forEach((v,k)=>{const e=pf[k/C|0]*pc[k%C];X2+=N*(v-e)**2/e});
  // aporte de cada conglomerado a cada celda
  const U=new Map();
  for(const x of d){const id=x.estrato+'|'+x.upm;if(!U.has(id))U.set(id,{h:x.estrato,z:Array(K).fill(0)});
    const z=U.get(id).z;for(let k=0;k<K;k++)z[k]+=x.w*((k===x.f*C+x.c)-p[k])/W}
  const H={};for(const u of U.values())(H[u.h]??=[]).push(u.z);
  // varianza entre conglomerados, dentro de cada estrato
  const V=[...Array(K)].map(()=>Array(K).fill(0));
  for(const h in H){const g=H[h],a=g.length,m=g[0].map((_,k)=>g.reduce((s,z)=>s+z[k],0)/a);
    for(const z of g)for(let i=0;i<K;i++)for(let j=0;j<K;j++)V[i][j]+=a/(a-1)*(z[i]-m[i])*(z[j]-m[j])}
  // comparaciones que miden asociación
  const Q=[...Array(K)].map((_,k)=>{const f=k/C|0,c=k%C,o=[];
    for(let i=1;i<R;i++)for(let j=1;j<C;j++)o.push(((f===i)-(f===0))*((c===j)-(c===0)));return o});
  const iD=p.map((v,i)=>p.map((_,j)=>i===j?1/v:0)),QtD=mul(tr(Q),iD);
  const den=mul(QtD,Q).map(r=>r.map(x=>x/N)),num=mul(mul(QtD,V),mul(iD,Q)),D=resuelve(den,num);
  const t=D.reduce((s,r,i)=>s+r[i],0),D2=mul(D,D),t2=D2.reduce((s,r,i)=>s+r[i],0);
  const nu=U.size-Object.keys(H).length,gl=t*t/t2;
  return{X2,divisor:t/((R-1)*(C-1)),F:X2/t,gl1:gl,gl2:gl*nu}}
```

Falta agregar el valor p (la distribución F) y avisos para celdas vacías o estratos con un solo conglomerado: ahí la función no da un número válido.

### 3.5 Semillas de otras fichas, con números comprobados

**Un alumno en varias aulas** (cap. 16, completa). Mil alumnos: 600 llevan seis cursos y 400 llevan tres. Están satisfechos 70 % de los primeros y 40 % de los segundos: el valor real es 58 %. Si sorteas aulas y no preguntas nada más, tiendes a 62.5 %, porque los de seis cursos aparecen el doble. Con peso dividido entre el número de cursos en que pudo salir, vuelve a 58 %. **Consecuencia práctica:** preguntar «¿cuántos cursos llevas este ciclo?» o traerlo del registro. Se supone que todas las secciones tienen el mismo tamaño.

**Falta de respuesta** (cap. 16, completa). 60 % de la población contesta el 80 % de las veces y dice «sí» en 50 %. El otro 40 % contesta el 40 % y dice «sí» en 30 %. Real: 42 %. Entre quienes contestan: 45 %. Ajustar el peso por grupo lo corrige, si dentro de cada grupo contestar no depende de lo que se pregunta. Ese supuesto no se puede comprobar con la propia encuesta.

**Raking, paso a paso** (cap. 16, completa). Cien casos: mujeres 40 en sede A y 20 en B; varones 30 y 10. En la población de 1000 hay 500 y 500 por sexo, y 600 y 400 por sede. Figura: una tabla de cuatro bloques; primero calzan las filas, eso descuadra las columnas, y se repite.

| Paso | Mujeres A | Mujeres B | Varones A | Varones B |
|---|---|---|---|---|
| Peso inicial | 400 | 200 | 300 | 100 |
| Filas, 1.ª vez | 333.3 | 166.7 | 375.0 | 125.0 |
| Columnas, 1.ª vez | 282.4 | 228.6 | 317.6 | 171.4 |
| Final | 275.8 | 224.2 | 324.2 | 175.8 |

A la tercera vuelta ya no se mueve en un decimal. Coincide con `rake()`. Precio: los pesos quedan desiguales y los cien casos valen como unos 91.

**Linealización y jackknife** (cap. 13). Cuatro aulas de 20, 30, 20 y 30 alumnos con 14, 15, 8 y 23 «sí»: 60 %. Cada aula se aparta de lo esperado en 2, −3, −4 y 5. Linealizado: √(4/3 × 54) / 100 = 0.085. Jackknife: quitando un aula cada vez salen 0.575, 0.643, 0.650 y 0.529, y el error da 0.087. Como alumnos sueltos habría dado 0.049. Figura: diez pestañas que apagan un aula a la vez y mueven el promedio.

**Encuesta abierta en internet** (cap. 16, completa). 10 000 respuestas en una población de 25 millones. Si contestar y opinar tienen una correlación de apenas 0.005, esa encuesta vale lo que 16 casos al azar y yerra en unos 12 puntos. Con 0.001, vale 400. Dos mandos: cuánta gente contestó y qué tan ligado está contestar con la respuesta. Mover el primero casi no ayuda.

**Referidos** (breve). Cinco personas con 2, 5, 10, 20 y 3 contactos; dicen «sí» la primera, la segunda y la quinta. Crudo: 60 %. Ponderado por el inverso de los contactos: 87 %. Los muy conectados aparecen de más.

**Áreas pequeñas** (breve). El modelo predice 38 % para dos distritos y se equivoca en unos 4 puntos. Distrito 1: directo 30 % con error de 3 puntos; combinado 32.9 %. Distrito 2: directo 50 % con error de 8; combinado 40.4 %. Quien tiene poca muestra se acerca más al modelo.

**Panel** (breve). Mil casos por año y 30 % de «sí». El error del cambio es 2.05 puntos con muestras distintas y 1.45 si son las mismas personas, con correlación de 0.5 entre años. Con un tercio de panel, 1.88. El panel sirve para medir cambio; para el nivel de un año, poco.

### 3.6 Entradas nuevas para el índice

- **Conglomerado último** (*ultimate cluster*), 13. Calcular el error mirando solo cuánto varían entre sí los grupos que se sortearon primero.
- **Réplicas** (*replicate weights*), 13. Repetir el cálculo con partes de la muestra y ver cuánto cambia.
- **Probabilidad proporcional al tamaño** (*PPS*), 2. Sortear grupos dando más opciones a los más grandes.
- **Muestra autoponderada** (*self-weighting*), 2. Diseño en que todos terminan con la misma probabilidad y el mismo peso.
- **Muestreo equilibrado** (*balanced sampling*), 2. Sorteo que respeta casi exactamente totales ya conocidos; el método del cubo es una forma de hacerlo.
- **Raking**, 16. Ajustar los pesos por turnos, una variable a la vez, hasta que todas calcen.
- **Subgrupo** (*domain*), 13. Parte de la muestra que analizas aparte, sin borrar el resto del diseño.
- **Área pequeña** (*small area*), 16. Lugar con tan poca muestra que hace falta apoyarse en un modelo.
- **Multiplicidad** (*multiplicity*), 16. Cuántos caminos llevan a una misma persona dentro del sorteo.
- **Muestreo por referidos** (*respondent-driven sampling*), 16. Cada entrevistado invita a otros con cupones contados.
- **Correlación de defecto** (*data defect correlation*), 16. Cuánto se relaciona contestar la encuesta con lo que se responde.

### 3.7 Prueba de entrada del capítulo 13

1. Encuestaste 20 aulas completas de 25. ¿Qué define mejor tu precisión? **Las 20 aulas** / los 500 alumnos / el porcentaje de respuesta.
2. Comparas mañana y noche con la chi cuadrado de siempre. ¿Qué riesgo corres? **Ver diferencias que no existen** / no ver las que existen / ninguno, si la muestra es grande.
3. Sorteaste colegios y después aulas. ¿Qué declaras como conglomerado? **El colegio** / el aula / los dos por separado, en dos análisis.
4. Quieres analizar solo a mujeres. ¿Qué haces? **Declaras el diseño con todos y luego tomas el subgrupo** / borras a los varones y declaras el diseño / da igual.
5. Una tabla publica un «efecto de diseño» de 2 y aclara que es cociente de errores estándar. ¿Cuántas veces crece la varianza? **4** / 2 / 1.4.

En la app las opciones deben salir en otro orden, como ya hace la maqueta.

---

## 4. Lo que conviene descartar

- **Fórmulas completas de varianza en dos etapas.** Las dos partes de la varianza se explican con una figura. Con pocas unidades sorteadas de muchas, el conglomerado último basta.
- **R dentro del navegador para estas fichas.** El cálculo cabe en unas 40 líneas y ya coincide con R.
- **Réplicas balanceadas (BRR) como ficha propia.** Una línea dentro de réplicas, con ERCE de ejemplo. Lo importante es saber usar los pesos que ya vienen en la base.
- **Teoría de áreas pequeñas.** Ficha breve. Hacerla bien pide modelos multinivel y es tema de maestría.
- **Un solo «efecto de diseño de 2» como regla.** Los casos reales van de 1.1 a más de 8 según la pregunta.
- **Enseñar el margen de error de una muestra simple en encuestas de cuotas o en línea.** Va en la ficha de muestras no probabilísticas, como ejemplo de lo que no se puede afirmar.
- **Copiar tablas o textos de los documentos de CEPAL.** El que revisé con aviso legal pide autorización para reproducir. Se cita y se enlaza.

---

## 5. Lo que no pude leer o comprobar, y lo que decide Gonzalo

**Sin leer**
- Los artículos originales de Rao y Scott (1981, 1984 y 1987): el sitio de la revista no abrió y el primero es de pago. La teoría viene de la documentación de SAS y del autor de `survey`, de dos trabajos en los que Rao es coautor (Kim y Rao, 2016, y el de arXiv) y de los cálculos de aquí.
- Lohr por dentro. Solo leí la lista de capítulos; las secciones exactas hay que ponerlas con el libro a la mano.
- El manual de CEPAL *Diseño y análisis estadístico de las encuestas de hogares de América Latina* (2023), que parece la mejor referencia en español: [su página](https://www.cepal.org/es/publicaciones/68737-diseno-analisis-estadistico-encuestas-hogares-america-latina) abre, el archivo no.
- Los reportes técnicos de la evaluación de aprendizajes del Minedu (ENLA). El de 2024 [tiene un capítulo de diseño muestral](https://repositorio.minedu.gob.pe/handle/20.500.12799/11465), y sería el mejor ejemplo peruano de aulas. Tampoco abrió la tesis de La Molina sobre el diseño bietápico de la ENEDU 2021.
- El informe técnico peruano del Barómetro de las Américas.
- Cité varios documentos largos por las partes que alcancé a leer, no completos. Son PMC4567525, Meng, AAPOR, DEVIDA, Molina, ERCE y los dos de CEPAL.

**Sin comprobar**
- El comportamiento de las figuras: son especificaciones, no están construidas.
- `nonprobsvy` y `survey` corriendo en el navegador.
- En el ejemplo de tres aulas, `samplecube` con `method = 2` no conservó la probabilidad de un medio en la versión 2.10 (el aula de 30 salió cerca de 63 %). Con `method = 1`, que es el valor por defecto, sí. No sé si es un error del paquete o un límite de un caso tan chico; conviene no usar `method = 2` sin probarlo.
- El parecido dentro de las aulas (0.08) es un supuesto. Con cualquiera de sus bases de aulas se puede calcular el real, y sería mejor número para la app.

**Decisiones de Gonzalo**
1. ¿Adelantar el capítulo 13 justo después del 2? Es lo que recomiendo.
2. ¿Abrir el capítulo 16, o dejar esos temas como fichas breves del 13? Recomiendo abrirlo, empezando por falta de respuesta y calibración.
3. ¿Usar datos propios de aulas, sin nombres ni institución, para reemplazar el parecido supuesto? Depende de los permisos de cada estudio.
