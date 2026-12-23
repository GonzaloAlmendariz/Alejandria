# 09. Álgebra lineal: capítulos 5, 6 y 14

Investigación del 23 de diciembre de 2026 (hora UTC). Los cálculos se comprobaron en Python y en R 4.3.3; la calibración, además, con el paquete `survey` 4.2.1. Los datos de los ejemplos son inventados.

La idea que ordena todo: en estadística, el álgebra lineal casi siempre responde a una sola pregunta, **¿qué tan cerca puedo llegar con lo que tengo?** Eso es una proyección. Las matrices que giran y estiran el espacio son la parte más vistosa, pero la proyección es la parte que Gonzalo usa cada vez que corre una regresión o calibra una encuesta.

---

## 1. Lo que cambiaría en la propuesta

Ordenado por impacto.

### 1.1 Hacer de la proyección el centro, y agregar lo que le falta para entenderla
- **Cambio:** el capítulo 6 pasa a llamarse «Proyección y sistemas» y abre con dos fichas que hoy no están en el índice: **producto punto, largo y ángulo**, y **perpendicular**. La proyección es la tercera ficha, antes de eliminación e inversa.
- **Por qué:** el plan lista para el capítulo 5 «vector, combinación lineal, base, producto, determinante» y para el 6 «eliminación, inversa, rango, independencia, proyección». Falta el producto punto, y sin él no se puede decir qué es «perpendicular». Es también donde los estudiantes se traban (hallazgo 2.2). Además conecta con lo que ya sabe: el producto punto de dos variables centradas es la covarianza sin dividir, y el coseno del ángulo es la correlación.
- **Esfuerzo:** medio.

### 1.2 Mostrar la misma base de dos maneras, siempre juntas
- **Cambio:** una ficha nueva al inicio del capítulo 5, «Tu base, vista de dos maneras», y una regla para toda figura de regresión: a un lado el gráfico de puntos de siempre, al otro las flechas, y ambos se mueven a la vez.
  - Primera vista: cada **persona** es un punto y cada variable, un eje. Es el gráfico de dispersión.
  - Segunda vista: cada **variable** es una flecha y cada persona, un eje. Ahí la regresión es una proyección.
- **Por qué:** saltar a la segunda vista sin avisar es lo que vuelve oscura la «geometría de la regresión». Con tres personas cabe en 3D de verdad.
- **Esfuerzo:** medio.

### 1.3 Cambiar las flechas sin tema por preguntas de encuesta
- **Cambio:** cada ficha parte de una pregunta de su trabajo. El rango parte de «¿por qué R me devolvió NA?»; los sistemas, de «¿qué peso le toca a cada encuestado?»; el núcleo, del método del cubo; la matriz de covarianzas, de «¿cuál es el error de una diferencia?»; los valores propios, de un índice de confianza en instituciones.
- **Por qué:** él ya usó el método del cubo y Rao-Scott sin conocer la teoría. Son dos temas de álgebra lineal con ejemplo propio.
- **Esfuerzo:** bajo, los ejemplos están escritos y calculados en la sección 3.

### 1.4 Una figura 3D nueva que vale por todo el capítulo: el cubo de las muestras
- **Cambio:** ficha «Lo que puedes mover sin romper las cuotas» (núcleo). Un cubo cuyas esquinas son todas las muestras posibles de tres hogares, cortado por el plano de las que tienen dos elegidos. Un punto camina por el plano hasta caer en una esquina: ese es el método del cubo.
- **Por qué:** es de los pocos casos en que el 3D no es adorno. El objeto matemático es literalmente un cubo.
- **Esfuerzo:** medio.

### 1.5 Bajar el determinante y la SVD; subir la matriz de covarianzas
- **Cambio:** el determinante se queda como ficha breve dentro de «aplastar el espacio». La SVD queda como ficha breve del 14. Entra una ficha nueva al cierre del 6: **varianza de una combinación**, a′Σa.
- **Por qué:** ninguno de los tres temarios de maestría que leí pide SVD, y el de la PUCP no menciona determinantes. En cambio, a′Σa hace falta para el error de una diferencia (capítulo 8) y para la linealización (capítulo 13).
- **Esfuerzo:** bajo.

### 1.6 Partir el capítulo 14 en dos momentos
- **Cambio:** las dos primeras fichas (direcciones que no giran, componentes principales) se pueden leer apenas termina el 6. El resto (teorema espectral, SVD, Rao-Scott por dentro) queda como profundización.
- **Por qué:** los índices de riqueza de encuestas como la ENDES se hacen con componentes principales. Es trabajo, no solo preparación para una maestría.
- **Esfuerzo:** bajo.

### 1.7 Resolver un choque de colores antes de construir
- **Cambio:** en toda ficha con datos mandan los colores de estadística: muestra en tinta, estimación en azul, valor real en rojo. Las columnas de la matriz van en blanco con contorno y su nombre escrito. El código rojo, azul y negro por columna queda solo para fichas sin datos.
- **Por qué:** la maqueta usa rojo para la primera columna y también para el valor real, y azul para la segunda columna y también para la estimación. En la ficha de proyección las dos claves aparecen en la misma figura. Se detecta recién ahí, porque hasta ahora nunca coincidieron.
- **Esfuerzo:** bajo si se decide ahora, alto después.

### 1.8 Cada figura 3D con su gemela plana
- **Cambio:** ninguna ficha depende solo del 3D. Al lado va la versión en dos dimensiones, y un botón «ver de canto» que pone el plano de perfil para que el ángulo recto se vea recto.
- **Por qué:** lo que se entiende en 2D no pasa solo a 3D (hallazgo 2.3).
- **Esfuerzo:** bajo.

### Fichas propuestas, en orden

| N.º | Ficha | Pregunta que la abre | Tipo |
|---|---|---|---|
| 5.1 | Tu base, vista de dos maneras | ¿Una variable puede ser una flecha? | Completa, 3D |
| 5.2 | Combinación lineal | ¿Qué predicciones puedo armar con estas columnas? | Completa, 2D |
| 5.3 | Matriz como transformación | Ya hecha en la maqueta | Completa, 3D |
| 5.4 | Producto de matrices e identidad | ¿Qué hay dentro de X′X? | Breve, con práctica a mano |
| 5.5 | Aplastar: determinante | ¿Se puede volver atrás? | Breve, reutiliza el cubo de 5.3 |
| 6.1 | Producto punto, largo y ángulo | ¿Qué tiene que ver la correlación con un ángulo? | Completa, 2D |
| 6.2 | Perpendicular | ¿Qué significa que dos variables no compartan nada? | Breve |
| **6.3** | **Proyección** | ¿Qué tan cerca llega la recta? | **Completa, 3D. Escrita abajo** |
| **6.4** | **Independencia y rango** | ¿Por qué R me devolvió NA? | **Completa, 3D. Escrita abajo** |
| 6.5 | Sistemas de ecuaciones | ¿Qué peso le toca a cada encuestado? | Completa, 2D. Ejemplo abajo |
| 6.6 | Inversa | ¿Y si las columnas casi dicen lo mismo? | Breve, con práctica a mano |
| 6.7 | Núcleo | ¿Qué puedo cambiar sin romper las cuotas? | Completa, 3D. Ejemplo abajo |
| 6.8 | Varianza de una combinación | ¿Cuál es el error de una diferencia? | Completa, 2D. Ejemplo abajo |
| **14.1** | **Direcciones que no giran** (valores propios) | ¿Hay una confianza general en las instituciones? | **Completa, 2D. Escrita abajo** |
| 14.2 | Componentes principales | ¿Cómo se arma un índice de riqueza? | Completa, 3D |
| 14.3 | Matrices simétricas y teorema espectral | ¿Por qué siempre salen perpendiculares? | Breve |
| 14.4 | Rao-Scott por dentro | ¿Por qué la chi cuadrado normal miente en encuestas? | Breve. Ejemplo abajo |
| 14.5 | SVD | ¿Qué hace la computadora cuando pides componentes? | Breve |

Mínimo para la regresión: 5.1, 5.2, 6.1, 6.3 y 6.4. Son cinco fichas. Con ellas ya puede entrar al capítulo 8.
Mínimo para el examen de la PUCP: 5.4, 6.5 y 6.6, con práctica a mano.

---

## 2. Hallazgos y evidencia

Leí las fuentes con una herramienta que extrae y resume cada página. Donde digo «resumen» o «extracto», no vi el texto completo.

### 2.1 Qué pide cada uso

| Concepto | Regresión | Muestreo | PUCP Estadística | CIMAT (dos maestrías) |
|---|---|---|---|---|
| Producto de matrices | X′X | Pesos en matriz | Sí | Sí |
| Sistemas | Ecuaciones normales | Calibración | Sí | Sí |
| Inversa | (X′X)⁻¹, colinealidad | Calibración | Sí | Sí, en una |
| Determinante | Casi nada | Casi nada | No aparece | Sí |
| Rango e independencia | NA, colinealidad | Totales redundantes al calibrar | No aparece | No aparece |
| Proyección | Todo | Calibración, residuos | No aparece como tal; sí mínimos cuadrados | No aparece |
| Núcleo | Coeficientes no únicos | Método del cubo | No aparece | No aparece |
| Valores propios | Diagnóstico | Rao-Scott, índices | No aparece | No aparece |
| SVD | Cómputo interno | Cómputo interno | No aparece | No aparece |

Comprobado:
- El [temario de la prueba de la Maestría en Estadística de la PUCP](https://posgrado.pucp.edu.pe/wp-content/uploads/2021/10/Temario-M.-Estadistica.pdf) pide multiplicación, identidad, inversa y sistemas de ecuaciones. La prueba vale 40 % de la evaluación. La dirección del archivo es de 2021: conviene confirmar que siga vigente.
- En México, el CIMAT pide para [Cómputo Estadístico](https://mce.cimat.mx/sites/default/files/mce/TemarioExamendeAdmision_MCE_25.pdf) matrices, sistemas por Gauss y Gauss-Jordan, inversa y determinantes, y para [Análisis Estadístico y Computación](https://maec.cimat.mx/sites/default/files/maec/TEMAS%20EN%20EL%20EXAMEN%20MAESTRIA%20DE%20ANALISIS%20ESTADISTICO%20Y%20COMPUTACION%20(1).pdf) matrices, vectores, sistemas y determinantes. Ninguno lista valores propios.

Inferido: los exámenes miden cálculo a mano; la regresión y el muestreo piden entender proyección, rango y núcleo. Son dos metas distintas y la app debe servir a las dos sin mezclarlas.

### 2.2 Dónde se traban los estudiantes: el paso del dibujo al símbolo
- **Mínimos cuadrados.** En un [curso con 22 estudiantes](https://par.nsf.gov//servlets/purl/10359033) que llegaba a la fórmula desde un viaje que no alcanza su destino, muchos vieron que el camino más corto es perpendicular al plano. Les costó pasar de ahí al producto punto y a Aᵀe = 0, y solo una persona leyó x̂ como «cuánto avanzar en cada dirección». El reporte cubre los dos primeros días, no el resultado final.
- **Valores propios.** En un [estudio con 42 estudiantes](https://merga.net.au/wp-content/uploads/DOCS/common/Uploaded%20files/Annual%20Conference%20Proceedings/2006%20Annual%20CP/RP562006%20Stewart%20Thomas.pdf), solo 2 mencionaron una idea geométrica al definirlos, ninguno la puso en su mapa conceptual y 13 no entendían por qué aparece la matriz identidad al pasar de Ax = λx a (A − λI)x = 0. Los autores piden mostrar la geometría temprano y explicar ese paso.
- **Definición leída al revés.** Un [estudio exploratorio de 2024](https://ijpam.uniud.it/online_issue/202452/13%20Piroi-Arzarello.pdf) encontró que muchos creen que Av = λv debe cumplirse para todo vector, no solo para algunos. Se basa en dos grupos pequeños.
- **Base e independencia.** En [70 estudiantes de primer año](https://www.math.auckland.ac.nz/~thomas/My%20PDFs%20for%20web%20site/21%20Stewart.pdf), 2.9 % definió bien «base» y 45.7 % no respondió.
- **En general,** una [revisión de la Universidad de Maryland](https://physics.umd.edu/perg/math/linalg.htm) resume que se dominan los procedimientos y falta la idea; Carlson ubica la confusión en subespacios, espacio generado e independencia, y lo atribuye en parte a que se presentan sin relación con experiencias previas.

Qué cambia: la escena de pasar del ángulo recto a X′e = 0 necesita su propio paso en pantalla, no una línea de texto. En la ficha 6.3 es el paso 3.

### 2.3 El 3D ayuda, pero no solo
- Un [estudio en español con vectores en software dinámico](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1172731/Guzman2014Dificultades.pdf) vio avance en el plano y dificultad persistente en tres dimensiones. Es un piloto con un equipo de tres estudiantes.
- [Otro, con dos participantes](https://par.nsf.gov//servlets/purl/10346131), concluye que ideas útiles en 2D, como los cuadrantes, no se trasladan solas a 3D.
- Son muestras mínimas. Alcanzan para una precaución de diseño (la gemela plana), no para afirmar un efecto.

### 2.4 Empezar por lo concreto tiene respaldo, con matices
- Un estudio famoso decía que los ejemplos abstractos enseñan mejor. Una [réplica de 2020](https://edrl.berkeley.edu/wp-content/uploads/2020/08/Trninic-2020-CogSci.pdf) con mejores ejemplos concretos (38 personas por grupo) halló 95 % frente a 70 % de aciertos en el aprendizaje inicial a favor de lo concreto, y una diferencia no significativa al trasladarlo a un caso abstracto. Sus autores se inclinan por ir de lo concreto a lo abstracto por pasos.
- En el ITAM, una [secuencia sobre valores propios para estudiantes de Economía](https://www.redalyc.org/pdf/405/40540689004.pdf) que partía de comparar Av con v en el plano se aplicó cinco semestres con unos 34 alumnos. Unos 21 por semestre llegaron a un nivel intermedio de comprensión y unos 3 al más alto. No tuvo grupo de comparación en lo que leí.

### 2.5 Cómo lo ordenan los buenos textos
- **Boyd y Vandenberghe** construyen un libro entero de mínimos cuadrados con [un solo concepto teórico, la independencia lineal](https://assets.cambridge.org/97813165/18960/frontmatter/9781316518960_frontmatter.pdf). Es la mejor prueba de que los valores propios pueden esperar. El PDF es [gratuito con permiso de la editorial, y los derechos son de Cambridge](https://web.stanford.edu/~boyd/vmls): solo lectura.
- **Strang,** en la [sexta edición](https://math.mit.edu/%7Egs/linearalgebra/ila6/Introduction%20to%20Linear%20Algebra%206th%20edition_02.pdf), pone proyección y mínimos cuadrados (4.2 y 4.3) antes de valores propios (capítulo 6) y componentes principales (7.3). En su curso reciente empieza por [las columnas independientes](https://ocw.mit.edu/courses/res-18-010-a-2020-vision-of-linear-algebra-spring-2020/afb8c9a0e5f28ca60d2475ea3710292b_azzrfdysfI0.pdf).
- **Margalit y Rabinoff** [dejan mínimos cuadrados para el final](https://sites.math.duke.edu/~jdr/ila/), después de valores propios. Pero su [sección 6.5](https://textbooks.math.gatech.edu/ila/least-squares.html) tiene la mejor pregunta de entrada que vi: si Ax = b no tiene solución, ¿cuál es la mejor aproximada? Trae una figura donde se arrastra b.
- **Austin** llega a [componentes principales](https://math.colorado.edu/~jonathan.wise/ula/sec-pca.html) desde la varianza en una dirección. Es el orden que uso en la ficha 14.1.
- **Friendly y coautores,** en el paquete de R [matlib](https://cran.dcc.uchile.cl/web/packages/matlib/vignettes/aB-data-beta.html), dibujan la regresión en el espacio de los datos, en el de los coeficientes y, con tres observaciones, como proyección en 3D. Es el antecedente directo de las fichas 5.1 y 6.3.
- **Herr (1980)** sostiene en un [artículo de historia](https://scispace.com/pdf/on-the-history-of-the-use-of-geometry-in-the-general-linear-322ey2ot46.pdf) que la vía geométrica es más simple y que no se enseña por costumbre y por exposiciones difíciles, no por ser inferior. Fisher ya la usaba en 1915.

**Licencias, vistas en su propia página:**
- Austin: [Creative Commons Atribución 4.0](https://math.colorado.edu/~jonathan.wise/ula/frontmatter-4.html), también [según el Instituto Americano de Matemáticas](https://textbooks.aimath.org/textbooks/approved-textbooks/austin). Es la mejor base para adaptar: solo pide crédito.
- Margalit y Rabinoff: [licencia GNU de documentación libre](https://sites.math.duke.edu/~jdr/ila.html). Se puede adaptar, pero lo adaptado hereda la misma licencia. Conviene no mezclarlo con otros textos en una ficha.

### 2.6 El muestreo que él usa es álgebra lineal
- **Método del cubo.** El [manual del INSEE](https://insee.fr/en/statistiques/fichier/5398341/6-balanced-sampling.pdf) representa las muestras como esquinas de un cubo y las restricciones como el espacio π + Ker(A). La fase de vuelo camina en direcciones del núcleo, por eso nunca rompe el equilibrio.
- **Calibración.** Los pesos [deben cumplir un sistema de ecuaciones](https://insee.fr/en/statistiques/fichier/5398341/5-calibration-methods.pdf). Con el método lineal, el resultado es el estimador de regresión y su varianza se calcula con los residuos. Dicho en corto: calibrar es proyectar.
- **Rao-Scott.** Con diseño complejo, el estadístico sigue una suma de chi cuadrados [pesada por los valores propios de una matriz de efectos de diseño](https://arxiv.org/pdf/1902.08944). La [corrección de primer orden](https://support.sas.com/documentation/cdl/en/statug/68162/HTML/default/statug_surveyfreq_details50.htm) solo usa los efectos de diseño de las celdas; la de segundo orden usa los valores propios.
- **Índice de riqueza.** El INEI explica que el puntaje de cada hogar en la ENDES sale de [componentes principales](https://proyectos.inei.gob.pe/endes/2012/departamentales/Endes08/pdf/Cusco.pdf) (Cusco 2012, página 32). Una [guía del Programa Mundial de Alimentos](https://docs.wfp.org/api/documents/WFP-0000022418/download) detalla los pasos: excluir bienes que tiene más de 95 % o menos de 5 %, estandarizar y quedarse con el primer componente.
- **Sus límites.** Una [revisión de 2020](https://link.springer.com/10.1007/s11205-019-02187-9) recuerda que el método se pensó para variables continuas y cerca de 60 % de las preguntas de bienes son de sí o no. También documenta sesgo urbano. La ficha 14.2 debe decirlo.

---

## 3. Fichas y ejemplos listos

### Ficha 6.3. Proyección *(projection)* — completa

**La idea.** La proyección es el punto más cercano al que puedes llegar cuando solo te permiten moverte en ciertas direcciones.

**La pregunta (modo Estudiar).** Tres hogares tienen 1, 2 y 3 personas, y gastan al día 6, 6 y 12 soles en pasajes. Quieres resumirlos con una recta: gasto = a + b × personas. Ninguna recta pasa por los tres puntos. ¿Cuál se acerca más, y cómo sabes que ya no se puede mejorar?
Apuesta: a = 0 y b = 4; a = 6 y b = 1; a = 2 y b = 3.

**La figura.** Dos vistas de lo mismo.
- *Izquierda, plana:* los tres hogares como puntos, la recta y los tres errores verticales.
- *Derecha, en 3D:* cada eje es un hogar. El gasto real es una sola flecha, (6, 6, 12). Todas las rectas posibles forman un plano, porque cada una es a × (1, 1, 1) + b × (1, 2, 3). Una soga une la punta del gasto real con la recta que elegiste.

Al mover a y b cambian las dos a la vez. El largo de la soga al cuadrado es la suma de errores al cuadrado.

| a | b | Predicción | Error | Soga al cuadrado |
|---|---|---|---|---|
| 8 | 0 | 8, 8, 8 | −2, −2, 4 | 24 |
| 6 | 1 | 7, 8, 9 | −1, −2, 3 | 14 |
| 0 | 4 | 4, 8, 12 | 2, −2, 0 | 8 |
| **2** | **3** | **5, 8, 11** | **1, −2, 1** | **6** |

**Los pasos.**
1. Mueve el punto por el plano hasta acortar la soga todo lo que puedas.
2. Pulsa «ver de canto». El plano se vuelve una línea y la soga cae a plomo. Si no fuera perpendicular, podrías dar un paso más y acercarte.
3. Ahora dilo con números. Perpendicular a una flecha significa que el producto punto da cero. El error (1, −2, 1) contra la columna de unos: 1 − 2 + 1 = 0. Contra personas: 1×1 − 2×2 + 1×3 = 0. Son dos ceros porque el plano tiene dos flechas.
4. Esos dos ceros ya son las ecuaciones que R resuelve.

**El principio.** El punto más cercano es el que deja un error perpendicular a todas las columnas:

X′(y − Xb) = 0, es decir, X′X b = X′y

Al tocar cada símbolo:
- *X* enciende las dos flechas del plano.
- *b* enciende los dos controles: cuánto avanzas en cada flecha.
- *y − Xb* enciende la soga.
- *= 0* enciende los ángulos rectos.

Con estos datos, X′X tiene filas (3, 6) y (6, 14), y X′y = (24, 54). El sistema es 3a + 6b = 24 y 6a + 14b = 54, y da a = 2, b = 3.

**Por qué el R² es un ángulo.** Resta el promedio, que es 8. Quedan tres flechas que forman un triángulo rectángulo:
- Lo que varía el gasto: (−2, −2, 4), largo² 24.
- Lo que explica la recta: (−3, 0, 3), largo² 18.
- Lo que no explica: (1, −2, 1), largo² 6.

18 + 6 = 24 es Pitágoras. El R² es 18/24 = 0.75, y el ángulo entre las dos primeras es exactamente 30 grados. Con una sola variable, el coseno de ese ángulo es la correlación sin el signo, 0.866. Ángulo chico, buen ajuste; ángulo recto, la variable no dice nada.

**De paso, el n − 1.** El promedio también es una proyección: la de los datos sobre la flecha (1, 1, 1). Al quitarlo, el error solo puede moverse en las dos direcciones que quedan, no en tres. Por eso la varianza se divide entre 2 con tres datos: 24/2 = 12. Enlaza con la ficha «Por qué n − 1».

**Cuándo vale.**
- Siempre hay un punto más cercano, y es único. Los coeficientes son únicos solo si ninguna columna repite a las otras (ficha 6.4).
- Es geometría, no causa. Que la soga sea corta no dice que el tamaño del hogar *produzca* el gasto.
- Con pesos de encuesta cambia la forma de medir, y con ella el ángulo recto. Si el tercer hogar pesa el doble, sale a = 1.64 y b = 3.27, y los ceros se cumplen al multiplicar cada error por su peso.

**En tus encuestas.** Calibrar usa esta misma idea. Lo que tus variables de control explican de la respuesta deja de aportar error; solo queda el residuo. Por eso conviene calibrar con variables que se parezcan a lo que mides, y no con cualquiera.

**En R.**
```r
personas <- c(1, 2, 3)
gasto    <- c(6, 6, 12)
m <- lm(gasto ~ personas)

coef(m)                          # 2 y 3
resid(m)                         # 1, -2, 1
X <- model.matrix(m)
crossprod(X, resid(m))           # dos ceros, salvo redondeo
solve(crossprod(X), crossprod(X, gasto))   # lo mismo, a mano
```

**Ejercicios moviendo la figura.**
1. Deja b en 0 y busca el mejor a. *Es 8, el promedio. La soga al cuadrado queda en 24.*
2. Cambia el gasto de los hogares hasta que el R² sea 1. *Cualquier trío que ya esté en el plano, como 5, 8, 11.*
3. Haz que el R² sea 0 sin que los tres gasten lo mismo. *Basta que el primero y el tercero gasten igual, como 8, 5, 8.*

**Ejercicios a mano.**
1. Gastos 6, 4 y 8. Halla a, b y el R². *a = 4, b = 1, R² = 0.25; el ángulo es de 60 grados.*
2. Gastos 4, 10 y 10. *a = 2, b = 3, R² = 0.75. Otro trío, misma recta y mismo ajuste que el del ejemplo.*
3. Alguien te muestra los residuos 2, −1, −1 para hogares de 1, 2 y 3 personas. ¿Pueden venir de esa regresión? *No. Suman cero, pero contra personas dan 2 − 2 − 3 = −3.*

**Generador de números nuevos.** Con enteros a, b, k: gastos = (a + b + k, a + 2b − 2k, a + 3b + k). La solución siempre es a y b, los residuos son (k, −2k, k) y R² = b² / (b² + 3k²). Probado en 157 casos, sin fallas. Hay que descartar los que den un gasto menor que 1.

**Errores que la app debe reconocer.**
- «La soga más corta es la vertical en el gráfico plano»: ahí hay tres errores verticales; la soga única vive en la otra vista.
- «Si los residuos suman cero, la recta es la mejor»: falta el segundo cero.

**Antes y después.** Se apoya en producto punto y combinación lineal. Abre la puerta a regresión, R², grados de libertad y calibración.

**Dónde leerlo.** Strang, 18.06SC, sesiones [2.2](https://www.ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/projections-onto-subspaces) y [2.3](https://www.ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/projection-matrices-and-least-squares). Margalit y Rabinoff, [6.5](https://textbooks.math.gatech.edu/ila/least-squares.html).

---

### Ficha 6.4. Independencia y rango *(linear independence, rank)* — completa

**La idea.** El rango cuenta cuántas columnas de tu base aportan información nueva. Las demás se pueden armar con las que ya tenías.

**La pregunta.** Corres una regresión con la constante, una columna para distrito norte y otra para distrito sur. R devuelve NA en sur. ¿Se equivocó R, o le diste algo de más?

**La figura (3D).** Tres personas: dos del norte y una del sur. Las columnas son tres flechas: constante (1, 1, 1), norte (1, 1, 0) y sur (0, 0, 1). Parecen tres direcciones, pero al girar la figura las tres caen en el mismo plano, porque norte + sur = constante. La tercera flecha no te lleva a ningún lugar nuevo.

**Lo que mueves.** Un control por coeficiente. Gastos reales: 10, 14 y 20.

| Constante | Norte | Sur | Predicción | Error al cuadrado |
|---|---|---|---|---|
| 12 | 0 | 8 | 12, 12, 20 | 8 |
| 0 | 12 | 20 | 12, 12, 20 | 8 |
| 20 | −8 | 0 | 12, 12, 20 | 8 |

La predicción es única; la receta, no. Hay infinitas maneras de escribir el mismo resultado. R elige una dejando fuera la última columna: ese es el NA, y también la «categoría de referencia».

**El principio.** Las columnas son independientes si la única combinación que da cero es la de todos ceros. Aquí 1 × constante − 1 × norte − 1 × sur = 0, así que no lo son. Columnas: 3. Rango: 2. Direcciones perdidas: 3 − 2 = 1. Eso es el teorema del rango.

**Cuando casi se repiten.** Ahí R no avisa. Si dos variables explicativas tienen correlación r, el error estándar de cada coeficiente crece según la raíz de 1 / (1 − r²), a igualdad de lo demás:

| Correlación | VIF | El error estándar se multiplica por |
|---|---|---|
| 0.5 | 1.33 | 1.15 |
| 0.9 | 5.26 | 2.29 |
| 0.99 | 50.3 | 7.09 |

En la figura, el plano se vuelve angosto como una regla: mover apenas los datos lo inclina entero. La predicción casi no cambia; los coeficientes saltan.

**Cuándo importa.** Si solo quieres predecir, poco. Si quieres leer un coeficiente, mucho. Eliminar una variable «por colineal» tampoco es gratis: puede dejar fuera un control necesario.

**En tus encuestas.** Edad, año de nacimiento y año de la encuesta son la misma trampa. En calibración pasa igual: si pides totales de hombres, de mujeres y el total general, uno sobra.

**En R.**
```r
gasto <- c(10, 14, 20)
norte <- c(1, 1, 0)
sur   <- c(0, 0, 1)

coef(lm(gasto ~ norte + sur))       # 20, -8, NA
qr(cbind(1, norte, sur))$rank       # 2 de 3 columnas
coef(lm(gasto ~ 0 + norte + sur))   # 12 y 20: sin constante, sí caben las dos
```

**Ejercicios moviendo la figura.**
1. Pon la constante en 5 y busca los otros dos. *Norte 7, sur 15.*
2. Cambia a la persona 2 de distrito. ¿Vuelve a haber tres direcciones? *No. Norte más sur sigue siendo la constante.*
3. Reemplaza sur por «tiene celular» con valores 0, 1, 1. *Ahora sí: el rango es 3.*

**Ejercicios a mano.**
1. Cuatro distritos con una columna cada uno, más la constante. ¿Cuántas columnas y qué rango? *5 columnas, rango 4.*
2. ¿Son independientes (1, 2, 3), (1, 1, 1) y (3, 5, 7)? *No: la tercera es 2 × la primera + la segunda.*
3. Dos regresiones dan coeficientes distintos y la misma predicción en cada caso. ¿Cuál está mal? *Ninguna. Usan distinta categoría de referencia o distinta receta.*

**Antes y después.** Se apoya en combinación lineal y proyección. Abre la puerta a inversa, categorías de referencia y colinealidad.

---

### Ficha 14.1. Direcciones que no giran *(eigenvalue, eigenvector)* — completa

**La idea.** Una matriz suele desviar las flechas que toca. Unas pocas salen por la misma recta por la que entraron, solo más largas o más cortas. Esas son sus direcciones propias, y el valor propio dice cuánto se estiraron.

**La pregunta.** Preguntas cuánto confía la gente en el Congreso y en el Poder Judicial, de 0 a 10. Las dos respuestas tienen varianza 5 y covarianza 3. Si solo pudieras quedarte con un número por persona, ¿cuál diferencia más a la gente?
Apuesta: la confianza en el Congreso; la suma de las dos; la diferencia entre las dos.

**La figura (2D, a propósito).** Una nube inclinada de encuestados y una aguja que gira. Al costado, la varianza de la nube vista en esa dirección. Desde la punta de la aguja sale una segunda flecha: lo que la matriz le hace.

| Aguja | Varianza en esa dirección | Adónde apunta la segunda flecha |
|---|---|---|
| 0° (solo Congreso) | 5 | 31°: la desvió |
| 22.5° | 7.12 | 39.1°: la desvió |
| **45° (la suma)** | **8** | **45°: la misma recta** |
| 90° (solo Poder Judicial) | 5 | 59°: la desvió |
| **135° (la diferencia)** | **2** | **135°: la misma recta** |

Justo donde la varianza es máxima y donde es mínima, las dos flechas se alinean. No es casualidad: pasa con toda matriz de covarianzas.

**El principio.** S v = λ v. Se cumple **solo para algunas** direcciones v, no para todas. Conviene escribirlo así en pantalla, porque es el malentendido más común.

**El paso que confunde.** Para encontrarlas se junta todo de un lado: S v − λ v = 0. No se puede restar un número a una matriz, así que λ se convierte en matriz multiplicándolo por la identidad: (S − λI) v = 0. Eso pide una dirección que S − λI aplaste a cero, y solo existe si su determinante es cero:

(5 − λ)² − 9 = 0, de donde λ = 8 o λ = 2

Animación sugerida: al bajar λ desde 10, el cuadradito de S − λI se va adelgazando y queda plano justo en 8. Reutiliza la figura de «aplastar» del capítulo 5.

**Cómo se lee.** La primera dirección es «confianza general»: sube o baja con las dos. Junta 8 de 10, el 80 % de la varianza. La segunda es «a cuál le cree más», con el 20 %. Esa primera dirección es el primer componente principal.

**Cuándo vale y cuándo no.**
- Perpendiculares y sin números complejos: garantizado en matrices simétricas, como toda matriz de covarianzas. En otras matrices puede no haber ninguna dirección real; una rotación de 45 grados desvía todo.
- Depende de las unidades. Si el Congreso se midiera de 0 a 100, el primer componente tendría el 99.4 % de la varianza y sería casi solo Congreso. Por eso se suele estandarizar.
- Un componente es un resumen de varianza. Que se llame «confianza general» lo decide quien lo interpreta, no la matemática.
- Con respuestas de sí o no, o de pocas categorías, el resultado es menos confiable.

**En R.**
```r
S <- matrix(c(5, 3, 3, 5), 2)
e <- eigen(S)
e$values                       # 8 y 2
e$values / sum(e$values)       # 0.8 y 0.2
e$vectors                      # la suma y la diferencia; el signo puede salir invertido
```

**Ejercicios moviendo la figura.**
1. Gira la aguja hasta la mayor varianza. *45°.*
2. Baja la covarianza a 0. ¿Qué dirección gana? *Ninguna: la nube queda redonda y todas dan 5.*
3. Ponla en −3. *Gana la diferencia, a 135°: quien confía en una desconfía de la otra.*

**Ejercicios a mano.** Para una matriz con a en la diagonal y b fuera, los valores son a + b y a − b.
1. a = 6, b = 2. *8 y 4; el primero junta 67 %.*
2. Comprueba el ejemplo sin resolver nada: la suma de los valores debe ser la suma de la diagonal, y su producto, el determinante. *8 + 2 = 5 + 5; 8 × 2 = 25 − 9.*
3. Tres instituciones, todas con correlación 0.5 entre sí. *Valores 2, 0.5 y 0.5; el primero junta 67 %.*

**Antes y después.** Se apoya en matriz como transformación, determinante y covarianza. Abre la puerta a componentes principales, índice de riqueza y Rao-Scott.

---

### Ejemplo para 6.5: sistemas de ecuaciones, o cuánto pesa cada encuestado

Encuestas a 100 personas de una población de 900, así que cada una pesa 9. Con ese peso la muestra representa 540 mujeres y 270 jóvenes. El censo dice 480 y 390. Hay que corregir los pesos con tres números: *g* para todos, *m* extra si es mujer y *j* extra si es joven.

| | Mayores | Jóvenes |
|---|---|---|
| Hombres encuestados | 30 | 10 |
| Mujeres encuestadas | 40 | 20 |

Cada total pendiente es una ecuación:
- Total: 100g + 60m + 30j = 0
- Mujeres: 60g + 60m + 20j = −60
- Jóvenes: 30g + 20m + 30j = 120

Solución: g = 0, m = −3, j = 6. Los pesos finales son 9 para hombres mayores, 15 para hombres jóvenes, 6 para mujeres mayores y 12 para mujeres jóvenes. Verificación: 480 mujeres, 390 jóvenes, 900 en total. `survey::calibrate` con el método lineal da lo mismo.

El raking llega a los mismos totales con pesos algo distintos (8.67, 15.98, 6.25 y 11.51), porque ajusta multiplicando. Es un buen remate: el sistema tiene solución única solo después de decidir cómo se mide el cambio.

Conexión con la proyección: si la aprobación fuera exactamente una suma de efectos de sexo y edad (50, 30, 60 y 40 % en las cuatro celdas), los dos métodos darían 46.7 %, sin diferencia entre ellos. Lo que ya está en el plano no deja residuo.

### Ejemplo para 6.7: núcleo, o el cubo de las muestras

Tres hogares, y quieres elegir dos. Cada muestra es una lista de unos y ceros, o sea una esquina de un cubo. De las ocho esquinas solo sirven tres: (1, 1, 0), (1, 0, 1) y (0, 1, 1). Las tres están en el plano «suma = 2».

La caminata:
1. Partes de (2/3, 2/3, 2/3), la probabilidad de cada hogar. Está en el centro del triángulo.
2. Eliges al azar una dirección cuyos cambios sumen cero, como (1, −1, 0). Esas direcciones son el **núcleo**: lo que puedes mover sin tocar el total.
3. Avanzas hasta chocar con una cara del cubo. Un hogar quedó decidido.
4. Repites desde ahí. Terminas en una esquina, siempre con dos elegidos.

En 20 000 caminatas salieron 6643, 6653 y 6704 veces: un tercio cada una. Con 20 hogares, balanceando el tamaño de muestra y el total de personas, la caminata conservó el total exacto en 3000 de 3000 repeticiones (sorteando 8 al azar, el total estimado se desviaba 9 personas de 69). A lo más quedaron 2 hogares sin decidir, uno por restricción: ahí entra la fase de aterrizaje.

### Ejemplo para 6.8: varianza de una combinación

Con la misma matriz de la ficha 14.1 (varianzas 5, covarianza 3):
- Varianza de la suma: 5 + 5 + 2×3 = 16.
- Varianza de la diferencia: 5 + 5 − 2×3 = 4.
- Si olvidas la covarianza, dices 10 en los dos casos.

En símbolos, a′Σa con a = (1, 1) o a = (1, −1). Es la razón por la que comparar a las mismas personas en dos momentos es más preciso que comparar a dos grupos distintos.

### Ejemplo para 14.4: Rao-Scott por dentro

Simulación: 40 manzanas de 10 personas, tres opciones de voto y manzanas parecidas por dentro, sobre todo en la primera opción. Se repitió 20 000 veces con la hipótesis nula cierta.
- Valores propios de la matriz de efectos de diseño: 2.35 y 1.10. Su promedio, 1.73, coincide con la corrección de primer orden calculada desde las celdas.
- Falsas alarmas con la chi cuadrado de siempre: 17.4 %, en vez de 5 %.
- Después de dividir entre 1.73: 5.5 %.

Aquí la corrección usa el efecto de diseño conocido por la simulación; en una encuesta real hay que estimarlo.

### Prueba de entrada del capítulo 6

1. Un residuo es perpendicular a la columna de unos. ¿Qué te dice? *Que los residuos suman cero.*
2. ¿Qué devuelve R si incluyes la constante y todas las categorías? *Un NA.*
3. Dos variables centradas forman un ángulo de 90 grados. ¿Cuánto vale su correlación? *Cero.*
4. ¿Puede haber una respuesta mejor que la proyección, sin salir del plano? *No.*
5. Tres ecuaciones y tres incógnitas. ¿Siempre hay una sola solución? *No: una ecuación puede repetir a las otras o contradecirlas.*

### Especificación de las figuras 3D que valen la pena

| Figura | Qué se arrastra | Cámara y vistas | Por qué 3D |
|---|---|---|---|
| Proyección (6.3) | Punta del gasto real; controles a y b | Libre, «de canto» y «sin el promedio», que acerca el triángulo de 30° | Tres personas son tres ejes reales |
| Rango (6.4) | Valores de una columna | Libre y «de canto», donde las tres flechas se ven en una línea | Ver que tres flechas caben en un plano |
| Cubo de las muestras (6.7) | Dirección del paso; botón de avanzar | Empieza mirando el triángulo de frente | El objeto es un cubo |
| Nube de tres preguntas (14.2) | La nube; aplastarla sobre un plano | Libre y «desde el mejor plano» | Buscar la mejor vista es la idea misma |
| Aplastar (5.5) | Ya hecha en la maqueta | Igual | Reutiliza |

Detalles para construirlas:
- En proyección, el plano pasa por el origen con direcciones (1, 1, 1) y (1, 2, 3). La soga mide 2.45 y la flecha del gasto 14.7, así que vista completa se ve chica. La vista «sin el promedio» usa largos 4.90, 4.24 y 2.45, y ahí el ángulo se lee bien. Debería ser la vista inicial en pantallas pequeñas.
- El ángulo recto se marca con el cuadradito clásico, no solo con color.
- El método del cubo y el cubo de la maqueta no son lo mismo. Hay que llamarlos distinto: «cubo de las muestras» y «cubo de partida».
- Todo control debe poder escribirse con teclado, como en la maqueta.

---

## 4. Lo que conviene descartar

- **Tres planos que se cortan como figura principal de los sistemas.** Es la imagen clásica, pero difícil de leer, y no se parece a ningún uso suyo. La calibración cumple ese papel.
- **Determinantes por cofactores.** Sirven para el CIMAT, no para la PUCP ni para el trabajo. Una nota breve basta, salvo que postule allá.
- **Forma de Jordan, espacios vectoriales abstractos y valores propios complejos.** El plan ya excluye Jordan; los otros dos también pueden quedar fuera.
- **Empezar por la eliminación.** Es el orden de muchos textos, pero deja la idea útil para el final.
- **Empezar por la SVD o por A = CR.** Es elegante para un curso completo de Strang; aquí sería abstracción antes de tiempo.
- **Reordenar todo lo ya hecho.** La ficha 3D de matriz como transformación le gusta y funciona. Se queda; solo deja de ser la puerta obligada a la regresión.
- **Copiar texto o figuras de los libros citados.** Todo lo de la sección 3 está escrito de cero.

## 5. Lo que no pude leer o comprobar

- **Revisión de Stewart, Andrews-Larson y Zandieh (2019).** Solo vi la ficha con el resumen. Tampoco pude abrir la tesis de Gol Tabaghi sobre vectores propios en geometría dinámica, que sería la evidencia más directa para la aguja de la ficha 14.1.
- **Metodología oficial del índice de riqueza de DHS.** Sus páginas no abrieron. Usé al INEI y al Programa Mundial de Alimentos.
- **Maestrías.** No encontré temario de examen para la UC de Chile ni para otras universidades peruanas. La tabla se apoya en la PUCP y el CIMAT.
- **Las figuras no están construidas.** Los números están comprobados; que la soga y el triángulo se entiendan al verlos hay que probarlo con él.
- **Los estudios de didáctica son chicos.** Orientan el diseño y no prueban que esta secuencia enseñe mejor. Ninguno estudió a adultos que aprenden solos con una app.

**Decisiones que le tocan a Gonzalo**
1. Si la proyección pasa a ser la primera ficha completa de matemática que se construya. Es mi recomendación.
2. Si el examen de la PUCP es una meta con fecha. En ese caso, 5.4, 6.5 y 6.6 suben y llevan más práctica a mano.
3. Qué colores mandan cuando una figura tiene datos y matriz a la vez (punto 1.7).
