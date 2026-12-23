# 12. Libros y cursos que respaldan cada capítulo

Revisión del 22 de diciembre de 2026. Las secciones y licencias salen de la página de cada obra, salvo donde dice «inferido». Los videos los ve el informe 14 y los datos el 13.

## En breve

El plan se apoya en buenas obras y casi todas sus referencias están bien. Tiene cuatro huecos que importan:

- **Rao-Scott quedó fuera del mapa de Lohr.** Está en el capítulo 10, que el plan marca como «sin capítulo por ahora».
- **Falta literatura de muestreo en español.** Hay dos libros de la CEPAL en línea y uno de la propia PUCP.
- **El capítulo 15 cita una clase que no trae lo que promete.** La clase 10 del MIT 18.05 enseña máxima verosimilitud, no la cota de Cramér-Rao.
- **«Mastering 'Metrics» existe en español**, y dos libros de causalidad estrenaron segunda edición en 2025 y 2026.

---

## 1. Lo que cambiaría en la propuesta

Van por impacto.

| N.º | Cambio | Dónde | Por qué | Esfuerzo |
|---|---|---|---|---|
| 1 | Agregar el capítulo 10 de Lohr al mapa de entrada por libro y enlazarlo con el capítulo 13 de la app. Citar 10.3.2 en la ficha de Rao-Scott | Tabla «Si estás leyendo en Lohr» del plan; objeto `LO` de la maqueta: `10:[13]` | Gonzalo ya usó Rao-Scott sin conocer la teoría. El índice oficial la ubica en 10.3.2 | Bajo |
| 2 | Poner una lectura puente antes de volver al capítulo 2 de Lohr: su apéndice A, páginas 579 a 591 | Cierre del capítulo 1 y ficha de esperanza | Son unas 12 páginas del mismo libro sobre probabilidad, esperanza, condicional y esperanza condicional. Es lo que le falta y evita abrir otro curso | Bajo |
| 3 | Sumar la capa en español de muestreo: *Diseño y análisis estadístico de las encuestas de hogares* (CEPAL), *Análisis de encuestas con R* y *Notas de Técnicas de Muestreo* (PUCP) | Capítulos 1, 2 y 13, en «Dónde leerlo» | El plan solo ofrece lecturas en inglés para el tema central de la app. Las tres usan vocabulario latinoamericano | Bajo |
| 4 | Cambiar las fuentes del capítulo 15: MIT 18.650 para información de Fisher y normalidad asintótica; Casella y Berger 5.5, 7.3.2 y 10.1 para límite central, Cramér-Rao y eficiencia | Índice del plan, fila 15 | La clase 10 de 18.05 cubre introducción a la estadística y máxima verosimilitud, nada más | Bajo |
| 5 | Dar a cada capítulo tres lecturas con papel fijo: una para entender, una para profundizar y una para consultar | Bloque «Dónde leerlo» de cada ficha | Hoy hay listas sin jerarquía. Con tres papeles se sabe cuál abrir según el momento | Medio |
| 6 | Mostrar el título de la sesión y no solo «Strang 1.3» | Fichas de matrices en la maqueta | La página del MIT no muestra esos números: solo están en el nombre de los archivos. Con «1.3» no se encuentra nada | Bajo |
| 7 | Guardar las obras en un archivo único, con licencia, uso permitido y fecha de revisión | Datos de la app (sección 3.1) | Una edición nueva se corrige una vez y no en cada ficha. También permite que la app avise si un texto no se puede adaptar | Medio |
| 8 | Reemplazar el inglés por *Dominar la econometría* donde el plan dice «Metrics» | Capítulos 4, 8, 9 y 10 | Es la traducción editada por Antoni Bosch en 2016, con los mismos seis capítulos | Bajo |
| 9 | Añadir *Understanding Linear Algebra* de Austin como base adaptable de los capítulos 5, 6 y 14 | Tabla de recursos del plan | Tiene CC BY 4.0, la licencia más cómoda de toda la lista. Llega hasta varianza, componentes principales y mínimos cuadrados | Medio |
| 10 | Agregar una ficha breve de muestras no probabilísticas, apoyada en Lohr 15 | Capítulo 13 o el que decida el informe 01 | El plan deja ese capítulo fuera. Trata cuotas, conveniencia y cómo reducir su sesgo, que aparecen en encuestas reales | Medio |

### Correcciones puntuales al plan

| Dice hoy | Debería decir | Estado |
|---|---|---|
| Lohr 10 «sin capítulo por ahora» | Lohr 10, capítulo 13 de la app | Mal |
| Capítulo 15: MIT 18.05, clase 10 | Clase 10b solo para máxima verosimilitud; 18.650 y Casella-Berger para el resto | Insuficiente |
| Capítulo 6: Strang 1.2 a 1.9 | Strang 1.2 a 1.10. La 1.10, *The Four Fundamental Subspaces*, es la que sostiene el teorema del rango | Incompleto |
| Capítulo 5: Strang 1.1, 1.3, 2.5 y 3.6 | Agregar 2.7, *Cramer's Rule, Inverse Matrix and Volume*. La maqueta explica el determinante como área y volumen | Incompleto |
| Capítulo 11: 18.01SC, unidades 3 a 5 | Unidad 3 y parte A de la 5 (integrales impropias). La unidad 4 son técnicas largas, que el mismo plan dice que pueden esperar | Sobra |
| Capítulo 12: 18.02SC, unidad 2 | Agregar 18.01SC, unidad 5, parte B, *Taylor Series* | Incompleto |
| Capítulo 13: Lohr 4, 8, 9 y 11.6 | Lohr 4.4, 8.5, 8.6, 9.1 a 9.3, 10.3 y 11.6 | Se puede afinar |
| Capítulo 2: Lohr 3, 5, 6 y 7 | Lohr 3.2 a 3.5, 5.2 a 5.4, 6.4, 7.2 y 7.4. El bietápico está en 5.3 y el efecto de diseño en 7.4 | Se puede afinar |
| *Exploring Complex Survey Data*: «su licencia no permite adaptarlo» | No permite **compartir** adaptaciones. Su texto sí deja hacerlas sin fines comerciales y sin difundirlas | Matiz |

---

## 2. Hallazgos con su evidencia

### 2.1 Biblioteca corta por capítulo

Entre corchetes va el idioma. «Libre» significa que se lee gratis y legalmente, no que se pueda copiar.

| Capítulo | Para entender | Para profundizar | Para consultar |
|---|---|---|---|
| 1. La media de la muestra | OpenIntro 3.4 y 5.1 [en, libre] | Lohr: apéndice A.1 a A.4, luego 2.3 a 2.5 y 2.7; 2.9 para la demostración [en, pago] | MIT 18.05, lecturas 4b, 5a y 6a [en, libre] |
| 2. Estratos y conglomerados | Curso de Michigan, módulos 3 y 4 [en] | Lohr 3.2 a 3.5, 5.2 a 5.4, 6.4, 7.2 y 7.4 | CEPAL, capítulos 6 a 8 [es, libre]. Método del cubo: Tillé, capítulo 6 [en, pago] |
| 3. Distribuciones, pruebas y poder | OpenIntro 3.2, 4.1, 4.3 y 7.4 | Blitzstein y Hwang 2, 4, 7 y 10 [en, libre] | MIT 18.05, lecturas 3, 7b y 17 a 19. Poder: EGAP, capítulo 7 [es, libre] |
| 4. Contrafactual y experimentos | Gertler 3, 4 y 15 [es, libre] | *The Mixtape*, 2.ª ed., capítulo 3 [en, libre] | EGAP, capítulos 3 a 7 y 9, con glosario en el 11 [es, libre] |
| 5. Matrices como transformaciones | Austin 2.1, 2.2, 2.5, 2.6 y 3.4 [en, libre] | Strang 1.1, 1.3, 2.5, 2.7 y 3.6 [en, libre] | Boyd y Vandenberghe 6, 7.1, 10.1 y 10.2 [en, libre] |
| 6. Sistemas, inversa y proyección | Austin 1.2, 2.4, 3.1, 6.3 y 6.5 | Strang 1.2 a 1.10 y 2.1 a 2.3 | Boyd y Vandenberghe 5, 11 y 12 |
| 7. Derivadas y optimización | *Active Calculus* 1.1 a 1.5, 2.5, 3.3, 3.5 y 3.6 [en, libre] | MIT 18.01SC, unidades 1 y 2 [en, libre] | OpenStax, *Cálculo volumen 1*, capítulos 3 y 4 [es, libre] |
| 8. Regresión | *Dominar la econometría* 2, con su apéndice [es, pago] | *Regression and Other Stories* 6 a 8, 10 y 19.3 a 19.7 [en, libre] | Lohr 11.2 a 11.4 para encuestas; MIT 18.05, lectura 26 |
| 9. Diferencias en diferencias y panel | Gertler 7 | *The Mixtape*, 2.ª ed., 8 a 10 | *The Effect*, 2.ª ed., 16 a 18 [en, libre] |
| 10. Cuando no hubo sorteo | Gertler 5, 6 y 8 | *Dominar la econometría* 3 y 4 | *The Effect* 14, 19 y 20 |
| 11. Integrales y densidades | *Active Calculus* 4.1 a 4.4, 5.2 y 6.5 | Blitzstein y Hwang 5 | OpenStax, *Cálculo volumen 1*, capítulos 5 y 6 |
| 12. Varias variables y Taylor | *Active Calculus* 8.1 y 8.2; *Multivariable* 10.2 y 10.4 a 10.8 | MIT 18.02SC, unidad 2, y 18.01SC, unidad 5B | OpenStax, *Cálculo volumen 3*, 4.3 y 4.6 a 4.8 [es, libre] |
| 13. Varianza en muestras complejas | CEPAL, capítulos 9 a 13 [es, libre] | Lohr 4.4, 8.5, 8.6, 9.1 a 9.3, 10.3 y 11.6 | *Análisis de encuestas con R* 5.4 y 7.1 [es, libre]; *Exploring Complex Survey Data* 10 y 11; Valliant y otros 13 a 15 [en, pago] |
| 14. Valores propios y SVD | Austin 4.1 a 4.3, 7.1, 7.3 y 7.4 | Strang 2.8, 2.9, 3.1, 3.3 y 3.5 | Axler, *Linear Algebra Done Right*, 4.ª ed. [en, libre] |
| 15. Inferencia formal | MIT 18.05, lectura 10b, y Blitzstein y Hwang 10 | Casella y Berger 5.5, 7.2.2, 7.3.2 y 10.1 [en, pago] | MIT 18.650, máxima verosimilitud [en, libre]; Rincón, *Una introducción a la estadística inferencial* [es, pago] |

**Lo mínimo para empezar.** Para el primer recorrido (capítulos 1, 4 y las primeras fichas del 3) alcanzan Lohr, Gertler, OpenIntro y Blitzstein. Todo lo demás espera a que su capítulo se abra.

**Atención con la numeración del cálculo multivariable.** La tabla usa la [copia de LibreTexts](https://math.libretexts.org/Bookshelves/Calculus/Active_Calculus_(Boelkins_et_al.)/10%3A_Derivatives_of_Multivariable_Functions), donde Lagrange es 10.8. La [segunda edición, de agosto de 2026](https://runestone.academy/ns/books/published/acmulti/frontmatter-7.html), movió ese tema al capítulo 11. Conviene citar por título.

### 2.2 Muestreo

- **Lohr, 3.ª edición.** Es la vigente. La autora la da [impresa en noviembre de 2021](https://www.sharonlohr.com/books) y la editorial pone [2022 y 674 páginas](https://www.routledge.com/Sampling-Design-and-Analysis/Lohr/p/book/9780367279509). No vi anuncio de una cuarta. Todas las secciones citadas salen del [índice oficial de la autora](https://static1.squarespace.com/static/5b7f148eec4eb7ee4ea24591/t/6164b7d6439cb816538210ef/1633990614806/SDA+Table+of+Contents.pdf).
- **Dónde está lo que Gonzalo usó sin ver la teoría.** Bietápico en 5.3, estimador de Horvitz-Thompson para dos etapas en 6.4.3 y Rao-Scott en 10.3.2. El método del cubo no figura en el índice de Lohr. Una [reseña académica](https://libra.unine.ch/bitstreams/7dc38ffc-cba7-483a-9708-9dbd5213f626/download) de Tillé (Wiley, 2020) pone el muestreo balanceado en su capítulo 6 y el cubo local en el 8; que el cubo se explique en el 6 es inferido.
- **CEPAL, *Diseño y análisis estadístico de las encuestas de hogares de América Latina*.** [Publicación oficial de diciembre de 2023](https://repositorio.cepal.org/entities/publication/b27778bf-031e-4537-9e29-c759d84b4651), gratis en PDF y Epub. Hay una [versión en línea de Andrés Gutiérrez](https://psirusteam.github.io/HHS-Handbook/referencias.html) con 20 capítulos: efecto de diseño en el 7, tamaño de muestra en el 8, factores de expansión en el 10 y error de muestreo en el 11. Es el mejor respaldo en español para los capítulos 2 y 13.
- ***Análisis de encuestas con R*.** De Gutiérrez, Guerrero, Téllez y Babativa, [en línea](https://psirusteam.github.io/2021ASDA/referencias.html). Trata prueba de independencia, regresión con pesos e imputación. No confirmé que use la corrección de Rao-Scott por su nombre.
- **PUCP, *Notas de Técnicas de Muestreo*, de Luis Valdivieso (2020).** [Su ficha](https://repositorio.pucp.edu.pe/index/handle/123456789/174383) dice que cubre muestreo simple, estratificado, por conglomerados y complejo, con R (paquetes survey y sampling) y soluciones de los ejercicios pares. El texto completo es solo para la comunidad PUCP, y Gonzalo trabaja ahí. Licencia CC BY-NC-ND 2.5 Perú.
- **Curso de Michigan, *Sampling People, Networks and Records*.** [Seis módulos y unas 24 horas](https://online.umich.edu/courses/sampling-people-networks-and-records). El 3 trata conglomerados, correlación intraclase y dos etapas; el 4, estratos y reparto. Se toma en Coursera. No pude confirmar cuánto se ve sin pagar.
- **Valliant, Dever y Kreuter, 2.ª edición (2018).** [Su índice](https://ebooks.mpdl.mpg.de/ebooks/Record/EB001852898/TOC) dedica los capítulos 13 a 15 a pesos, calibración y varianza. Es el manual de quien diseña muestras; sirve para consultar, no para empezar.

### 2.3 Probabilidad e inferencia

- **Blitzstein y Hwang, 2.ª edición.** [El curso de Harvard](https://stat110.hsites.harvard.edu/) ofrece la versión en línea gratis, además de problemas con solución. Cubre justo lo que falta: condicional en el 2, esperanza en el 4, covarianza en el 7 y esperanza condicional en el 9, según [su índice](https://www.routledge.com/Introduction-to-Probability-Second-Edition/Blitzstein-Hwang/p/book/9781138369917). El 9 explica también por qué se suman las varianzas en un muestreo de dos etapas (ver 3.3). No declara licencia abierta.
- **OpenIntro Statistics.** Sigue en la [cuarta edición](https://openintro.org/book/os/), con [PDF actualizado a diciembre de 2024](https://pages.ischool.utexas.edu/i306StatisticsForInformatics/os.pdf). No tiene versión en español. Licencia [CC BY-SA 3.0](https://openintro.org/license), y no deja usar su nombre en obras derivadas.
- **MIT 18.05, primavera de 2022.** La [lista de lecturas](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials) confirma las clases 2 a 7, 17 a 19 y 26 del plan. Agrega intervalos en la 22 y 23, y bootstrap en la 24, que el plan no cita y convienen al capítulo 1.
- **ModernDive, 2.ª edición.** [CC BY-NC-SA 4.0](https://www.moderndive.com/v2). Sus capítulos 7 a 9 van de muestreo a bootstrap y pruebas, en R. Es la alternativa si OpenIntro resulta seco.
- **MIT 18.650, otoño de 2016.** Sus [diapositivas de máxima verosimilitud](https://live.ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/36624c2682b346b07cab3da416b752a7_MIT18_650F16_Maximum_LE.pdf) definen la información de Fisher (22) y enuncian consistencia y normalidad asintótica (23). Tampoco traen Cramér-Rao. [Pide](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/pages/syllabus) probabilidad y álgebra lineal previas.
- **Casella y Berger, 2.ª edición.** La editorial CRC la [reimprimió en mayo de 2024](https://www.routledge.com/Statistical-Inference/Berger-Casella/p/book/9781032593036). En el [índice](https://sisis.rz.htw-berlin.de/inh2019/12539900.pdf), el método delta es 5.5.4 y los mejores estimadores insesgados, 7.3.2. Que Cramér-Rao esté en 7.3.2 lo sé por el libro, no por el índice: inferido.
- **En español.** Los libros de Luis Rincón (UNAM) se venden en digital en la [tienda de la Facultad de Ciencias](https://tienda.fciencias.unam.mx/es/131-estadistica). El de inferencia figuraba a 70 en octubre, supongo que pesos mexicanos. Circulan copias en otros sitios; no las recomiendo como acceso legal porque no llevan licencia.

### 2.4 Evaluación de impacto y regresión

- **Gertler y otros, 2.ª edición en español.** [El PDF del BID](https://publications.iadb.org/publications/spanish/document/La-evaluaci%C3%B3n-de-impacto-en-la-pr%C3%A1ctica-Segunda-edici%C3%B3n.pdf) confirma todos los capítulos que cita el plan. Licencia CC BY 3.0 IGO: adaptar exige decir que es una adaptación y que las opiniones no son del Banco Mundial.
- ***Dominar la econometría*.** [Antoni Bosch, 2016, 317 páginas](https://www.marcialpons.es/libros/dominar-la-econometria/9788494159503/); 26.90 euros en Marcial Pons al consultarla. No busqué precio en Lima.
- ***Causal Inference: The Mixtape*, 2.ª edición.** Salió impresa el [4 de agosto de 2026, con 784 páginas](https://blackwells.co.uk/bookshop/product/Causal-Inference-by-Scott-Cunningham/9780300272444). La [versión en línea](https://mixtape.scunning.com/) ya sigue la segunda edición y se presenta como trabajo en curso. Tiene un capítulo aparte para diferencias en diferencias complejas, que *'Metrics* no anuncia en su índice.
- ***The Effect*, 2.ª edición.** [Publicada en julio de 2025](https://www.routledge.com/The-Effect-An-Introduction-to-Research-Design-and-Causality/Huntington-Klein/p/book/9781003448969). [En línea](https://theeffectbook.net/) sigue gratis, sin licencia declarada.
- **EGAP, *La teoría y la práctica de los experimentos de campo*.** [En español](https://egap.github.io/theory_and_practice_of_field_experiments_spanish/), de politólogos y para investigadores. Licencia CC BY-SA 4.0. Sus [diapositivas de poder](https://egap.github.io/learningdays-resources/Slides_esp/power-slides.pdf) incluyen simulación y sorteo por conglomerados, con DeclareDesign. Es lo más cercano al laboratorio de la app en español.
- ***Regression and Other Stories*.** [PDF gratis para uso personal](https://avehtari.github.io/ROS-Examples). Su [índice](https://assets.cambridge.org/97811070/23987/frontmatter/9781107023987_frontmatter.pdf) trae «no ajustar por variables posteriores al tratamiento» en 19.6, la ficha «cuándo no controlar» del capítulo 8, y poder en el 16.
- ***Active Statistics* y DeclareDesign.** El primero es el cuaderno de actividades de ese libro y [prohíbe obras derivadas](https://users.aalto.fi/%7Eave/ActiveStatistics.pdf). El segundo tiene su [libro en línea](https://book.declaredesign.org), sin licencia a la vista.
- **Curso de J-PAL en español.** La [lista de cursos](https://www.povertyactionlab.org/page/online-courses?lang=en) da la última edición del 8 de septiembre al 20 de octubre de 2026, gratis sin certificado. La [página del curso](https://learn.mit.edu/courses/course-v1:MITxT+JPAL101SPAx) lo mostraba archivado en noviembre, sin tareas calificadas.

### 2.5 Matemática

- **Austin, *Understanding Linear Algebra*.** [CC BY 4.0](https://understandinglinearalgebra.org/home.html). El [índice](https://runestone.academy/ns/books/published/ula/sec-svd-uses.html) une matrices simétricas con varianza (7.1), proyecciones (6.3) y mínimos cuadrados (6.5). Usa Sage, así que el código se reescribiría en R.
- **Strang, 18.06SC.** El [índice de recursos](https://www.ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/resource-index) lista las sesiones sin número visible. En los nombres de archivo, la 1.3 es *Multiplication and Inverse Matrices*, la 1.9 *Independence, Basis and Dimension* y la 1.10 *The Four Fundamental Subspaces*. La numeración del plan sigue esos códigos.
- **Boyd y Vandenberghe.** [PDF gratis con permiso de Cambridge](https://web.stanford.edu/~boyd/vmls), que conserva los derechos. Va directo a mínimos cuadrados y no pide estadística previa.
- ***Active Calculus*, 2.ª edición.** [CC BY-SA 4.0](https://runestone.academy/ns/books/published/ac-single/frontmatter-3.html), basado en actividades. Es la mejor alternativa adaptable a OpenStax.
- **Axler, 4.ª edición (2024).** [Acceso abierto](https://library.oapen.org/handle/20.500.12657/85067) con licencia [Atribución-NoComercial](https://open.umn.edu/opentextbooks/textbooks/linear-algebra-done-right.json). Es para quien quiera demostraciones.

### 2.6 Qué se puede hacer con cada texto

| Uso en la app | Obras | Condición |
|---|---|---|
| **Adaptar** texto, figuras o ejercicios | Austin (CC BY 4.0); Gertler (CC BY 3.0 IGO); OpenIntro (CC BY-SA 3.0); EGAP y *Active Calculus* (CC BY-SA 4.0); cursos del MIT, ModernDive y Axler (no comercial) | Crédito y aviso de cambios en la ficha. Las que llevan «SA» piden la misma licencia si se publica |
| **Citar y enlazar** | CEPAL, *Análisis de encuestas con R*, Blitzstein, *The Mixtape*, *The Effect*, Boyd, *Regression and Other Stories*, *Active Statistics*, DeclareDesign, OpenStax, *Exploring Complex Survey Data*, AnalizaR Datos Políticos, Valdivieso | Gratis de leer, pero sin permiso claro para copiar |
| **Solo la referencia** | Lohr, Casella y Berger, *Dominar la econometría*, Tillé, Valliant, Rincón | De pago: título, capítulo y sección |

Tres precisiones:

- **OpenStax e inteligencia artificial.** Su [prefacio](https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/prefacio) prohíbe incorporar el libro a ofertas de IA generativa sin permiso escrito. Como Claude redactará fichas, no hay que pegarle texto de OpenStax. Enlazarlo no tiene problema.
- **MIT e inteligencia artificial.** Sus [términos](https://www.ocw.mit.edu/pages/privacy-and-terms-of-use/) sí lo permiten sin fines comerciales, con crédito y la misma licencia. Calza con una app privada.
- **CEPAL.** Sus [condiciones](https://www.cepal.org/es/c-cepal-naciones-unidas) reservan derechos y piden autorización para reproducir. Que la versión de Gutiérrez esté abierta en internet no cambia eso: no vi licencia en ella.

La regla práctica del plan sigue siendo buena: escribir cada ficha de cero, con figura propia. Las ideas y los teoremas son libres. Adaptar solo conviene cuando un ejercicio ya está muy bien hecho.

---

## 3. Ejemplos listos para usar

### 3.1 Archivo único de obras y lecturas

La ficha guarda solo el identificador; la app arma el texto. `uso` admite `adaptar`, `enlace` o `referencia`. El JSON se leyó sin errores y cada lectura apunta a una obra existente.

```json
{
  "obras": {
    "lohr3": {"titulo": "Sampling: Design and Analysis", "autor": "Sharon Lohr", "edicion": "3.ª", "anio": 2022, "idioma": "en", "acceso": "pago", "uso": "referencia", "licencia": "todos los derechos reservados", "url": "https://www.routledge.com/Sampling-Design-and-Analysis/Lohr/p/book/9780367279509", "revisado": "2026-12-22"},
    "cepal-diseno": {"titulo": "Diseño y análisis estadístico de las encuestas de hogares de América Latina", "autor": "CEPAL (A. Gutiérrez)", "edicion": "1.ª", "anio": 2023, "idioma": "es", "acceso": "libre", "uso": "enlace", "licencia": "derechos reservados; reproducir pide permiso", "url": "https://hdl.handle.net/11362/68737", "revisado": "2026-12-22"},
    "austin": {"titulo": "Understanding Linear Algebra", "autor": "David Austin", "edicion": "en línea", "anio": 2025, "idioma": "en", "acceso": "libre", "uso": "adaptar", "licencia": "CC BY 4.0", "url": "https://understandinglinearalgebra.org/home.html", "revisado": "2026-12-22"},
    "gertler2": {"titulo": "La evaluación de impacto en la práctica", "autor": "Gertler y otros", "edicion": "2.ª", "anio": 2017, "idioma": "es", "acceso": "libre", "uso": "adaptar", "licencia": "CC BY 3.0 IGO", "url": "https://publications.iadb.org/es/la-evaluacion-de-impacto-en-la-practica-segunda-edicion", "revisado": "2026-12-22"}
  },
  "lecturas": [
    {"capitulo": 1, "ficha": "esperanza", "obra": "lohr3", "papel": "entender", "donde": "Apéndice A.1 y A.2", "titulo_seccion": "Probability; Random Variables and Expected Value", "paginas": "579 a 585"},
    {"capitulo": 2, "ficha": "efecto-de-diseno", "obra": "cepal-diseno", "papel": "consultar", "donde": "Capítulo 7", "titulo_seccion": "El efecto de diseño"},
    {"capitulo": 6, "ficha": "proyeccion", "obra": "austin", "papel": "entender", "donde": "6.3 y 6.5", "titulo_seccion": "Orthogonal bases and projections; Orthogonal least squares"},
    {"capitulo": 9, "ficha": "tendencias-paralelas", "obra": "gertler2", "papel": "entender", "donde": "Capítulo 7", "titulo_seccion": "Diferencias en diferencias"}
  ]
}
```

Reglas que la app puede comprobar sola:

1. Si `uso` no es `adaptar`, la ficha no puede llevar texto marcado como adaptado de esa obra.
2. Toda lectura lleva `titulo_seccion`, para que sobreviva a un cambio de numeración.
3. Si `revisado` tiene más de un año, la obra aparece en una lista interna de pendientes. No se le muestra nada a Gonzalo mientras estudia.

### 3.2 Bloque «Dónde leerlo» para la ficha de error estándar

> **Para entender.** OpenIntro Statistics, 5.1, «Point estimates and sampling variability». Inglés, gratis.
>
> **Para profundizar.** Lohr, *Sampling*, 2.3 a 2.5. Si te frenas, lee antes las páginas 579 a 585 del apéndice: ahí están la probabilidad y la esperanza que el capítulo da por sabidas.
>
> **Para consultar.** MIT 18.05, lectura 5a, varianza de variables discretas. Inglés, gratis.

Y para la ficha de efecto de diseño:

> **Para entender.** CEPAL, *Diseño y análisis estadístico de las encuestas de hogares*, capítulo 7. Español, gratis.
>
> **Para profundizar.** Lohr, 7.4, «Design Effects», después de 5.2.
>
> **Para consultar.** Notas de Técnicas de Muestreo, de Luis Valdivieso. Español, con tu acceso PUCP.

### 3.3 Una ficha puente que une dos libros

Sirve para el paso de la condicional al muestreo en dos etapas. Se apoya en Blitzstein 9 y Lohr A.4.

**Pregunta.** Cuatro casas gastan 2, 4, 6 y 8. Las dos primeras están en una manzana y las otras dos en la siguiente. Eliges una manzana al azar y dentro de ella una casa. ¿Cuánto varía el gasto que te toca?

**Respuesta en dos partes.**

- **Entre manzanas:** sus promedios son 3 y 7. Su varianza es 4.
- **Dentro de cada manzana:** las casas se alejan 1 de su promedio. La varianza es 1.
- **Total:** 4 + 1 = 5, igual a la varianza de las cuatro casas dividiendo entre N.

**La idea.** La varianza total es lo que cambia entre grupos más lo que cambia dentro de ellos.

**Remate.** Entrevistar una manzana completa (dos casas) da un promedio con varianza 4. Dos casas al azar dan 1.67. Son las mismas dos encuestas y la varianza es 2.4 veces mayor: ese es el efecto de diseño. Calculado con código; el 1.67 coincide con el ejercicio del plan.

### 3.4 Lectura de regreso a Lohr

Para cerrar el capítulo 1, en este orden:

1. Apéndice A.1 y A.2, páginas 579 a 585.
2. Secciones 2.3 a 2.5, desde la página 39.
3. Sección 2.7, tamaño de muestra, desde la página 50.
4. Tres ejercicios de 2.13.
5. Opcional: 2.9, la demostración por aleatorización. Está marcada con asterisco.

---

## 4. Lo que conviene descartar

- **Las traducciones de LibreTexts como texto base.** El *Active Calculus* en español titula un capítulo [«Derivados de computación»](https://espanol.libretexts.org/Bookshelves/Matematicas/Libro%3A_Calculo_activo_(Boelkins_et_al.)/02%3A_Derivados_de_computaci%C3%B3n). El Austin en español está [algo mejor](https://espanol.libretexts.org/Bookshelves/Matematicas/Algebra_lineal/Comprensi%C3%B3n_del_%C3%A1lgebra_lineal_(Austin)/06%3A_Ortogonalidad_y_m%C3%ADnimos_cuadrados), con erratas. Es preferible adaptar desde el original.
- **OpenStax como fuente para que Claude redacte.** Queda como consulta en español.
- **Mezclar OpenIntro con material del MIT en una misma ficha.** Sus licencias piden condiciones distintas si algún día se publica. El plan ya lo dice y es correcto.
- **Agregar *Causal Inference: What If*.** Es [gratis y de versión 2026](https://miguelhernan.org/whatifbook), pero viene de la epidemiología y repite lo que ya cubren tres libros más cercanos.
- **Agregar *All of Statistics* o el Hansen de probabilidad.** El primero duplica a Casella; el segundo [ya no ofrece PDF gratis](https://users.ssc.wisc.edu/~bhansen/probability) y es de nivel doctoral.
- **AnalizaR Datos Políticos como lectura de base.** Es [de 2021](https://andrescruz.org/libroadp/), no permite compartir adaptaciones, y el libro de Gonzalo ya cubre ese terreno.
- **Comprar varios libros a la vez.** Casi todo lo que piden los capítulos 1 a 7 es gratis, salvo Lohr.

---

## 5. Qué no se pudo comprobar y qué decide Gonzalo

**No comprobado**

- No leí por dentro ningún libro de pago. Sus secciones vienen de índices oficiales o de catálogos.
- El texto de Valdivieso no se abrió: la descarga rechazó el acceso automático. No tengo su índice.
- No confirmé si la biblioteca PUCP da acceso digital a Lohr, Casella o Tillé. Su [página de libros de Wiley](https://biblioteca.pucp.edu.pe/e-books/wiley-ebooks) lista 25 títulos y Tillé no está.
- No vi licencia en los dos libros en línea de Gutiérrez, en *The Mixtape*, en *The Effect*, en la web de DeclareDesign ni en la versión en línea de Blitzstein. Los traté como «solo enlazar».
- No verifiqué precios en el Perú.
- Que las lecturas de *Dominar la econometría* 2 cubran la fórmula de variable omitida es inferido por el título del apéndice, «Teoría de la regresión».

**Decide Gonzalo**

1. **Qué edición de Lohr tiene.** Todo este mapa es de la tercera. En la segunda la numeración puede cambiar.
2. **Si quiere las lecturas en español primero.** Recomiendo que sí cuando exista una buena, con la inglesa al lado.
3. **Si compra algo ahora.** Sugiero esperar. El primero que haría falta es *Dominar la econometría*, y recién para el capítulo 8.
4. **Si pide a la biblioteca PUCP** acceso a Lohr y Casella. Es la forma legal más barata de tenerlos.
