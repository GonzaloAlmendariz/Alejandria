# 08. Regresión y econometría

Informe para la propuesta de Alejandría, 22 de diciembre de 2026. Cubre el capítulo 8 y sus conexiones.

**Respuesta corta: un solo capítulo no alcanza.** El 8 mezcla dos preguntas distintas: qué hace una regresión cuando agrego o quito una variable, y cómo se hace una regresión con datos de encuesta. La primera es econometría básica. La segunda es el trabajo diario de Gonzalo y hoy no aparece en el plan: ni pesos en regresión, ni logística, ni Likert, ni multinivel. Propongo dos capítulos, sin renumerar ninguno.

## 1. Lo que cambiaría en la propuesta

En orden de impacto.

### 1.1 Partir el capítulo 8 en dos y agregar un capítulo 16

- **Capítulo 8, «Regresión: describir y controlar»** (parte Estadística). Ocho fichas: promedio condicional, control por residuos, variable omitida, malos controles, qué coeficiente se puede leer, error robusto, y dos fichas puente con la matemática.
- **Capítulo 16, «Regresión con encuestas»** (parte Muestreo). Seis fichas: conglomerados, pesos, sí o no como respuesta, Likert, multinivel y lectura de una tabla publicada.
- **Por qué 16 y no 9:** el plan dice que el número identifica y no obliga a seguir el orden. Así no se mueve nada de lo ya hecho. Además, la parte Muestreo tiene hoy solo dos capítulos y queda mejor equilibrada.
- **Esfuerzo:** bajo en el temario, alto en construir las fichas. Se puede construir por partes.

### 1.2 Adelantar el capítulo 8: antes de las matrices, no después

El orden actual es 5, 6, 7 y luego 8. Propongo **1, condicional y Bayes, 4, resto del 3, 2, 8, 16, 5 a 7, 9 y 10, 11 a 15**.

- El propio plan dice que para usar la regresión basta el capítulo 3, y que el 6 y el 7 hacen falta para deducirla.
- Gonzalo ya maneja regresión múltiple con interacciones. Lo que le falta (error, variable omitida, malos controles, errores robustos) se explica con promedios y covarianza.
- Llegar a matrices sabiendo para qué sirven les da un motivo. Las dos fichas puente (proyección y optimización) esperan a los capítulos 6 y 7 y se leen al terminarlos.
- **Esfuerzo:** bajo. Solo cambia la ruta y las conexiones «se apoya en».

### 1.3 Una figura 3D propia: «La sombra»

Una nube de hogares en 3D: educación a lo ancho, gasto a lo alto, distrito hacia el fondo. Al girarla hasta verla de frente, el distrito desaparece de la vista, y la pendiente que se ve es la de la regresión que lo omite. **Omitir una variable es mirar la nube de frente.** Al volver a girar aparecen cuatro láminas, una por distrito, cada una con una pendiente más suave.

- Funciona con La Ciudad de la maqueta. Con su mismo generador la pendiente de frente es **1.90** soles por año de educación y dentro de los distritos es **0.95** (cálculo en 3.1).
- Aprovecha lo que ya le gustó, girar, y aquí el giro es la explicación.
- **Esfuerzo:** medio. Reutiliza la cámara de la maqueta.

### 1.4 Tres casas, tres miradas: el mismo dato en tres fichas

Para unir estadística, álgebra y cálculo, usar **los mismos tres datos** (x = 0, 1, 2; y = 1, 2, 6) en las tres fichas: la recta entre puntos, la sombra de un vector sobre un plano y el fondo de un tazón. En las tres sale 0.5 + 2.5x y un error total de 1.5. Es la idea que el plan enuncia («la regresión es el cruce») convertida en algo que se ve.

- **Esfuerzo:** medio. Son dos figuras 3D sencillas y una plana.

### 1.5 Poner la fórmula de la variable omitida en el centro, con signo antes que con tamaño

Angrist y Pischke la llaman una regla de oro para quien usa regresión. En encuestas casi nunca se conoce la variable que falta, así que lo útil es razonar **hacia dónde** se equivoca el coeficiente. Dinámica: «¿Sube o baja?», ocho situaciones donde se apuesta el signo antes de ver la cuenta (3.6).

- **Esfuerzo:** bajo.

### 1.6 Quitar la sensación de que un control más siempre ayuda

Ficha completa de malos controles con dos figuras: una variable que está en el camino, y una que es consecuencia de las dos. El segundo caso toca su trabajo: **analizar solo a quienes contestaron ya es condicionar**. El ejemplo de 3.5 inventa una relación de 18 puntos donde no hay ninguna.

- **Esfuerzo:** bajo o medio.

### 1.7 Decir en la app dónde hay desacuerdo entre expertos

En Likert, en errores robustos y en pesos, las fuentes serias no coinciden. La ficha debería traer una línea fija, «Donde no hay acuerdo», con las dos posturas y qué hacer mientras tanto. Para alguien que piensa en una maestría esto enseña más que una regla.

- **Esfuerzo:** bajo. Es un campo más en la ficha y sirve para toda la app.

## 2. Hallazgos y evidencia

**Cómo leí las fuentes.** Abrí cada página con una herramienta que recorre el texto y devuelve lo que se le pregunta. No tuve el PDF en la mano. En los documentos más largos solo leyó una parte, y lo indico. Las citas entre comillas vienen de esa lectura.

### 2.1 En qué orden lo enseñan los mejores textos

| Texto | Orden | Qué tomar |
|---|---|---|
| [Angrist, curso 14.387 del MIT](https://ocw.mit.edu/courses/14-387-applied-econometrics-mostly-harmless-big-data-fall-2014/6976765df0bbbae3068de684d4e06a9a_MIT14_387F14_Regression.pdf) | Promedio condicional, mejor línea, «anatomía» de la regresión, variable omitida, y después causalidad | La línea se justifica como la mejor aproximación al promedio condicional, aunque este no sea recto |
| [Blackwell, *A User's Guide*](https://mattblackwell.github.io/gov2002-book/linear_model.html) | Promedio condicional, proyección lineal, relación entre ambas, interpretación, residuos, variable omitida | Escrito para posgrado en ciencia política. Es el más cercano a su perfil |
| [Aronow y Miller](https://assets.cambridge.org/97811071/78915/toc/9781107178915_toc.pdf) (solo índice) | Todo el capítulo 2 en la población y recién el 4 en la muestra | Separar «qué busco» de «cómo lo estimo» |
| [Cunningham, *Mixtape*, cap. 2](https://mixtape.scunning.com/02-probability_and_regression) (leído en parte) | Primero mínimos cuadrados, después promedio condicional | Buenas simulaciones. El orden es más algebraico |
| [Ding, *Linear Model and Extensions*](https://arxiv.org/pdf/2401.00649) (índice y primeros capítulos) | Álgebra primero; un capítulo propio para la variable omitida y secciones para pesos de encuesta, ordinal y conglomerados | Referencia para cuando quiera las demostraciones |

**Comprobado:** los dos textos de posgrado social (Angrist y Blackwell) empiezan por el promedio condicional y llegan a la variable omitida enseguida. **Inferido:** es el orden que le conviene a Gonzalo, porque ya explica en su libro el «valor promedio esperado de y dado x» sin ponerle nombre. La primera ficha solo le da el nombre.

### 2.2 Qué quitarle al temario clásico

[Angrist y Pischke (2017)](https://nber.org/system/files/working_papers/w23144/w23144.pdf) revisaron los manuales de econometría de pregrado. Piden enseñar la regresión como herramienta para controlar y no tratar a todas las variables por igual. Sobre las fallas de supuestos y sus arreglos, que ocupan cerca del 18 % de los manuales clásicos, dicen que casi todo puede reemplazarse por «use robust standard errors».

**Matiz importante para él.** Esa frase supone observaciones independientes. En una encuesta por aulas o manzanas no basta con el error robusto común (2.5).

### 2.3 Variable omitida: un caso real con números publicados

La tabla de [las láminas del MIT](https://ocw.mit.edu/courses/14-387-applied-econometrics-mostly-harmless-big-data-fall-2014/6976765df0bbbae3068de684d4e06a9a_MIT14_387F14_Regression.pdf) sigue el coeficiente de un año de educación sobre el logaritmo del salario:

| Qué se controla | Coeficiente |
|---|---|
| Nada | 0.132 |
| Edad | 0.131 |
| También familia, raza y región | 0.114 |
| También un puntaje de aptitud | 0.087 |
| También la ocupación | 0.066 |

La última fila es la trampa: la ocupación es en parte resultado de la educación. El número bajó, pero no mejoró. Es la mejor tabla que encontré para pasar de «variable omitida» a «mal control» sin cambiar de ejemplo. Las dos últimas columnas estaban algo confusas en el texto extraído; **conviene confirmarlas en el libro** (tabla 3.2.1 de *Mostly Harmless Econometrics*).

**En español.** Hay una explicación parecida, con simulación de ocupación como mal control, en [Evaluación de impacto, capítulo 3](https://bookdown.org/victor_morales/ImpactEvaluation/regresión-1.html). No muestra licencia: sirve para leer, no para copiar. [AnalizaR datos políticos](https://github.com/arcruz0/libroadp) tiene capítulos en español de regresión lineal, logística y panel, pensados para ciencia política; vi su repositorio, no los capítulos. La *Introducción a la econometría* de Wooldridge también existe en español.

### 2.4 Controles buenos, malos y neutros

[Cinelli, Forney y Pearl](https://ftp.cs.ucla.edu/pub/stat_ser/r493-reprint.pdf) recorren 18 casos. Lo que conviene llevar a la app:

- **Bueno:** la causa común de x e y.
- **Malo, está en el camino:** controlar una variable que x produce y que a su vez mueve a y borra parte del efecto.
- **Malo, es consecuencia de ambas:** controlarla crea una relación que no existía.
- **Neutro, a veces útil:** algo que solo mueve a y no cambia el coeficiente y puede dar más precisión.
- **Dos reglas populares que fallan:** «mientras más controles, mejor» y «todo lo medido antes es seguro».

[Westreich y Greenland](https://pmc.ncbi.nlm.nih.gov/articles/3626058) agregan la «falacia de la tabla 2»: en una misma regresión, el coeficiente principal puede tener lectura causal y los de los controles no. Leerlos todos igual es un error corriente en informes de encuestas. Da para una ficha breve y para una regla de redacción.

Para un paso más allá, [sensemakr](https://search.r-project.org/CRAN/packages/sensemakr/vignettes/sensemakr.html) responde «¿qué tan fuerte tendría que ser lo que omití para borrar mi resultado?». En su ejemplo de Darfur, algo que explicara el 13.9 % de lo que queda sin explicar tanto en la causa como en el resultado. Ficha breve.

### 2.5 Errores estándar: lo que coincide y lo que no

**Coinciden** en que si las unidades vienen en grupos, el error común puede quedar muy corto. [Cameron y Miller](https://escholarship.org/content/qt1jq5d0pq/qt1jq5d0pq.pdf) dan la aproximación: la varianza se multiplica por 1 + ρx · ρu · (n − 1), donde ρx y ρu dicen cuánto se parecen dentro del grupo la variable explicativa y el error. Es el efecto de diseño del capítulo 2 con un factor más, y **ese puente vale una figura**.

**No coinciden** en cuándo agrupar:

- [Cameron y Miller](https://escholarship.org/content/qt1jq5d0pq/qt1jq5d0pq.pdf) aconsejan ser conservadores y usar grupos grandes.
- [Abadie, Athey, Imbens y Wooldridge](https://economics.mit.edu/sites/default/files/2022-09/cluster-6.pdf) responden que decide el diseño (cómo se sorteó la muestra o cómo se asignó el programa), que la correlación de los residuos no es el criterio y que agrupar de más ensancha los intervalos sin necesidad.
- **Para encuestas por conglomerados ambas posturas llevan a lo mismo:** la muestra se sorteó por aulas o manzanas, así que se agrupa por la unidad que se sorteó primero.

**Pocos grupos.** No hay un corte claro: según el caso, «pocos» va de menos de 20 a menos de 50 (Cameron y Miller). Con 12 colegios, el error agrupado también falla.

**¿Que el error robusto sea distinto al común delata un mal modelo?** King y Roberts dicen que es una señal de alerta. [Aronow](https://www.arxiv.org/pdf/1609.01774) contesta que en mínimos cuadrados no sirve como diagnóstico general, porque nadie supuso que la dispersión fuera pareja. Leí a King y Roberts solo a través de esa respuesta.

### 2.6 Pesos de encuesta en una regresión

[Solon, Haider y Wooldridge](https://www.nber.org/papers/w18859.pdf) piden contestar primero para qué se pondera. Distinguen tres motivos: precisión, muestra que depende del resultado y efectos distintos entre grupos.

- **Para describir a la población, el peso manda.** Su ejemplo: 26 % de pobreza sin ponderar y 12 % ponderado, con un dato oficial de 13 %.
- **Para un coeficiente, depende.** Si la muestra se sesgó solo por variables que ya están en el modelo, y el modelo es correcto, el peso puede sobrar y restar precisión. Si se sesgó según la respuesta, hace falta.
- **El peso no convierte el coeficiente en el efecto promedio de la población.** Es el malentendido más común. En 3.4 hay un caso exacto: efecto promedio 1.4, regresión ponderada 2.0, sin ponderar 2.6.
- **Consejo práctico:** reportar las dos. Una diferencia grande avisa que el modelo o la muestra tienen algo por revisar.

**Otro aviso.** Una regresión con controles da más peso a los casos donde la variable de interés es menos predecible. En un estudio de 114 países, [12 cargaban con el 51 % del resultado](https://blogs.worldbank.org/en/impactevaluations/questioning-external-validity-regression-estimates-why-they-can-be-less-representative-you-think). Tener una muestra representativa no hace representativo al coeficiente.

[Breidt y Opsomer](https://pdf.arxiv.org/pdf/0710.5012) defienden usar el peso, porque el analista casi nunca conoce todo el diseño. Hay pruebas formales para comparar ambas versiones, reunidas en [svytest](https://cran.csiro.au/web/packages/svytest/vignettes/svytest.html). En R, [svyglm](https://search.r-project.org/CRAN/refmans/survey/html/svyglm.html) da siempre errores basados en el diseño y recomienda `quasibinomial()` para respuestas de sí o no.

### 2.7 Respuesta de sí o no

[Mood (2010)](https://academicweb.nd.edu/~rwilliam/ndonly/readings/CDA/BinaryOutcomes/Logistic%20regression%20-%20Why%20we%20cannot%20do%20what%20we%20think%20we%20can%20do.pdf) muestra que la razón de momios cambia al agregar una variable aunque esta no tenga relación con x. Por eso no conviene comparar razones de momios entre modelos ni entre países o años. El efecto en puntos porcentuales casi no se mueve (0.143 y 0.142 en su simulación).

Sobre usar una recta para un sí o no, [Gomila la recomienda para efectos promedio y Gelman prefiere la logística](https://statmodeling.stat.columbia.edu/2020/01/10/linear-or-logistic-regression-with-binary-outcomes/), aunque acepta que la recta suele funcionar para promedios. **Mi propuesta para la ficha:** ajustar la logística y contar el resultado en puntos porcentuales.

### 2.8 Likert

- [Liddell y Kruschke](https://doingbayesiandataanalysis.blogspot.com/2018/09/analyzing-ordinal-data-with-metric.html) (leí el resumen del autor) advierten que promediar una escala ordenada puede inventar diferencias, esconderlas o **invertirlas**. Todos los artículos que revisaron con datos ordinales los trataban como números.
- [Robitzsch](https://www.frontiersin.org/articles/10.3389/feduc.2020.589965/pdf) defiende lo contrario: el modelo ordinal también supone algo que no se ve, y con 3 a 6 categorías tratarlas como números es igual de defendible. Habla sobre todo de análisis factorial.
- [Un tutorial con encuestas](https://arxiv.org/pdf/2306.13538) explica el modelo ordenado como una actitud continua cortada en tramos y aconseja mirar **probabilidades predichas** y no coeficientes.

**Lo que ambas posturas permiten:** mostrar siempre la distribución completa, y usar el modelo ordenado como contraste. Un detalle comprobado con código (3.3): el modelo ordenado común también falla si un grupo responde más disperso que el otro, así que cambiar de modelo no reemplaza mirar las barras.

### 2.9 Multinivel

[Este artículo de *Political Analysis*](https://www.cambridge.org/core/product/8101D49CFD3B129F5753FC878F416980/core-reader) desarma dos creencias: el multinivel no garantiza errores estándar correctos y tampoco controla solo las diferencias entre grupos. El arreglo es sencillo: agregar el promedio de cada variable por grupo.

**Para la app:** presentarlo por lo que hace bien, que es estimar cada aula prestándole información de las demás. Para un solo coeficiente bastan los errores agrupados.

### 2.10 Qué pide una maestría en economía

- El [folleto de la Maestría en Economía PUCP](https://posgrado.pucp.edu.pe/wp-content/uploads/2021/10/Maestria-en-Economia.pdf) (dirección de 2021, puede haber cambiado) pone Econometría Intermedia en el primer ciclo. Desarrollo y Regulación siguen con Econometría Avanzada de corte transversal y panel.
- El [plan de pregrado de abril de 2026](https://facultad-ciencias-sociales.pucp.edu.pe/wp-content/uploads/2026/04/Plan-de-estudios-Economia-vf-08-abril-2026.docx.pdf) muestra qué se da por sabido: mínimos cuadrados, máxima verosimilitud, dispersión desigual, autocorrelación, variables instrumentales y ecuaciones simultáneas. El curso siguiente ve respuestas limitadas, panel e inferencia causal.

**Inferido:** con 8, 16, 9, 10 y las fichas puente llega con buena intuición. Le faltaría práctica con álgebra matricial de la regresión, verosimilitud (capítulo 15) y series de tiempo, que la app no cubre. Conviene decirlo en el plan.

## 3. Fichas y ejemplos listos para usar

### 3.0 Índice propuesto

**Capítulo 8. Regresión: describir y controlar**

| N.º | Ficha | Tipo | Figura | Se apoya en |
|---|---|---|---|---|
| 8.1 | La regresión como promedio condicional | Completa, escrita abajo | Escalera de promedios y su recta | Condicional, covarianza |
| 8.2 | Controlar es comparar residuos | Completa | La nube se encoge hasta quedar centrada | 8.1 |
| 8.3 | Variable omitida | Completa, escrita abajo | «La sombra», 3D | 8.2 |
| 8.4 | Malos controles | Completa | Tres nodos que se conectan, y la puerta de quienes contestan | 8.3, contrafactual |
| 8.5 | Qué coeficiente se puede leer | Breve | Tabla con una sola fila encendida | 8.4 |
| 8.6 | Error robusto | Completa | Abanico de puntos | Error estándar |
| 8.7 | La regresión como proyección | Puente | Vector y plano, 3D | Capítulo 6 |
| 8.8 | La regresión como optimización | Puente | Tazón de errores, 3D | Capítulo 7 |

Interacciones, residuos y categoría de referencia quedan como fichas breves de repaso, porque ya los domina.

**Capítulo 16. Regresión con encuestas**

| N.º | Ficha | Tipo | Figura | Se apoya en |
|---|---|---|---|---|
| 16.1 | Errores por conglomerado | Completa | La Ciudad por manzanas | 8.6, efecto de diseño |
| 16.2 | Pesos en una regresión | Completa | Dos pendientes y una balanza | Pesos (capítulo 2) |
| 16.3 | Sí o no como respuesta | Completa | La curva en S y su escalón en puntos | 8.1 |
| 16.4 | Respuestas ordenadas, tipo Likert | Completa, escrita abajo | Una campana cortada en cinco | 16.3 |
| 16.5 | Multinivel | Completa | Aulas atraídas hacia el promedio | 16.1, correlación intraclase |
| 16.6 | Leer una tabla de regresión publicada | Breve | Tabla con partes que se encienden | Todo lo anterior |

---

### 3.1 Ficha completa: Variable omitida

**Título:** Variable omitida · *omitted variable bias* · símbolo: γδ · capítulo 8, ficha 3

**La idea en una frase.** Si dejas fuera algo que mueve a la vez la causa y el resultado, tu coeficiente se queda también con la parte que no le toca.

**Figura: La sombra.** Los 900 hogares de La Ciudad como puntos blancos en 3D. A lo ancho, años de educación; a lo alto, gasto diario; hacia el fondo, el distrito, del 1 al 4.
- Arranca de frente. Se ve una sola nube y una recta azul: la regresión corta.
- Al girar, la nube se abre en cuatro láminas. En cada una aparece su recta roja, más echada.
- Botón «Ver de frente» y botón «Abrir por distrito». Las flechas del teclado también giran.
- Los dos números siempre visibles: «De frente: 1.90» y «Dentro del mismo distrito: 0.95». Al tocar una lámina, la suya (van de 0.79 a 1.03).

**Una pregunta (modo Estudiar).** En La Ciudad, cada año más de educación viene con 1.90 soles más de gasto. Los distritos con más educación también son los más caros. Si comparas solo hogares del mismo distrito, ¿la diferencia será mayor, menor o igual?
- *Menor:* «Sí, 0.95. La otra mitad venía del distrito.»
- *Igual:* «Sería así si la educación fuera la misma en todos los distritos. Gira la nube y mira.»
- *Mayor:* «Eso pasa cuando lo que falta empuja en sentido contrario. Aquí empuja hacia el mismo lado.»

**Con cuatro casas, a mano.** Dos están en la periferia y dos en el centro.

| Casa | Educación | Centro | Gasto |
|---|---|---|---|
| A | 6 | 0 | 16 |
| B | 10 | 0 | 20 |
| C | 10 | 1 | 28 |
| D | 14 | 1 | 32 |

- Sin mirar la zona, cada año de educación viene con **2** soles más.
- Dentro de una misma zona, de A a B o de C a D, viene con **1**.
- Vivir en el centro agrega **8** soles.
- Por cada año más de educación, la proporción que vive en el centro sube **0.125**.
- 1 + 8 × 0.125 = 2. La cuenta cierra exacta.

**En símbolos.** Corta = larga + γ × δ

- **larga** (β): lo que cambia el gasto con la educación entre hogares de la misma zona. Al tocarla, se encienden las rectas rojas.
- **γ** (gamma): lo que agrega la variable que falta. Se enciende el salto vertical entre láminas.
- **δ** (delta): cuánto cambia la variable que falta cuando x sube en uno. Se enciende el corrimiento horizontal entre láminas.
- Si γ es 0 o δ es 0, no hay sesgo.

| | Lo que falta va con más x (δ > 0) | Lo que falta va con menos x (δ < 0) |
|---|---|---|
| **Aumenta y (γ > 0)** | El coeficiente sale más alto | Sale más bajo |
| **Reduce y (γ < 0)** | Sale más bajo | Sale más alto |

**Cuándo vale.** La igualdad es aritmética: se cumple siempre en mínimos cuadrados, con las mismas personas en las dos regresiones. Que la versión larga sea *el efecto* es otra cosa: haría falta que no quede fuera nada más que importe y que lo agregado no sea un mal control. Con varias variables omitidas, los signos pueden cancelarse. Y **entrevistar a más gente no lo arregla**: con 400 hogares el 1.90 sale más preciso, no más correcto.

**En tus encuestas.** Encuentras que quienes ven noticias confían más en la municipalidad. ¿Qué falta? Tal vez el interés en la política: va con ver más noticias y podría ir con confiar más o con confiar menos. Escribe los dos signos antes de abrir los datos. Si no puedes decidirlos, dilo así en el informe: «la relación es descriptiva».

**El mismo cálculo en R**

```r
casas <- data.frame(
  gasto  = c(16, 20, 28, 32),
  educ   = c(6, 10, 10, 14),
  centro = c(0, 0, 1, 1)
)

corta <- coef(lm(gasto ~ educ, casas))["educ"]
larga <- coef(lm(gasto ~ educ + centro, casas))
delta <- coef(lm(centro ~ educ, casas))["educ"]

corta                                    # 2
larga["educ"] + larga["centro"] * delta  # 1 + 8 * 0.125 = 2
```

**Ejercicios moviendo la figura**
1. Mueve las casas hacia los lados hasta que las dos rectas coincidan. *Solución posible: educación 8, 12, 8 y 12. Hay la misma educación en las dos zonas, δ = 0 y ambas dan 1.*
2. Consigue que la recta corta baje mientras las largas suben. *Pista: que la zona cara tenga menos educación.*
3. En La Ciudad, saca muestras de 100 y de 400 y compara cuánto baila la recta corta y dónde se centra. *En 3000 muestras se centró en 1.91 con ambos tamaños; su error típico bajó de 0.13 a 0.05.*

**Ejercicios de cálculo** (los números cambian con la regla corta = larga + γδ)
1. Larga 3, γ = 4, δ = 0.5. ¿Corta? *5*
2. Corta 0.10, larga 0.25, δ = 0.3. ¿γ? *−0.5*
3. γ > 0 y la variable omitida va con menos x. ¿El coeficiente corto exagera o se queda corto? *Se queda corto, si la larga es positiva.*

**Antes y después.** Se apoya en covarianza, promedio condicional y control por residuos. Abre la puerta a malos controles, efectos fijos y variables instrumentales.

**Dónde leerlo.** Angrist y Pischke, *Mastering 'Metrics*, capítulo 2. Blackwell, *A User's Guide*, sección 6.6. Para la demostración, Ding, capítulo 9.

**Datos para la figura.** `GAS` es el de la maqueta, sin cambios (promedio 21.6). La educación es nueva: `4 + 2.2 × distrito + 0.30 × e + 2.2 × normal`, redondeada entre 0 y 18, donde `e` es la parte del gasto propia del hogar, y con semilla 88. Con distrito como número del 1 al 4: corta 1.904, larga 0.953, γ 4.401, δ 0.216. Con distrito como categoría la larga es 0.950.

---

### 3.2 Ficha completa: La regresión como promedio condicional

**Título:** Regresión como promedio condicional · *conditional expectation function* · símbolo: E[Y | X] · capítulo 8, ficha 1

**La idea en una frase.** Para cada valor de x hay un promedio de y; la regresión es la recta que mejor sigue esos promedios.

**Figura: La escalera.** Los hogares de La Ciudad en columnas según sus años de educación. En cada columna, un punto rojo grande: el promedio de ese grupo. La recta azul pasa entre los puntos rojos.
- Botón «Borrar los hogares»: desaparecen los 900 y quedan 19 promedios, cada uno con el tamaño de su grupo. La recta no se mueve.
- Botón «Todos los grupos pesan igual»: la recta sí se mueve, de 1.90 a 1.78.

**Una pregunta (modo Estudiar).** Borras los 900 hogares y te quedas solo con el promedio de cada nivel educativo y cuántos hogares tiene. ¿Puedes recuperar la misma recta?
- *Sí, exacta:* «Sí. La recta solo necesita los promedios y el tamaño de cada grupo.»
- *Solo una parecida:* «Es la misma, siempre que cada promedio pese según sus hogares.»
- *No:* «Prueba a borrarlos. La recta no se entera.»

**En símbolos.** Y = E[Y | X] + e

- **E[Y | X]:** el promedio de y entre quienes comparten ese x. Se encienden los puntos rojos.
- **e:** lo que cada hogar se aparta del promedio de su grupo. Se encienden las distancias. Dentro de cada grupo suma cero.
- La pendiente de la recta es Cov(X, Y) ÷ Var(X).

**Cuándo vale.** El promedio condicional existe tenga la forma que tenga. Si es una recta, la regresión lo da exacto; si es curvo, da la mejor aproximación recta, y «mejor» depende de dónde hay más gente. Nada de esto habla de causas.

**El error no es un supuesto escondido.** Ese *e* es, por construcción, la distancia al promedio de tu grupo. Suponer que además no guarda relación con la causa que te interesa es otro paso, y ahí empieza la econometría.

**En tus encuestas.** Una tabla de confianza promedio por nivel educativo ya es un promedio condicional. La regresión la resume en un número y permite agregar otras variables. Antes de reportar la pendiente, dibuja la tabla: si sube y luego baja, un solo número la cuenta mal.

**El mismo cálculo en R**

```r
d <- data.frame(
  educ  = c(6, 6, 10, 10, 10, 14),
  gasto = c(14, 18, 18, 22, 26, 31)
)

coef(lm(gasto ~ educ, d))                    # con todos los hogares

g   <- aggregate(gasto ~ educ, d, mean)      # solo los promedios
g$n <- as.vector(table(d$educ))
coef(lm(gasto ~ educ, g, weights = n))       # la misma recta
```

**Ejercicios moviendo la figura**
1. Mueve un solo grupo hasta que la recta quede horizontal.
2. Dale forma de U a los promedios. ¿Qué pendiente sale? *Cerca de cero si la U es simétrica y los grupos se reparten igual, aunque la relación sea fuerte.*
3. Cambia el tamaño de los grupos sin tocar los promedios. ¿Cuándo no cambia la recta? *Cuando los promedios ya están en línea.*

**Ejercicios de cálculo**
1. Los promedios de tres grupos de igual tamaño, con x = 0, 1 y 2, son 10, 12 y 20. ¿Pendiente? *5*
2. Cov(X, Y) = 12 y Var(X) = 6. ¿Pendiente? *2*
3. Dos hogares con x = 1 gastan 8 y 14. ¿Cuánto vale e para cada uno? *−3 y 3*

**Antes y después.** Se apoya en probabilidad condicional, esperanza y covarianza. Abre la puerta a control por residuos, variable omitida y respuesta de sí o no.

**Dónde leerlo.** Blackwell, secciones 6.1 a 6.3. Láminas de Angrist, 4 a 9, que hacen la misma prueba con salarios: 409 435 personas y 21 promedios dan la misma pendiente, 0.0674.

---

### 3.3 Ficha completa: Respuestas ordenadas, tipo Likert

**Título:** Respuestas ordenadas · *ordinal regression, ordered logit* · símbolo: P(Y ≤ k) · capítulo 16, ficha 4

**La idea en una frase.** Las opciones van en orden, pero nadie sabe si la distancia entre «en desacuerdo» y «neutral» es igual a la que hay entre «de acuerdo» y «muy de acuerdo».

**Figura: Cinco cortes.** Una campana representa la actitud, que no se ve. Cuatro líneas la cortan en cinco tramos y debajo salen cinco barras con el porcentaje de cada respuesta.
- Arrastrar la campana mueve a la gente entre opciones.
- Arrastrar un corte cambia las barras sin que nadie haya cambiado de actitud.
- Un control abre o cierra la campana.
- Al lado, siempre a la vista, el promedio de 1 a 5.

**Una pregunta (modo Estudiar).** En dos distritos el promedio de confianza es 3.0 de 5. ¿Opinan parecido?

| | 1 | 2 | 3 | 4 | 5 | Promedio | Confían (4 y 5) |
|---|---|---|---|---|---|---|---|
| Distrito 1 | 10 | 20 | 40 | 20 | 10 | 3.0 | 30 % |
| Distrito 2 | 40 | 5 | 10 | 5 | 40 | 3.0 | 45 % |

- *No se sabe:* «Eso. El primero es tibio y el segundo está partido en dos. El promedio no los distingue.»
- *Sí:* «Mira las barras: en el segundo casi nadie está en el medio.»

**En símbolos.** logit P(Y ≤ k) = θk − βx

- **θk:** los cortes. Se encienden las líneas.
- **β:** cuánto corre la campana al cambiar x. Un β positivo empuja hacia las respuestas altas.
- Los cortes son iguales para todos los grupos; solo se mueve la campana. Ese supuesto se llama momios proporcionales.

**Con números.** Con cortes en −1.5, −0.4, 0.6 y 2, y β = 0.8:

| | 1 | 2 | 3 | 4 | 5 | Confían (4 y 5) |
|---|---|---|---|---|---|---|
| x = 0 | 18.2 % | 21.9 % | 24.4 % | 23.5 % | 11.9 % | 35 % |
| x = 1 | 9.1 % | 14.0 % | 21.9 % | 31.8 % | 23.1 % | 55 % |

En el informe no va «β = 0.8». Va «la confianza sube de 35 a 55 de cada 100».

**Cuándo vale.** Cuando tiene sentido pensar en una actitud que va de menos a más y los grupos usan la escala de la misma manera. «No sabe» no es un punto de la escala: va aparte.

**Donde no hay acuerdo.** Liddell y Kruschke piden no promediar nunca una escala ordenada. Robitzsch responde que con pocas categorías sigue siendo defendible. Mientras tanto: muestra la distribución, reporta el porcentaje que eligió 4 o 5 y comprueba que el promedio y el modelo ordenado cuenten la misma historia.

**Cuando el promedio se da vuelta.** Grupo A: actitud media 4.2, muy pareja (desviación 0.6). Grupo B: actitud media 4.6, muy dispersa (desviación 2). B está más alto, pero al pasar a cinco opciones el promedio de A sale 4.18 y el de B 4.02. A la vez, «muy de acuerdo» es 31 % en A y 52 % en B. El modelo ordenado con la misma dispersión para ambos no ve diferencia: da 0.00 cuando la real es 0.67, medida en desviaciones de A. Al permitir que cada grupo tenga la suya, da 0.67. Por eso las barras van primero.

**El mismo cálculo en R**

```r
library(MASS)
library(survey)
set.seed(7)

aula <- rep(1:60, each = 20)
x    <- rbinom(1200, 1, 0.5)
act  <- 0.8 * x + rep(rnorm(60, 0, 0.5), each = 20) + rlogis(1200)
conf <- cut(act, c(-Inf, -1.5, -0.4, 0.6, 2, Inf), labels = 1:5)
d    <- data.frame(conf, x, aula, peso = 1)

prop.table(table(d$x, d$conf), 1)            # primero, las barras

m1 <- polr(conf ~ x, data = d, Hess = TRUE)  # sin diseño
dis <- svydesign(ids = ~aula, weights = ~peso, data = d)
m2 <- svyolr(conf ~ x, dis)                  # con aulas y pesos

round(predict(m2, data.frame(x = 0:1), type = "probs"), 2)
```

**Ejercicios moviendo la figura**
1. Deja el promedio en 3 y logra que casi nadie responda 3. *Se logra abriendo mucho la campana.*
2. Mueve solo el último corte hasta duplicar «muy de acuerdo». ¿Cambió la actitud de alguien? *No.*
3. Con la campana muy a la derecha, sube la actitud un poco más. ¿Cuánto cambia el promedio? *Casi nada: choca con el techo de la escala.*

**Ejercicios de cálculo**
1. 10, 20, 40, 20 y 10 %. ¿Promedio y porcentaje de 4 y 5? *3.0 y 30 %*
2. β = 0.8. ¿Por cuánto se multiplican los momios de responder más alto? *exp(0.8) = 2.23*
3. P(Y ≤ 3) = 0.65. ¿Porcentaje de 4 y 5? *35 %*

**Antes y después.** Se apoya en la normal, en respuesta de sí o no y en pesos. Abre la puerta a escalas, análisis factorial y multinivel ordenado.

**Dónde leerlo.** [Introducción a los modelos ordenados con encuestas](https://arxiv.org/pdf/2306.13538). Ding, capítulo 21. Ayuda de [svyolr](https://search.r-project.org/CRAN/refmans/survey/html/svyolr.html).

---

### 3.4 Números exactos para las otras fichas

**8.2 Controlar es comparar residuos.** Las cuatro casas de 3.1. Resta a cada una el promedio de su zona: educación −2, 2, −2, 2 y gasto −2, 2, −2, 2. La pendiente entre esos restos es 1, igual que en la regresión larga. La figura junta las dos zonas hasta que comparten centro. Hay un [laboratorio en línea](https://carlos-mendez.rbind.io/post/r_fwlplot/web_app/) que anima lo mismo; conviene mirarlo antes de diseñar la nuestra. No muestra licencia.

**8.6 Error robusto.** 400 personas, 40 de ellas en un grupo tres veces más disperso, sin ninguna diferencia real. En 5000 simulaciones el error común fue 0.22 cuando el verdadero era 0.48, y anunció diferencias falsas el **35 %** de las veces. El robusto dio 0.47 y falló el 6 %.

**8.7 y 8.8 Tres datos, tres miradas.** x = 0, 1, 2; y = 1, 2, 6.
- Recta: 0.5 + 2.5x. Ajustados 0.5, 3 y 5.5. Residuos 0.5, −1 y 0.5.
- Proyección: el residuo es perpendicular a (1, 1, 1) y a (0, 1, 2). Por Pitágoras, 14 = 12.5 + 1.5, y R² = 0.89.
- Tazón: la suma de errores al cuadrado tiene su fondo en (0.5, 2.5) y vale 1.5. Si dos variables casi se repiten, el tazón se vuelve un canal largo y el fondo queda mal definido: así se ve la colinealidad.

**16.1 Conglomerados.** 40 aulas de 25 alumnos, un programa asignado por aula y sin ningún efecto. 5000 simulaciones:

| Parecido dentro del aula | La varianza se multiplica por | Falsas alarmas, error común | Falsas alarmas, por aula |
|---|---|---|---|
| 0 | 1 | 5 % | 5 % |
| 0.05 | 2.2 | 18 % | 5 % |
| 0.20 | 5.8 | 41 % | 5 % |

El error robusto común, sin agrupar, falló igual que el clásico. Es el mensaje de la ficha.

**16.2 Pesos.** Norte: 800 hogares, efecto 1, varianza de x igual a 1. Sur: 200 hogares, efecto 3, varianza de x igual a 4. La muestra toma 50 de cada lado.

| Qué se calcula | Resultado |
|---|---|
| Efecto promedio de los 1000 hogares | 1.4 |
| Regresión con todos los hogares, o con la muestra ponderada | 2.0 |
| Regresión con la muestra sin ponderar | 2.6 |

El peso recupera lo que daría un censo, no el efecto promedio. Para el 1.4 hay que dejar que el efecto varíe por zona y promediar.

**16.3 Sí o no.** Votan 10 de cada 100 sin x y 50 con x en un grupo; 50 y 90 en el otro, los dos del mismo tamaño y con x repartida igual. En puntos, el efecto es 40 en cada grupo y 40 en el total. La razón de momios es 9 en cada grupo y **5.4** en el total. No falta ninguna variable: esa medida es así.

**16.5 Multinivel.** Con correlación intraclase de 0.10, un aula con promedio 80 frente a un general de 60 se estima en **67.1** si tiene 5 alumnos y en **74.7** si tiene 25. Mientras menos datos propios, más se acerca al conjunto.

### 3.5 Malos controles: el ejemplo de quienes contestan

De 400 personas, el interés en la política y la confianza no tienen ninguna relación: 100 en cada combinación. Pero contesta el 20 % de quienes no tienen ni interés ni confianza, el 60 % de quienes tienen solo una de las dos y el 80 % de quienes tienen ambas.

Entre los que contestaron, confía el **75 %** de los no interesados y el **57 %** de los interesados. Aparecen 18 puntos de diferencia que en la población no existen. La figura es una puerta que deja pasar puntos: al abrirla del todo, la diferencia desaparece.

Las tasas son inventadas. La lección es que la falta de respuesta también es un control que nadie decidió poner. Une esta ficha con el capítulo 13.

### 3.6 Dinámica «¿Sube o baja?»

Se muestra una regresión corta y lo que falta. Se apuesta el signo del sesgo y luego se responde por qué lado viene. Al fallar, dice cuál de los dos signos se leyó mal.

| Relación observada | Lo que falta | Respuesta esperada |
|---|---|---|
| Educación y gasto | Distrito caro, con más educación | Sube: exagera |
| Bomberos enviados y daño del incendio | Tamaño del incendio | Sube: parece que los bomberos causan daño |
| Asistir a reforzamiento y nota | Nota previa baja, que lleva a reforzamiento | Baja: se queda corto o se da vuelta |
| Policías por distrito y delitos | Delincuencia previa | Sube: parece que la policía trae delitos |
| Horas de estudio y nota | Dificultad del curso, que obliga a estudiar más | Baja: se queda corto |
| Ver noticias y confianza | Interés político, de signo dudoso | No se puede decidir |
| Efecto de un programa sorteado | Educación previa | Ninguno en promedio |
| Educación y salario | Ocupación actual | Pregunta trampa: es un mal control |

**Resultado que guarda:** no un puntaje, sino qué signo se confunde más, el de «lo que falta y x» o el de «lo que falta e y». Con eso ofrece la ficha que toca.

### 3.7 Prueba de entrada del capítulo 8

1. **Tienes el gasto promedio de cada nivel educativo y cuántos hogares hay en cada uno. ¿Alcanza para la recta?** *Sí, la misma.* Si falla: 8.1.
2. **Agregas distrito y el coeficiente de educación baja a la mitad. ¿Qué cambió?** *Ahora comparas hogares del mismo distrito.* Distractor: «la primera estaba mal calculada». Si falla: 8.2.
3. **Lo que omites va con más x y reduce y. ¿Tu coeficiente sale más alto o más bajo?** *Más bajo.* Si falla: 8.3.
4. **Quieres el efecto total de estudiar sobre el salario. ¿Controlas la ocupación actual?** *No: es una de las vías por las que estudiar cambia el salario.* Si falla: 8.4.
5. **La dispersión es muy distinta entre grupos. ¿Qué se arruina?** *El error estándar, no el coeficiente.* Si falla: 8.6.

### 3.8 Cómo llega esto al índice de la app

Términos por agregar al buscador: promedio condicional (*conditional expectation*, E[Y|X]), residuo (*residual*), control (*control variable*), mal control (*bad control*), colisionador (*collider*), mediador (*mediator*), error robusto (*robust standard error*, HC), razón de momios (*odds ratio*), efecto marginal promedio (*average marginal effect*), respuesta ordenada (*ordered logit*), multinivel (*multilevel model*), encogimiento (*shrinkage*), colinealidad (*collinearity*).

En la tabla de Lohr, el capítulo 11 debería abrir **8 y 16** en lugar de 8 y 13. Según su [resumen](https://www.taylorfrancis.com/chapters/mono/10.1201/9780429298899-11/regression-complex-survey-data-sharon-lohr), trata regresión lineal y logística con encuestas, comparación de subgrupos y calibración.

## 4. Lo que conviene descartar

- **Empezar por los supuestos clásicos en lista.** Es el orden de muchos manuales y el que peor se conecta con lo que él ya sabe.
- **Un recorrido de pruebas de supuestos** (heterocedasticidad, normalidad, autocorrelación). Basta el error robusto o el de conglomerado, con una nota para la maestría.
- **La normalidad de los residuos como requisito.** Con muestras de encuesta importa poco para el coeficiente.
- **Los 18 grafos de controles.** Bastan cuatro: causa común, mediador, consecuencia común y variable neutra.
- **Elegir controles por valor p o por R².** Ninguno distingue un buen control de uno malo.
- **Multinivel como respuesta automática a datos agrupados.** Va último y por lo que hace bien.
- **Series de tiempo, mínimos cuadrados generalizados y ecuaciones simultáneas.** Son para la maestría. Decir que no están y dónde leerlas.
- **Copiar texto o figuras de los libros en línea.** *Regression and Other Stories* [permite solo uso personal](https://avehtari.github.io/ROS-Examples) y prohíbe obras derivadas. En los demás no encontré licencia en la página leída.

## 5. Lo que no pude leer o comprobar

- **Lectura indirecta.** Las fuentes largas las leí a través de una herramienta que resume. De Ding y de Cunningham solo una parte; de Aronow y Miller, el índice; de Cameron y Miller, casi todo.
- **No abrí** *Mostly Harmless Econometrics*, *Mastering 'Metrics*, Wooldridge ni Lohr: son de pago. Las referencias a capítulos de *Mastering 'Metrics* y Lohr salen del plan o de sus resúmenes. Hay que confirmarlas con el libro.
- **La tabla de educación y salario** (2.3) necesita confirmarse en el libro.
- **El artículo de Lumley y Scott** sobre regresión con encuestas me bloqueó el paso. Es la lectura que más falta para 16.2.
- **Un tutorial de Bürkner y Vuorre** sobre respuestas ordenadas tampoco abrió. Usé otro.
- **La demostración de variable omitida en 3D de Wolfram** existe, pero no cargó. No sé si se parece a «La sombra».
- **Admisión a la Maestría en Economía PUCP:** no encontré el temario de una prueba. Las [preguntas frecuentes de 2026](https://posgrado.pucp.edu.pe/wp-content/uploads/2026/05/PREGUNTAS-FRECUENTES-2026-2.pdf) solo dicen que algunos programas toman un examen específico.
- **Las figuras no están construidas.** Los números sí están comprobados con R y Python, y los bloques de R de las tres fichas corren tal como están escritos.

**Lo que le toca decidir a Gonzalo**
1. ¿Dos capítulos de regresión, o uno solo más largo? Recomiendo dos.
2. ¿Regresión antes que matrices? Recomiendo que sí.
3. De lo que usa en el trabajo, ¿qué va primero en el 16: Likert, pesos o conglomerados? Yo empezaría por Likert, porque está en casi todo cuestionario.
