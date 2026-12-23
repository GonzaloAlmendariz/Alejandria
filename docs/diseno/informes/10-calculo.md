# 10. Cálculo con sentido estadístico (capítulos 7, 11 y 12)

22 de diciembre de 2026. Todos los números de los ejemplos se recalcularon en R; el script es `10-calculo-verificacion.R`, en esta misma carpeta, y termina sin fallas.

**En una frase.** Gonzalo no necesita un curso de cálculo. Necesita cuatro ideas (pendiente, mínimo, área acumulada y aproximar una curva con una recta), y cada una puede entrar por una decisión que ya toma en campo.

---

## 1. Lo que cambiaría en la propuesta

Van ordenadas por impacto. Esfuerzo es lo que costaría construirlo.

### 1. Abrir el capítulo 7 con decisiones de campo, no con límites
**Cambio.** El capítulo 7 pasa a tener diez fichas (lista en la sección 3.1). Su pieza central es «¿Cuántas encuestas por manzana?»: solo usa la derivada de 1/m, y con los números del ejemplo muestra que 450 encuestas bien repartidas informan más que 620 mal repartidas.
**Por qué.** En las recomendaciones que la asociación de matemáticos de Estados Unidos (MAA) recogió de profesores de ciencias sociales, «tasa de cambio» y «pendiente» figuran como habilidades necesarias, mientras que «cálculo» aparece solo en el grupo de lo óptimo. Conviene entrar por ahí y no por la teoría de límites.
**Esfuerzo:** medio.

### 2. Corregir una dependencia: la derivada parcial llega tarde
**Cambio.** Pasar «derivada parcial» y «mínimos cuadrados con dos mandos» del capítulo 12 al final del 7. En la tabla «Qué matemática pide cada capítulo», quitar el 11 como requisito del 12: ni Lagrange ni Taylor ni el método delta usan integrales.
**Por qué.** El plan pone la regresión en el 8 y dice que para deducirla bastan el 6 y el 7. Por el camino del álgebra (proyección) es cierto. Por el camino del cálculo no: minimizar sobre dos coeficientes pide derivadas parciales, que hoy están en el 12.
**Esfuerzo:** bajo.

### 3. Dar a La Ciudad un segundo escenario, porque hoy el reparto óptimo no se nota
**Cambio.** Agregar el escenario «Centro y Periferia»: Centro con 600 hogares, desviación de 4 soles y 10 soles por encuesta; Periferia con 300 hogares, desviación de 16 y 40 soles por encuesta.
**Por qué.** Saqué los 900 hogares de la maqueta y medí cada distrito. Los cuatro tienen el mismo tamaño y casi la misma desviación (5.12, 4.92, 5.16 y 5.35). Con 100 encuestas, Neyman reparte 25, 24, 25 y 26, y el error estándar baja de 0.4846 a 0.4844. Quien juegue con eso concluirá que la afijación óptima no sirve. En el escenario nuevo, con 90 encuestas, baja de 0.98 a 0.78.
**Esfuerzo:** medio. También toca a los temas 04 y 13.

### 4. Una ficha propia para la confusión mejor documentada: «La siguiente entrevista»
**Cambio.** Ficha 7.3. Compara lo que de verdad ahorra una entrevista más, 1/n − 1/(n+1), con lo que dice la derivada, 1/n².
**Por qué.** Es el error típico de estudiantes de economía: tomar la derivada como «lo que cambia con una unidad más», sin saber que es una aproximación. De 821 alumnos, solo 4.4 % conectó bien las dos cosas. Es también la semilla de Taylor y del método delta.
**Esfuerzo:** bajo.

### 5. Prueba de entrada y cinco fichas breves de repaso
**Cambio.** Cinco preguntas al abrir el 7 (sección 3.2). Cada fallo lleva a una ficha breve: pendiente con unidades, raíces como potencias, despejar y sustituir, función dentro de otra, logaritmo y porcentaje. Quien acierta las cinco no ve el repaso.
**Por qué.** No sabemos su nivel. En una universidad canadiense, un examen de álgebra y funciones explicó 34 % de la variación de las notas de cálculo; lo que mejor predecía era despejar, componer funciones y plantear problemas con palabras.
**Esfuerzo:** bajo.

### 6. En cada problema de óptimo, pedir la razón, no solo el número
**Cambio.** Dos pasos obligatorios antes de «Comprobar»: elegir qué se está minimizando y con qué límite, y al final responder «¿por qué ahí no se puede mejorar?». Vale para 7.4, 7.8, 12.2 y los ejercicios.
**Por qué.** En un estudio de Uldarico Malaspina, de la PUCP, 60.5 % de 38 alumnos de ingeniería halló la respuesta de un problema de óptimo, pero solo 7.9 % lo planteó formalmente y justificó que era el óptimo. En otro, con 38 alumnos argentinos, 79 % planteó la función, pero solo 18 % logró dejarla en una variable. Se atascan al plantear, no al derivar.
**Esfuerzo:** bajo.

### 7. La integral como suma de pedacitos, y Gini como ejemplo central
**Cambio.** En el capítulo 11, primero «cortar, multiplicar, sumar»; el área después; la antiderivada al final, como atajo. Agregar la ficha «Lorenz y Gini».
**Por qué.** Los estudiantes explican la integral como área o como antiderivada y rara vez como suma, que es justo lo que piden una esperanza o un Gini. Además conecta con Piketty: la parte del 10 % más rico se lee en la misma curva.
**Esfuerzo:** medio.

### 8. Marcar qué es «para la maestría»
**Cambio.** Una etiqueta en las fichas que solo sirven para eso (Kuhn-Tucker, cambio de variable, densidad conjunta), y una lista de lo que la app no enseña y conviene practicar en el curso del MIT.
**Por qué.** Lo que piden los programas varía mucho (tabla en 2.4). Mezclarlo todo alarga el camino de quien solo quiere entender su muestreo.
**Esfuerzo:** bajo.

### 9. Una sola figura para todo el cálculo: la lupa
**Cambio.** Un componente único: una curva, un punto que se arrastra y una lupa que acerca hasta que la curva parece recta. Se reutiliza en 7.2, 7.3, 12.3 y 12.4. El 3D queda para donde hay una superficie de verdad: 7.9, 7.10, 11.7 y 12.2.
**Por qué.** Feudel y Skill recomiendan justo eso para estudiantes de economía: dejar los infinitesimales y mostrar con un «microscopio» que la curva es casi recta de cerca.
**Esfuerzo:** medio, y ahorra después.

### 10. Sumar Active Calculus como fuente que sí se puede adaptar
**Cambio.** Agregarlo a «Qué puedes reutilizar». LibreTexts lo publica con CC BY-SA 4.0, así que se puede traducir y adaptar dando crédito y con la misma licencia.
**Por qué.** Hoy la única fuente adaptable de cálculo es el MIT, y OpenStax quedó solo para leer. Está organizado en actividades cortas, que calzan con una ficha.
**Esfuerzo:** bajo.

---

## 2. Hallazgos con su evidencia

### 2.1 Qué cálculo pide de verdad la estadística
Esta tabla es análisis mío, a partir del temario y de las deducciones, no de una fuente.

| Dónde aparece | Pieza de cálculo | Cuánto basta |
|---|---|---|
| Por qué el promedio, y por qué n − 1 | Mínimo de una parábola | A mano |
| Encuestas por manzana | Derivada de 1/m | A mano |
| Margen de error con p = 0.5 | Máximo de p(1 − p) | A mano |
| Afijación óptima | Una variable por sustitución; Lagrange para la versión general | A mano con dos estratos |
| Regresión | Derivadas parciales igualadas a cero | Entenderla; R calcula |
| Logística y logaritmos | Derivada de eˣ y log x; regla de la cadena | Leer el resultado |
| Error de una razón o de un logit | Taylor de primer orden | A mano en una variable |
| Densidad, percentil, esperanza | Área acumulada | Entenderla; R calcula |
| Interacción en una regresión | Derivada cruzada | Reconocerla |
| Regresión discontinua (cap. 10) | Límite por la izquierda y por la derecha | La idea. Es el único lugar donde el límite importa por sí mismo |

Lohr lo confirma para el muestreo: su [prefacio](https://static1.squarespace.com/static/5b7f148eec4eb7ee4ea24591/t/616db849e212d90e307ef812/1634580554847/SDA+Preface.pdf) solo nombra la sección 9.1 (linealización) como necesitada de cálculo, y avisa que muchos de sus ejercicios teóricos también lo piden. La afijación óptima es la [sección 3.4.2](https://static1.squarespace.com/static/5b7f148eec4eb7ee4ea24591/t/6164b7d6439cb816538210ef/1633990614806/SDA+Table+of+Contents.pdf).

### 2.2 Cómo se enseña a quien viene de ciencias sociales
- **Lo necesario y lo óptimo.** El [informe de la MAA](https://partnershipfcc.org/wp-content/uploads/2022/06/Partner-Discipline-Recommendations-for-Introductory-College-Mathematics-and-the-Implications-for-College-Algebra.pdf) pone para ciencias sociales «Rate of change», «Slope of Line» y lectura de gráficos entre lo necesario, y «Calculus» entre lo óptimo. Para la carrera de economía sí pide derivadas parciales y optimización con restricciones.
- **El repaso de Harvard para politólogos** sigue el orden funciones, límites, cálculo, optimización, probabilidad y álgebra lineal. [Su capítulo de cálculo](https://iqss.github.io/prefresher/04_calculus.html) abre con el promedio como integral e incluye regla de la cadena, logaritmos, parciales y Taylor de segundo orden, pero en ese capítulo no encontré ejemplos de ciencia política. La lista sirve para comprobar que no falta nada; los ejemplos hay que ponerlos.
- **Mannheim**, en Alemania, junta para sus estudiantes de ciencia política, en [un curso de repaso](https://www.sowi.uni-mannheim.de/media/Fakultaeten/sowi/Dokumente/Studiengangsmanagement/Ersti-Organisation/Politikwissenschaft/Math_Refresher_Syllabus2025.pdf), ecuaciones y derivadas primero, y optimización e integrales después. Es el mismo recorte.
- **Hacer antes que escuchar.** En un [ensayo aleatorizado](https://par.nsf.gov/servlets/purl/10556626) con 811 estudiantes de Cálculo I, trabajar en grupo sobre actividades dio 0.77 desviaciones estándar más que la clase habitual. Ahí había compañeros y asistentes, así que no se traslada tal cual a una app para una persona; sí apoya que la ficha empiece por mover algo.
- **Espaciar también sirve en cálculo.** Repartir tres problemas del mismo tema en tres controles distintos [mejoró la retención al final del semestre](https://par.nsf.gov/biblio/10369433) frente a resolverlos juntos. El detalle es de los temas 16 y 18.

### 2.3 Dificultades documentadas y qué hacer con cada una

| Dificultad | Evidencia | Respuesta en la app |
|---|---|---|
| Tomar la derivada como el cambio exacto de una unidad más | [Feudel y Biehler](https://link.springer.com/10.1007/s13138-020-00174-z): 821 alumnos de economía; 4.4 % mostró la comprensión completa y 20.1 % escribió como igualdad lo que es aproximado. En [entrevistas](https://link.springer.com/10.1007/s40753-021-00144-x), 6 de 8 no hicieron la conexión solos | Ficha 7.3 |
| Confundir altura con pendiente, y punto con intervalo | [Ivanjek y otros](https://doaj.org/article/dc8364c541c44a14bb1d9e04d41ca759): 385 universitarios de primer año, en matemática, física y otros contextos. El área se entiende peor que la pendiente | Ficha 7.1; siempre dos gráficos, uno de altura y otro de pendiente |
| No imaginar cómo cambia el ritmo de cambio | [Carlson y otros](https://scispace.com/pdf/applying-covariational-reasoning-while-modeling-dynamic-4s7xs03905.pdf): 20 alumnos con nota A en el segundo curso; solo 25 % dibujó bien cómo sube el agua en una botella | Pedir el dibujo o la apuesta antes de mostrar la curva |
| Derivar bien y no saber leer el gráfico | [Ariza y Llinares](https://ensciencias.uab.cat/article/download/v27-n1-ariza-llinares/1574/20691): 18 estudiantes; 8 manejaban el álgebra pero no lo gráfico | Fórmula y figura encendidas a la vez |
| No poder plantear el óptimo en una variable | [Baccelli y otros](https://dialnet.unirioja.es/descarga/articulo/8833049.pdf): 38 alumnos; 79 % plantea la función, 18 % la deja en una variable | Paso «qué minimizas y con qué límite» |
| Hallar el óptimo sin justificarlo | [Malaspina](https://scielo.org.mx/pdf/relime/v10n3/v10n3a4.pdf): 60.5 % lo halla, 7.9 % formaliza y justifica | Pregunta final obligatoria |
| Ver la integral como área y no como suma | [MAA, sobre Jones](https://maa.org/?p=1221): de 150 alumnos, 41 % explicó con una suma por qué se integra la presión para hallar una fuerza, y 17 % mencionó un producto. [Jones](https://informahealthcare.com/doi/full/10.1080/0020739X.2014.1001454) encuentra lo mismo en dos universidades | Ficha 11.1 antes que el área |
| Tener separadas la probabilidad y la integral | [Estudio francés](https://arxiv.org/pdf/1808.08115): de 82 alumnos, 78 % calculó bien una integral de rutina y solo 39 % sabía qué es una densidad | Ficha 11.2, sin técnica de integración |
| Usar el multiplicador como receta | [Xhonneux y Henry](https://orbi.uliege.be/bitstream/2268/117482/1/CERME5.pdf): el texto para economistas no aclara que la condición es necesaria, pero no suficiente. [Landgärds-Tarvoll y Göller](https://dbpia.nl.go.kr/teamat/article/43/4/315/7919871): los libros de matemática y de microeconomía lo explican distinto | Ficha 12.2: λ se presenta como un precio |
| Escribir dx sin saber qué es | [Feudel y Skill](https://dbpia.nl.go.kr/teamat/article/43/4/295/7919869): nueve maneras distintas de entenderlo en seis libros | Definir dx como un paso chico, en el que la curva casi es recta |

Varias muestras son pequeñas (8, 18, 20 y 38 personas) y casi todas son de ingeniería, física o economía. Sirven para anticipar tropiezos, no para calcular cuántas personas como Gonzalo los tendrán.

### 2.4 Qué piden las maestrías y sus exámenes

| Programa | Lo que publica | Qué significa para la app |
|---|---|---|
| [Estadística, PUCP](https://posgrado.pucp.edu.pe/wp-content/uploads/2021/10/Temario-M.-Estadistica.pdf) | La prueba vale [40 de 100 puntos](https://posgrado.pucp.edu.pe/maestria/estadistica/admision/). El temario no nombra derivadas ni integrales, pero sí densidades, función acumulada, variable bivariada, exponencial y mínimos cuadrados | El plan dice que lo cubren los capítulos 1, 3, 5, 6 y 8. Yo sumaría 11.2 a 11.4 y 11.7: densidad y variable bivariada no se entienden sin área y volumen. Es inferencia mía |
| [Economía, PUCP](https://posgrado.pucp.edu.pe/maestria/economia/admision/) | Expediente 40, entrevista 20 y prueba general de competencias (ECAP) 40. No publica examen de matemática | El cálculo pesa adentro, no en la entrada |
| [Economía Matemática Intermedia](https://posgrado.pucp.edu.pe/curso/economia-matematica-intermedia/), curso de esa maestría | Taylor, Lagrange, Kuhn-Tucker, ecuaciones diferenciales, control óptimo | La app llega hasta Kuhn-Tucker en versión breve; lo demás queda fuera |
| [Matemática para Economía y Finanzas 1](https://estudios-generales-letras.pucp.edu.pe/cursos/matematica-para-economia-y-finanzas-1/), pregrado PUCP | Límites, derivadas, optimización, integración, integrales impropias | Buen espejo local de los capítulos 7 y 11 |
| [Encuestas, Maryland](https://jpsm.umd.edu/admissions/admissions-masters-program-survey-and-data-science) | Tres cursos de cálculo, uno de álgebra lineal y uno de estadística, solo en la rama estadística. La de ciencias sociales pide dos cursos cuantitativos | Un requisito de cursos no se cumple con una app |
| [Análisis Estadístico y Computación, CIMAT](https://maec.cimat.mx/sites/default/files/maec/TEMAS%20EN%20EL%20EXAMEN%20MAESTRIA%20DE%20ANALISIS%20ESTADISTICO%20Y%20COMPUTACION%20(1).pdf), México | Funciones, series, derivadas, integración y varias variables | Es la referencia de un examen con cálculo explícito |

El curso de verano del BCRP no es para él: pide estar entre el 8.º y el 10.º ciclo de economía o carrera afín, o haber egresado hace tres años como máximo ([bases 2027](https://www.bcrp.gob.pe/cursosbcrp/curso-de-economia-avanzada-2027.html)).

### 2.5 La afijación óptima en la práctica
- La deducción estándar usa [Lagrange](https://archive.nptel.ac.in/content/storage2/courses/111104073/Module4/Lecture10.pdf) y llega a que cada estrato recibe una muestra proporcional a N·S/√c.
- La fórmula da decimales y redondear puede romper el presupuesto. En el [ejemplo de la Oficina del Censo de Estados Unidos](https://www.census.gov/content/dam/Census/library/working-papers/2019/adrm/RRS2019-03.pdf), el redondeo (4, 4, 4) cuesta 56 dólares y hay 55. Probé todos los repartos enteros posibles: el mejor es (4, 3, 4), que cuesta 55. Conviene que la app muestre el reparto entero, no solo el exacto.

---

## 3. Ejemplos listos para usar

### 3.1 Las 22 fichas y su orden

«Completa» lleva figura y ejercicios. «Breve» lleva idea, fórmula, ejemplo y dónde leerlo.

**Capítulo 7. Derivadas y optimización**

| Ficha | Tipo | Ejemplo | Sirve para |
|---|---|---|---|
| 7.1 Altura y pendiente | Completa | Dos alcaldes: uno en 60 % y bajando, otro en 30 % y subiendo | Leer cualquier serie |
| 7.2 La derivada, de cerca | Completa | Margen de error según n, con la lupa | Todo lo demás |
| 7.3 La siguiente entrevista | Completa | Qué ahorra la entrevista n + 1 | Costo marginal, Taylor |
| 7.4 Derivada y mínimo | Completa, escrita abajo | Las cuatro casas del capítulo 1 | n − 1, regresión |
| 7.5 Las reglas que vas a usar | Breve | Potencias, suma, producto, cadena; 1/n, √n, p(1 − p) | Consulta |
| 7.6 Logaritmo y porcentaje | Completa | Coeficiente 0.08 es 8.3 %; 0.40 no es 40 %, es 49.2 % | Regresión con log, logística |
| 7.7 Rendimiento decreciente | Breve | Duplicar la muestra baja el error 29 %, no 50 % | Curvatura, segundo orden |
| 7.8 Cuántas encuestas por manzana | Completa, escrita abajo | 90 soles por manzana, 10 por encuesta | Capítulos 2 y 13 |
| 7.9 Derivada parcial | Completa, 3D | «Manteniendo constante lo demás» | Regresión, interacción |
| 7.10 Mínimos cuadrados con dos mandos | Breve, 3D | Mover intercepto y pendiente; el fondo del valle es la recta | Capítulo 8 |

**Capítulo 11. Integrales y densidades**

| Ficha | Tipo | Ejemplo |
|---|---|---|
| 11.1 Sumar pedacitos | Completa | Gasto total de una ciudad, tramo por tramo |
| 11.2 La altura no es la probabilidad | Completa, escrita abajo | Duración de una entrevista |
| 11.3 Densidad y acumulada | Completa | De la acumulada al percentil: la pendiente de una es la altura de la otra (teorema fundamental) |
| 11.4 Esperanza y varianza continuas | Breve | Con densidad 2x entre 0 y 1: esperanza 2/3, varianza 1/18 |
| 11.5 Lorenz y Gini | Completa | Con L(p) = p², Gini 0.33 y el 10 % más rico tiene 19 %. Con Pareto de α = 1.5, Gini 0.50 y 46 % |
| 11.6 Cambio de variable | Breve, maestría | De la densidad del ingreso a la de su logaritmo |
| 11.7 Dos variables a la vez | Breve, 3D, maestría | Densidad conjunta como cerro; la marginal es su sombra en la pared |

**Capítulo 12. Límites de presupuesto y aproximaciones** (nombre propuesto en vez de «Varias variables y Taylor»)

| Ficha | Tipo | Ejemplo |
|---|---|---|
| 12.1 Gradiente y mapa de curvas | Breve | Como un mapa de cerros |
| 12.2 Dos zonas y un presupuesto | Completa, 3D, escrita abajo | Centro y Periferia |
| 12.3 Taylor: recta y parábola | Completa | 1/√n desde n = 100. En 121 el valor es 0.0909; la recta da 0.0895 y la parábola 0.0912 |
| 12.4 Método delta | Completa, escrita abajo | Logit de una proporción y razón de dos medias |
| 12.5 Cuando hay topes | Breve, maestría | La fórmula pide 133 casos de un estrato que tiene 100: se toman todos y se reparte el resto. Es Kuhn-Tucker en la práctica |

**Orden.** Del 7.1 al 7.8 después de estratos y conglomerados. Luego 7.9 y 7.10, justo antes de regresión. 12.1 y 12.2 en cualquier momento después de 7.9. El 11 completo, 12.3 y 12.4, antes del 13. Si apunta a la maestría en Estadística de la PUCP, adelantar 11.2 a 11.4 y 11.7 junto con el capítulo 3.

**Límites.** Una ficha breve suelta, «Límite por la izquierda y por la derecha», enlazada desde el capítulo 10. No hace falta antes.

### 3.2 Prueba de entrada del capítulo 7

| Pregunta | Respuesta | Si falla |
|---|---|---|
| Con 400 encuestas el margen es 4.9 puntos y con 900 es 3.3. En promedio, ¿cuánto baja por cada 100 encuestas más? | Unos 0.3 puntos | Pendiente con unidades |
| ¿Cómo se escribe 1/√n como potencia de n? | n elevado a −1/2 | Raíces como potencias |
| 10·a + 40·b = 3000. Despeja b | b = 75 − a/4 | Despejar y sustituir |
| Si f(p) = p(1 − p) y g(x) = √x, ¿qué es g(f(0.5))? | 0.5 | Función dentro de otra |
| Un ingreso pasa de 1000 a 1500 y otro de 2000 a 3000. ¿Cuál sube más en logaritmos? | Igual: ambos suben 50 % | Logaritmo y porcentaje |

### 3.3 Colores de las figuras
Siguen la guía de la maqueta. La **curva** va en tinta. La **tangente** y toda aproximación, en azul, el color de lo estimado. El **óptimo** y el valor exacto, en rojo. El amarillo, solo de fondo donde algo se mueve.

---

### 3.4 Ficha 7.4, completa: Derivada y mínimo

**La idea.** En el punto más bajo de una curva suave, la pendiente es cero: a un lado baja, al otro sube.

**Entrada en modo Estudiar.** «Cuatro casas gastan 2, 4, 6 y 8 soles. Tienes que resumirlas con un solo número y pagas el cuadrado de cada error. ¿Qué número eliges?» Botones: 4, 5, 6. Si responde 5: «¿Y si la última casa pasa a gastar 12?». Se responde antes de mover nada.

**Figura.** A la izquierda, las cuatro casas del capítulo 1 y una línea horizontal que se arrastra, a la altura c. De cada techo a la línea sale un cuadrado cuyo lado es el error. A la derecha, la curva de la suma de esos cuadrados, con un punto que avanza al mover la línea y su tangente en azul. Al llegar a 5, la tangente queda horizontal y el punto pasa a rojo.

**Principio.** Si una función tiene un mínimo dentro de su intervalo y ahí es derivable, su derivada en ese punto es cero.

E(c) = Σ(xᵢ − c)²  E′(c) = −2 Σ(xᵢ − c)

- Al tocar **Σ** se encienden los cuatro cuadrados.
- Al tocar **xᵢ − c** se encienden las distancias: hacia arriba, positivas; hacia abajo, negativas.
- Al tocar **−2 Σ(xᵢ − c)** se enciende la tangente.

La derivada vale cero cuando las distancias hacia arriba y hacia abajo se compensan. Eso solo pasa en el promedio.

| c | 3 | 5 | 6 | 8 |
|---|---|---|---|---|
| Suma de cuadrados | 36 | 20 | 24 | 56 |
| Pendiente | −16 | 0 | 8 | 24 |

**Por qué ahí no se puede mejorar.** Para cualquier c, la suma vale 20 + 4(c − 5)². Lo que se agrega nunca es negativo.

**Lo que esto explica del capítulo 1.** El promedio de la muestra es el número que hace mínima esa suma. Por eso las distancias medidas desde él siempre salen cortas frente a las medidas desde el promedio real, y por eso se divide entre n − 1.

**Cuándo no alcanza.**
- *Pendiente cero no asegura mínimo.* También hay pendiente cero en una cima. Aquí es mínimo porque la curva se abre hacia arriba en todas partes.
- *Un mínimo puede estar en una esquina.* Si pagas el error sin elevarlo al cuadrado, la curva tiene picos y un tramo plano entre 4 y 6: cualquier valor de ese tramo sirve, y ahí está la mediana.
- *Puede estar en el borde.* Si solo puedes elegir entre 6 y 10, el mejor es 6 y la pendiente ahí no es cero.

**En tus encuestas.** El margen de error de la ficha técnica se calcula con p = 0.5 porque ahí p(1 − p) es máximo: su derivada, 1 − 2p, es cero. Con 600 casos el margen es 4.0 puntos; si la proporción fuera 30 %, 3.7; si fuera 10 %, 2.4.

**En R.**
```r
x <- c(2, 4, 6, 8)
E <- function(c) sum((x - c)^2)
optimize(E, c(0, 14))$minimum   # 5
mean(x)                         # 5
```

**Ejercicios moviendo la figura**
1. Lleva la línea hasta que la tangente quede horizontal. *5.*
2. Sube la última casa a 12. Antes de mover la línea, di dónde quedará el mínimo. *6, y la suma mínima es 56.*
3. Cambia a «error sin cuadrado». ¿Entre qué valores da lo mismo? *Entre 4 y 6.*

**Ejercicios a mano**
1. Casas 3, 7, 8 y 10. Calcula la pendiente en c = 5 y di hacia dónde moverte. *−16: hacia la derecha. El mínimo está en 7 y vale 26.*
2. Comprueba con las casas del inicio que E(6) = 20 + 4 × 1². *24.*
3. Tu muestra fue 2 y 4, y el promedio real es 5. Suma los cuadrados desde tu promedio y desde el real. *2 y 10. La diferencia, 8, es n veces el cuadrado de lo que falló tu promedio: 2 × 2².*

**Antes y después.** Se apoya en 7.2. Abre la puerta a 7.8, a mínimos cuadrados y a máxima verosimilitud.
**Dónde leerlo.** MIT 18.01SC, unidad 2. Active Calculus, sección de optimización.

---

### 3.5 Ficha 7.8, completa: ¿Cuántas encuestas por manzana?

**La idea.** Pocas por manzana gasta en viajes; muchas por manzana repite vecinos parecidos. El mejor número está donde un exceso compensa al otro.

**Entrada en modo Estudiar.** «Llegar a una manzana cuesta 90 soles y cada encuesta, 10. Tienes 9000. ¿Qué te da más precisión: 50 manzanas con 9 encuestas, o 31 manzanas con 20?» Se apuesta antes de ver los totales: 450 encuestas contra 620.

**Figura.** Arriba, La Ciudad en 3D, donde se encienden las manzanas visitadas y los hogares elegidos. Un mando mueve las encuestas por manzana, de 1 a 25. Abajo, la curva de «soles por cada encuesta efectiva» en tinta y, debajo de ella, sus dos partes en trazo fino: la de los viajes, que baja, y la del parecido, que sube.

**Los símbolos.** c₁ es llegar a la manzana, c₂ es hacer una encuesta, m es cuántas haces ahí y ρ es cuánto se parecen los vecinos. El efecto de diseño es 1 + (m − 1)ρ.

Soles por encuesta efectiva = (c₁ + c₂m) · [1 + (m − 1)ρ] / m

Con c₁ = 90, c₂ = 10 y ρ = 0.10 queda **18 + 81/m + m**. Su derivada es **−81/m² + 1**, y vale cero cuando m² = 81.

**Principio.** m* = √[(c₁/c₂) · (1 − ρ)/ρ]

| Encuestas por manzana | 1 | 5 | **9** | 15 | 20 | 30 |
|---|---|---|---|---|---|---|
| Soles por encuesta efectiva | 100.0 | 39.2 | **36.0** | 38.4 | 42.1 | 50.7 |

**Respuesta a la apuesta.** Las 450 encuestas equivalen a 250 independientes. Las 620, a unas 214. Con menos encuestas sabes más.

**Por qué ahí no se puede mejorar.** Con m = 5 la pendiente es −2.24: conviene agregar. Con m = 20 es +0.80: conviene quitar. La curva es cada vez menos inclinada a la izquierda y más a la derecha, así que cruza el cero una sola vez.

**El fondo es plano.** Con 15 en vez de 9, cada encuesta efectiva cuesta solo 7 % más. Cerca del óptimo, un error de planificación cuesta poco. Eso también lo dice la derivada: ahí la pendiente es casi cero.

**Cuándo vale.** Manzanas de tamaño parecido, el mismo m en todas y una población mucho más grande que la muestra. ρ cambia con cada pregunta: con 0.02 el óptimo es 21; con 0.25, unas 5. Si la encuesta tiene varias preguntas importantes, se calcula para cada una y se elige un punto intermedio. El número final también depende del campo: supervisión, reemplazos y jornada.

**En R.**
```r
costo <- function(m, c1 = 90, c2 = 10, ro = 0.10)
  (c1 + c2 * m) * (1 + (m - 1) * ro) / m
optimize(costo, c(1, 60))$minimum      # 9
sqrt(90 / 10 * (1 - 0.10) / 0.10)      # 9
```

**Ejercicios moviendo la figura**
1. Encuentra el punto donde se cruzan las dos curvas finas. *m = 9. Cuando la función tiene la forma a/m + b·m, el cruce coincide con el mínimo; en otras no.*
2. Baja ρ a 0.02 y predice hacia dónde se va el óptimo. *A 21: si los vecinos casi no se parecen, conviene aprovechar el viaje.*
3. Encuentra todos los m que cuestan como máximo 10 % más que el óptimo. *Del 5 al 16.*

**Ejercicios a mano**
1. c₁ = 40, c₂ = 10 y ρ = 0.20. *m = 4.*
2. Si el costo de llegar se multiplica por cuatro, ¿qué pasa con m? *Se duplica, por la raíz.*
3. Deriva 18 + 81/m + m y evalúa en m = 3. *−8: todavía conviene agregar.*

**Antes y después.** Se apoya en 7.4, en 7.5 y en el efecto de diseño. Abre la puerta a 12.2.

---

### 3.6 Ficha 12.2, completa: Dos zonas y un presupuesto (multiplicadores de Lagrange)

**La idea.** Repartiste bien el dinero cuando el último sol rinde lo mismo en todas partes.

**La situación.** Centro: 600 hogares parejos, desviación de 4 soles. Periferia: 300 hogares muy distintos entre sí, desviación de 16.

**Primero, con una sola variable.** Son 90 encuestas y cuestan lo mismo. Sin contar la corrección por población finita, la varianza del promedio es:

V = 7.11/n₁ + 28.44/n₂

Los numeradores salen de (peso × desviación)². Como n₂ = 90 − n₁, queda una sola incógnita y basta el capítulo 7.

| Reparto (Centro, Periferia) | Varianza | Error estándar, con corrección |
|---|---|---|
| 60 y 30, proporcional | 1.067 | 0.98 |
| 45 y 45, iguales | 0.790 | 0.83 |
| **30 y 60, óptimo** | **0.711** | **0.78** |

La corrección resta una constante a la varianza. Baja la curva entera, pero no mueve su mínimo.

**Ahora con costos distintos.** Una encuesta cuesta 10 soles en Centro y 40 en Periferia, y hay 3000. Aquí entra Lagrange.

**Figura.** Una superficie en 3D: los ejes del piso son n₁ y n₂, la altura es la varianza. El presupuesto es una pared vertical que la corta. Una bolita solo puede moverse por ese corte. Vista desde arriba, la superficie es un mapa de curvas y el presupuesto, una recta: el óptimo está donde la recta apenas toca una curva. Un botón cambia entre las dos vistas y el presupuesto se arrastra.

**Principio.** En el óptimo, la mejora por cada sol es igual en las dos zonas:

(7.11/n₁²)/10 = (28.44/n₂²)/40 = λ

De ahí sale que cada zona recibe una muestra proporcional a **N·S/√c**. Periferia merecía el doble por ser más dispareja, pero cuesta cuatro veces más, y √4 = 2. Se cancelan: **60 y 60**, con varianza 0.593. Los repartos 100 y 50, o 33 y 67, cuestan lo mismo y dan 0.640.

**Qué es λ.** El precio de la precisión: cuánto baja la varianza con un sol más. Aquí, 0.0001975. Con 100 soles más, predice una baja de 0.0198; la exacta es 0.0191. Es la misma diferencia entre derivada y cambio real de la ficha 7.3.

**Cuándo vale.**
- La condición encuentra candidatos. Aquí el candidato es el mínimo porque la superficie es un valle, sin otros hoyos.
- Necesitas S antes de salir a campo: sale de un piloto o de una encuesta anterior. Equivocarse un poco no es grave. Si con 90 encuestas de igual costo creías que Periferia tenía 12 y no 16, repartes 36 y 54, y la varianza sube menos de 2 %.
- El resultado puede pedir más hogares de los que hay. Eso es la ficha 12.5.
- Sirve para una variable. Si importan varias, el reparto de una puede perjudicar a otra.
- Los números finales son enteros: redondea y vuelve a sumar el costo.

**En R.**
```r
N <- c(600, 300); S <- c(4, 16); costo <- c(10, 40); B <- 3000
r <- N * S / sqrt(costo)
n <- B * r / sum(r * costo)
n                                # 60 60
sum((N / sum(N) * S)^2 / n)      # 0.593
```

**Ejercicios moviendo la figura**
1. Con costos iguales, encuentra el mejor reparto de 90. *30 y 60.*
2. Sube el costo de Periferia de 10 a 40 y predice si le tocará más o menos que a Centro. *Lo mismo.*
3. Sube el presupuesto a 6000. ¿Cambia la proporción entre zonas? *No. Se duplican las dos: 120 y 120.*

**Ejercicios a mano**
1. Con 90 encuestas en 60 y 30, ¿dónde conviene la siguiente? *En Periferia: ahorra 0.0306 contra 0.0019.*
2. Si las dos zonas tuvieran la misma desviación y el mismo costo, ¿qué reparto sale? *El proporcional.*
3. Con 120 y 120, ¿cuánto vale λ? *La cuarta parte: 0.0000494. Cada sol adicional rinde menos.*

**Antes y después.** Se apoya en 7.8 y 7.9. Abre la puerta a la elección del consumidor en microeconomía, donde λ es la utilidad de un sol más.
**Dónde leerlo.** Lohr, 3.4.2. [Active Calculus, 10.8](https://math.libretexts.org/Bookshelves/Calculus/Active_Calculus_(Boelkins_et_al.)/10%3A_Derivatives_of_Multivariable_Functions/10.08%3A_Constrained_Optimization-_Lagrange_Multipliers), que enseña el método pero no interpreta λ.

---

### 3.7 Ficha 12.4, completa: Método delta

**La idea.** Si transformas un estimador, su error se transforma con la pendiente.

**Figura.** Abajo, la montaña de estimaciones de una proporción. Encima, la curva que la transforma. Cada punto sube, toca la curva y sale hacia la izquierda, donde forma otra montaña. Con la lupa, el tramo que usan los puntos es casi recto. Un mando cambia el tamaño de la muestra: si es muy chica, la montaña se ensancha, toca la parte curva y la montaña nueva sale torcida.

**Principio.** EE de g(p̂) ≈ |g′(p)| × EE de p̂

**Ejemplo.** 30 % aprueba a una autoridad, con 600 casos en muestreo simple.
- Error estándar de la proporción: 0.0187.
- El logit es log[p/(1 − p)] y su derivada, 1/[p(1 − p)] = 4.76.
- Error estándar del logit: 4.76 × 0.0187 = 0.0891. En 200 000 encuestas simuladas salió 0.0894.
- El intervalo hecho en logit y devuelto a porcentaje va de 26.5 a 33.8. El directo, de 26.3 a 33.7. El primero nunca se sale de 0 a 100, algo útil con porcentajes muy chicos.

**Con dos variables: una razón.** Gasto en alimentos entre ingreso, con promedios de 14 y 40 soles: R = 0.35. Desviaciones de 6 y 20, correlación de 0.8 y 400 hogares.

Var(R) ≈ [S²ᵧ − 2R·Cov + R²·S²ₓ] / (n·x̄²)

El error estándar es 0.0053. Si trataras el ingreso como un número fijo saldría 0.0075, bastante más. La razón es más estable porque quien gana más también gasta más, y las dos variaciones se compensan en parte.

**Cuándo falla.**
- Donde la pendiente es cero. Con g(p) = p(1 − p) en p = 0.5, el método dice error 0. Simulado con 100 casos, es 0.0035. Hace falta el segundo orden de Taylor.
- Con muestras chicas o cuando el denominador puede acercarse a cero.
- Con un diseño complejo, el error de partida ya debe incluir estratos, conglomerados y pesos. El método delta no lo corrige.

**En R.**
```r
p <- 0.30; n <- 600
ee <- sqrt(p * (1 - p) / n)
ee_logit <- ee / (p * (1 - p))                  # 0.0891
plogis(qlogis(p) + c(-1, 1) * 1.96 * ee_logit)  # 0.265 0.338
```

**Ejercicios moviendo la figura**
1. ¿Con qué proporción el logit tiene el menor error, si n es fijo? *Con 0.5. Es donde la proporción tiene el mayor.*
2. Baja n a 20 con p = 0.05 y describe la montaña nueva. *Sale torcida, y muchas muestras dan 0, que no tiene logit.*
3. Pon g(p) = p(1 − p) en 0.5. ¿A qué lado caen todos los puntos? *Hacia abajo: es una cima.*

**Ejercicios a mano**
1. Un promedio de 50 tiene error estándar 2. ¿Cuál es el de su logaritmo? *0.04, porque la derivada es 1/50.*
2. Interpreta ese 0.04. *Es un error relativo de cerca de 4 %.*
3. Si la correlación entre gasto e ingreso fuera 0, ¿la razón sería más o menos precisa? *Menos: se pierde la compensación.*

**Dónde leerlo.** Lohr, 9.1 y 4.1. [Tutorial con código en R](https://arxiv.org/pdf/2206.15310), con el ejemplo de una razón de medias.

---

### 3.8 Ficha 11.2: La altura no es la probabilidad

**La idea.** En una densidad, la probabilidad es el área. La altura dice cuánta probabilidad hay por minuto, por sol o por la unidad que uses.

**Ejemplo.** Las entrevistas duran entre 20 y 40 minutos y cualquier duración es igual de probable. La altura es 1/20 = 0.05 *por minuto*. La probabilidad de que dure entre 25 y 30 es 5 × 0.05 = 0.25.

**La sorpresa.** Pásalo a horas. La altura ahora es 3, mayor que 1, y no hay ningún error: 3 *por hora* × 1/12 de hora = 0.25. Cambió la altura; el área, no.

**Figura.** Un rectángulo de área 1 y un tramo que se arrastra. Un botón cambia de minutos a horas: el rectángulo se angosta y crece, y el área pintada conserva su número.

**Pregunta para apostar.** «¿Qué probabilidad hay de que dure exactamente 30 minutos?» *Cero: un tramo sin ancho no tiene área. Si registras 30 en la ficha, es que duró entre 29.5 y 30.5, y eso tiene probabilidad 0.05.*

**Ejercicio.** Densidad f(x) = 2x entre 0 y 1. ¿Probabilidad de estar por debajo de 0.5? *0.25: es un triángulo de base 0.5 y altura 1. No hace falta integrar.*

---

## 4. Lo que conviene descartar

| Qué | Por qué |
|---|---|
| Definición formal de límite (épsilon y delta) | No la usa ninguna ficha. En los programas revisados aparece recién en análisis real |
| Derivadas trigonométricas, trazado de curvas a mano, volúmenes de revolución | No aparecen en muestreo, evaluación ni regresión |
| Técnicas de integración como capítulo | R integra. Para un examen, se practican con los problemas del MIT |
| Ecuaciones diferenciales, control óptimo, programación dinámica | Son de la maestría en Economía, ya adentro. Es otro proyecto |
| Modelos 3D en todas las fichas de cálculo | Una curva se lee mejor plana. El 3D se reserva para superficies |
| Problemas clásicos de cajas, cercos y latas | Los de campo enseñan lo mismo y ya le importan |
| Mostrar Neyman en La Ciudad tal como está | No se ve ninguna ganancia |
| Copiar la notación de infinitesimales | Confunde. «Un paso chico» alcanza |

---

## 5. Qué no se pudo comprobar y qué decide Gonzalo

**No se pudo leer o comprobar**
- Las fuentes se leyeron con una herramienta que abre la página y extrae su contenido; no pude bajar los PDF para cotejar cada cifra. Volví a consultar y coincidieron las de Malaspina, Baccelli, la MAA, el Censo y el 4.4 % y 20.1 % de Feudel y Biehler. Las demás tienen una sola lectura.
- Tres artículos solo mostraban el resumen: Jones sobre integrales, Ivanjek y Orton. Este último no lo usé.
- La admisión de la maestría en Economía de la Universidad del Pacífico no cargó.
- El temario de la PUCP cita a Mendenhall como bibliografía. Ese libro suele suponer cálculo, pero no encontré la frase que lo diga.
- No revisé el manual de la ECAP, así que no sé si incluye matemática.
- Ninguna figura está construida ni probada. El orden y el tamaño de las fichas son mi criterio, no el resultado de un estudio.
- Los costos, desviaciones y correlaciones de los ejemplos son inventados. Antes de usar 7.8 en un estudio real hacen falta los costos y la ρ de sus propias encuestas.

**Le toca decidir a Gonzalo**
1. ¿Apunta a un examen o al trabajo? Si es la maestría en Estadística de la PUCP, conviene adelantar densidades. Si no, el capítulo 11 puede esperar.
2. ¿Empezamos el cálculo por «Cuántas encuestas por manzana»? Es mi sugerencia: usa lo que ya hace y se resuelve con una sola derivada.
3. ¿Aceptaría usar costos reales de campo, sin nombres de clientes, en su copia privada? Haría los ejemplos mucho más suyos. Como son datos de su trabajo, conviene que confirme antes si puede.

**Para quien junte los informes.** El escenario Centro y Periferia toca a 04 y 05; la derivada parcial, a 08; las fichas 11.2 a 11.4, a 03; la lupa y las superficies, a 23.
