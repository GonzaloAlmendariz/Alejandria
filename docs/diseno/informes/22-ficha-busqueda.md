# 22. Ficha, búsqueda e índice

Informe para la propuesta de Alejandría, 22 de diciembre de 2026 (hora de Lima). Parte del plan y del código de la maqueta vigentes.

**En una frase:** la ficha tiene que abrir con la respuesta, el buscador tiene que entender cómo pregunta Gonzalo y no solo cómo se llama el concepto, y consultar debe quedar separado de estudiar.

Contenido: 1. Cambios · 2. Hallazgos · 3. Listo para usar (ficha, búsqueda, índice, recorridos, pantallas, ficha armada, datos) · 4. Qué descartar · 5. Lo pendiente

---

## 1. Lo que cambiaría en la propuesta

Ordenado por impacto.

### 1. Un buscador que entienda sinónimos, erratas y preguntas de trabajo
**Cambio:** reemplazar el filtro actual, que busca el texto exacto, por un buscador con cuatro pasos: símbolo, nombre o sinónimo, texto con tolerancia, y preguntas de trabajo. Cada concepto declara sus sinónimos y de una a tres preguntas escritas como las diría él. Los resultados muestran la respuesta en una línea, no solo el título.
**Por qué:** lo probé en código con 51 conceptos. De 77 consultas, el filtro de la maqueta puso primero lo correcto en 23 y el propuesto en 73. «Desviación típica», «factor de expansión» o «cuántas personas tengo que entrevistar» hoy no encuentran nada. Con otras 24 consultas, escritas después y sin ajustar nada, el propuesto acertó 12 al primer intento y 19 entre los tres primeros; el actual, ninguna.
**Dónde:** portada, índice y una tecla que lo abre desde cualquier pantalla.
**Esfuerzo:** medio. El motor es chico; lo que toma tiempo es escribir sinónimos y preguntas, y eso se hace junto con cada ficha.

### 2. La ficha abre con la respuesta y la calculadora
**Cambio:** nuevo orden para consultar: respuesta, calculadora con sus números, cuándo no vale, código en R, frase para el informe, conexiones y dónde leerlo. La figura queda al lado, visible, y «Piénsalo antes de verlo» pasa solo al modo Estudiar.
**Por qué:** en la maqueta, quien consulta se encuentra una pregunta de examen entre la fórmula y las condiciones. Además faltan tres cosas que se necesitan en el trabajo: poner los números propios, saber con qué se confunde el concepto y tener una frase lista para escribir.
**Dónde:** plantilla de ficha; se estrena en error estándar.
**Esfuerzo:** medio.

### 3. Un tipo de página nuevo: la guía de trabajo
**Cambio:** además de capítulos y fichas, unas ocho guías cortas de tres a cinco pasos, como «Decidir cuántos alumnos por aula» o «Mi muestra salió descuadrada». Cada paso abre la ficha que lo explica. La lista está en 3.4.
**Por qué:** una duda de trabajo casi nunca es un concepto suelto. «¿Cuánta gente encuesto?» pasa por margen, tamaño, efecto de diseño y falta de respuesta. Hoy tendría que saber de antemano qué cuatro fichas abrir.
**Dónde:** resultados del buscador y primera vista del índice.
**Esfuerzo:** medio. Las dos primeras bastan para la primera versión.

### 4. Definición en el mismo lugar, sin salir de la página
**Cambio:** al tocar un término o un símbolo dentro de un texto, se abre una vista breve con la idea en una frase, la fórmula y un botón para ir a la ficha. Los términos se distinguen con fondo gris suave, no con aspecto de enlace.
**Por qué:** en un estudio con 27 investigadores, tener las definiciones a mano ahorró unos 45 segundos por pregunta frente a un PDF común, y bastó con recorrer menos del documento.
**Dónde:** toda la app.
**Esfuerzo:** medio.

### 5. Un índice con cuatro entradas y ningún callejón
**Cambio:** el índice se abre por «Qué quiero hacer», y ofrece también A a Z, símbolos y libro. En A a Z entran los sinónimos como remisión: «Afijación: ver Reparto de la muestra». Todo concepto abre algo, aunque solo tenga su definición.
**Por qué:** en la maqueta, la mayoría de los conceptos del índice no abre nada. Y el orden alfabético solo ayuda a quien ya sabe el nombre.
**Esfuerzo:** bajo para A a Z y símbolos; medio para «Qué quiero hacer», que depende de las guías.

### 6. Símbolos con todos sus significados
**Cambio:** una tabla de símbolos donde S y s son distintos, y ρ, π, p, β o e muestran todos los usos que tienen en la app, con su capítulo.
**Por qué:** en ese mismo estudio, la lista incompleta de significados de un símbolo llevó a responder mal. Mostrar uno solo engaña más que no mostrar nada.
**Esfuerzo:** bajo.

### 7. Que las búsquedas fallidas enseñen al buscador
**Cambio:** cuando algo no aparece, la app guarda la frase. En Ajustes, Gonzalo ve la lista y asigna cada una a un concepto con un toque; desde ahí se encuentra. Las que no calzan con nada quedan como pedidos de fichas nuevas.
**Por qué:** es una sola persona. Sus propias palabras valen más que cualquier diccionario, y la lista le dice qué ficha escribir después.
**Esfuerzo:** bajo.

### 8. Notas propias de tres clases
**Cambio:** «Duda», «Ejemplo mío» y «Corrección», pegadas a un párrafo o a la ficha entera. Entran en la búsqueda. Las dudas abiertas reaparecen al sentarse a estudiar.
**Por qué:** un resaltado solo dice poco cuando vuelves. En un estudio de lecturas en papel, 82 % de las marcas no tenían ninguna palabra.
**Esfuerzo:** medio; puede ir en la segunda versión.

### 9. Direcciones que no cambian
**Cambio:** cada ficha tiene un identificador fijo, sin número de capítulo: `efecto-diseno`, no `2-5`.
**Por qué:** otros informes ya proponen mover fichas entre capítulos. Con el número en la dirección, cada cambio rompe notas, avance y conexiones.
**Esfuerzo:** bajo, si se decide antes de escribir la primera ficha.

---

## 2. Hallazgos y evidencia

### 2.1 Comprobado en las fuentes

**Consultar y estudiar son necesidades distintas.** [Diátaxis](https://www.diataxis.fr/map/), un marco para organizar documentación, separa cuatro tipos de contenido según dos preguntas: si sirve para actuar o para entender, y si es para aprender o para aplicar. Advierte que los tipos vecinos tienden a mezclarse y que, al mezclarse, ninguno cumple bien. La app ya tiene tres: capítulo, ficha y laboratorio. Le falta el que guía una tarea.

**Las obras de referencia usan una plantilla fija.** [MDN](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Page_structures/Page_types), la referencia de quienes programan para la web, tiene una plantilla por tipo de página y distingue referencia, guía y navegación. Su regla para el glosario sirve aquí: si una definición pasa de una pantalla, se convierte en otra cosa. [UpToDate](https://www.wolterskluwer.com/en/solutions/uptodate/resources/user-academy/navigate-a-topic), que los médicos consultan mientras atienden, pone «Resumen y recomendaciones» al inicio y al final del índice de cada tema.

**Quien consulta en el trabajo tiene uno o dos minutos.** El mejor paralelo que encontré es la medicina. En [103 médicos de familia](https://pmc.ncbi.nlm.nih.gov/articles/PMC28191), el tiempo medio por duda fue de 118 segundos y la mitad se resolvió en 60 o menos. El 64 % de las 1101 dudas ni siquiera se persiguió. También se repetían: tres preguntas tipo sumaban 24 % del total.

**Definir en el lugar ahorra tiempo.** [ScholarPhi](https://arxiv.org/pdf/2009.14237.pdf) agregó definiciones al tocar un término o un símbolo dentro de artículos científicos. Las respuestas llegaron unos 45 segundos antes que con un lector común, sin diferencia de aciertos. Lo que más se abrió fueron las definiciones de símbolos y de términos; el glosario puesto al inicio casi no se usó (6 de 27 personas le dedicaron 10 segundos o más). Un símbolo con varios significados y una lista incompleta llevó a errores. Fue un solo artículo y tres preguntas.

**Las vistas previas no estorban.** [Wikipedia](https://www.mediawiki.org/wiki/Page_Previews/2016_A/B_Tests) las probó en tres idiomas: alrededor de una vista cada tres páginas, casi nadie las apagó (cerca de 0.02 %) y la cantidad de páginas leídas no bajó.

**Los rótulos internos ayudan a acertar, no a ir más rápido.** En [124 estudiantes](https://core.ac.uk/download/228142591.pdf), poner un rótulo corto junto a cada acepción del diccionario subió los aciertos de 0.79 a 0.82. La mejora de tiempo (de 23.2 a 19.8 segundos) no fue significativa, y un menú arriba tampoco ayudó. Una [revisión de estudios](https://czasopisma.uwm.edu.pl/index.php/an/article/download/926/795/1405) llega a un resultado mixto. Por eso propongo rótulos claros en cada sección y no un menú interno en la ficha.

**Lo que suele fallar en un buscador es justo lo que él va a escribir.** En su revisión de tiendas en línea, [Baymard](https://baymard.com/research-articles/ecommerce-search-query-types) encontró problemas con abreviaturas y símbolos en 54 % de los sitios, con búsquedas por uso en 43 % y por síntoma en 37 %. No son sitios de estudio, pero el paralelo es directo: «deff», «encuestar colegios», «me salieron pocas mujeres».

**Cuando no hay resultados, decirlo claro y ofrecer salida.** [Nielsen Norman Group](https://www.nngroup.com/articles/search-no-results-serp/) recomienda un mensaje visible, conservar lo escrito para corregirlo, sugerir alternativas y no hacer bromas.

**El español de la estadística tiene varios nombres para lo mismo.** Una [reseña terminológica](https://revistas.ucm.es/index.php/NOMA/article/download/37923/36688/42965) registra desviación típica, desviación estándar y desvío estándar. La [ficha técnica de la ENAHO 2024](https://proyectos.inei.gob.pe/iinei/srienaho/Descarga/DocumentosMetodologicos/2024-63/01_Ficha_Tecnica.pdf) habla de UPM, factor de expansión y niveles de inferencia. El [manual de muestreo de la ONU](https://unstats.un.org/unsd/publication/seriesf/seriesf_98s.pdf) dice «efecto del diseño» y usa δ para la correlación intraclase, no ρ.

**Recortar las palabras a su raíz ayuda a veces.** En las [pruebas en español](https://core.ac.uk/download/29018088.pdf) de dos años consecutivos, mejoró los resultados el primero y los empeoró el segundo, y el autor no pudo explicar por qué. Con fichas cortas, los sinónimos escritos a mano son más confiables. El algoritmo [Snowball](https://snowballstem.org/algorithms/spanish/stemmer.html) para español ya contempla acentos omitidos, por si más adelante hace falta.

**Hay motor para esto dentro del navegador.** [MiniSearch](https://cdn.jsdelivr.net/npm/minisearch@7.2.0/src/MiniSearch.ts) trae tolerancia a erratas, búsqueda por comienzo de palabra y pesos por campo. Tiene licencia MIT y no depende de otras piezas. Los sinónimos se agregan como un campo más.

**Buscar por fórmula es posible.** [Approach0](https://www.cs.rit.edu/~dprl/assets/files/Approach0_ECIR2019.pdf) convierte cada fórmula en un árbol y compara sus ramas, en una colección de más de 590 000 expresiones. La [biblioteca de funciones del NIST](https://dlmf.nist.gov/help/search) acepta fórmulas escritas de manera informal y relaja la búsqueda si no halla nada.

**Un identificador fijo permite reordenar sin romper.** El [Stacks Project](https://stacks.math.columbia.edu/tags), una obra de matemática en línea, da a cada resultado un código que nunca cambia aunque el texto se mueva de lugar.

**Las conexiones funcionan mejor en ambos sentidos.** [Gwern.net](https://gwern.net/design) muestra en cada página desde dónde la enlazan, y en qué parte exacta.

**Una marca sin palabras se aprovecha poco.** [Marshall y Brush](https://microsoft.com/en-us/research/wp-content/uploads/2004/06/p112-marshall.pdf) revisaron 1535 anotaciones personales: 82.2 % eran solo subrayados, círculos o barras. Las que tenían marca y texto fueron las que más se retomaron al compartir (60.9 %).

### 2.2 Comprobado con código

Probé dos buscadores sobre los mismos 51 conceptos: la mayoría de los del índice de la maqueta, más otros como tamaño de muestra, margen de error y valor p.

| Tipo de consulta | Cuántas | Maqueta: correcto primero | Propuesta: correcto primero | Propuesta: entre los tres primeros |
|---|---|---|---|---|
| Nombre en español | 10 | 8 | 10 | 10 |
| Término en inglés | 10 | 6 | 10 | 10 |
| Símbolo | 14 | 8 | 14 | 14 |
| Sinónimo o variante | 13 | 1 | 13 | 13 |
| Con errata | 10 | 0 | 8 | 9 |
| Pregunta de trabajo | 20 | 0 | 18 | 19 |
| **Total** | **77** | **23** | **73** | **75** |
| Segunda tanda, sin ajustar | 24 | 0 | 12 | 19 |

- **Cómo leerlo:** escribí yo tanto las consultas como los sinónimos, así que la primera tanda sale demasiado bien. La segunda es más realista: al preguntar con otras palabras, acierta a la primera la mitad de las veces y deja la respuesta entre las tres primeras en 8 de cada 10. Por eso la app debe mostrar tres resultados y no saltar sola al primero.
- **Qué aporta cada pieza:** en la segunda tanda, entre los tres primeros aparecen 19 con todo, 17 sin las preguntas, 12 sin los sinónimos y 10 sin ninguno. Los sinónimos son lo primero que hay que escribir.
- **Temas que no existen:** de 11 consultas sin ficha, siete dieron cero resultados. Las otras cuatro devolvieron algo parecido pero equivocado: «muestreo sistemático» trae muestreo bietápico. Ahí conviene decir «No hay una ficha con ese nombre. Lo más cercano:».
- **Fórmulas:** 15 de 15 encontradas con 13 conceptos, escritas como en LaTeX, en R o a mano. En el primer intento fueron 13 de 15: `s/√n` traía margen de error antes que error estándar. Se arregló declarando en cada ficha sus formas usuales. Es una prueba corregida sobre sí misma, no una garantía.
- **Costo:** 0.2 milésimas de segundo por consulta en mi servidor y un índice de 26 KB. El tamaño no es un problema.

El código, las consultas y el resultado se pueden repetir desde la carpeta `22-prueba-busqueda`.

### 2.3 Lo que infiero

- El límite de un minuto para resolver una duda es una meta mía, tomada del caso médico. Nadie lo midió en estadística.
- Que él pregunte con frases de trabajo y no con nombres técnicos es una suposición razonable. La lista de búsquedas fallidas la confirma o la corrige en pocas semanas.
- Las notas de clase «Duda» deberían servir más que los resaltados. El estudio citado muestra que las marcas mudas abundan, no que estudiar con dudas escritas dé mejores resultados.

---

## 3. Listo para usar

### 3.1 Anatomía de la ficha

Tres niveles de avance, a la vista y sin disimulo:

| Nivel | Qué tiene | Cuándo se usa |
|---|---|---|
| Definición | Respuesta, inglés, símbolo, sinónimos | Desde el primer día, para los 50 conceptos o más |
| Breve | Lo anterior, fórmula, cuándo no vale, un ejemplo, dónde leerlo | Capítulos 2, 3 y 4 en la primera versión |
| Completa | Todo lo de abajo, con figura y ejercicios | Capítulo 1 primero |

**Modo Consultar.** Cabe en una pantalla de Mac hasta el punto 4, sin desplazarse.

1. **Nombre**, término en inglés y símbolo.
2. **Respuesta:** una frase, sin símbolos, que serviría sola. Máximo 25 palabras.
3. **Con tus números:** una calculadora de dos a cuatro datos, con valores iniciales realistas y el resultado dicho en palabras. La fórmula va debajo y cada símbolo se puede tocar.
4. **Figura**, al lado, conectada a los mismos números de la calculadora.
5. **Cuándo no vale:** de dos a cuatro casos, cada uno con lo que se usa en su lugar.
6. **Se confunde con:** uno a tres conceptos vecinos y la diferencia en una línea.
7. **En R:** lo mínimo para copiar, con los números que él puso.
8. **Para el informe:** una frase con sus números, lista para copiar.
9. **Antes y después:** hasta tres conceptos por lado, y desde qué guías se llega.
10. **Dónde leerlo:** libro, sección y página. También la fecha en que se revisó la ficha.
11. **Tus notas.**

**Modo Estudiar.** La misma ficha en otro orden: pregunta, apuesta, figura, explicación paso a paso, fórmula, ejercicios y un cierre con sus palabras. Las secciones 5 a 10 quedan plegadas al final.

**Reglas de redacción**
- La respuesta no empieza con «es una medida que». Dice qué te dice el número.
- Ninguna sección pasa de 60 palabras en Consultar. Si pide más, va al capítulo.
- Cada condición viene con su salida: no solo «no vale», también «usa esto».
- Todo término que tenga ficha se marca la primera vez que aparece en cada sección, no todas.
- Un número de ejemplo siempre dice de dónde sale: inventado, de La Ciudad o de una fuente.

**Tipos de conexión.** Son cinco, y cada una crea sola su inversa:

| En la ficha dice | En la otra ficha aparece como |
|---|---|
| Necesita antes | Abre la puerta a |
| Se confunde con | Se confunde con |
| Es un caso de | Casos particulares |
| Reemplaza a (cuando esa no vale) | Si no vale, usa |
| Se usa en la guía | Paso de la guía |

### 3.2 La búsqueda

Se abre con **Cmd + K** o con la barra **/** desde cualquier pantalla, y con un botón fijo en iPad. Al cerrarla, vuelve a donde estaba.

**Orden de los pasos**

1. **Símbolo exacto.** Distingue mayúsculas: `S` y `s`, `N` y `n`. Convierte `sigma` en σ, `s2` en s², `1-β` en 1 − β. Si el símbolo tiene varios usos, los muestra todos.
2. **Nombre o sinónimo exacto**, sin contar acentos, plurales ni palabras vacías como «de» o «cuál».
3. **Texto con tolerancia.** Busca en nombre, inglés, sinónimos, preguntas y respuesta, con más peso en ese orden. Perdona una letra cambiada en palabras de cinco letras o más, y más de una en palabras largas.
4. **Guías.** Si lo escrito tiene cuatro palabras o más, la guía que calza va primero.
5. **Fórmula.** Solo si hay una raíz, una fracción o un paréntesis con operaciones. Segunda versión.

**Lo que se ve**
- Hasta tres resultados grandes con su respuesta, y debajo los demás en una línea.
- Si calzó por otro nombre, lo dice: «Ponderación (factor de expansión)». Así aprende el nombre que usa la app sin que nadie lo corrija.
- Flechas y Enter para abrir. Cmd + C copia la respuesta sin abrir nada.
- Antes de escribir: las cuatro últimas fichas abiertas y las guías.

**Textos**

| Situación | Texto |
|---|---|
| Dentro del campo | Un concepto, un símbolo o tu pregunta |
| Hay calces dudosos | No hay una ficha con ese nombre. Lo más cercano: |
| No hay nada | No encontré «alfa de cronbach». Prueba con otra palabra o en inglés. La guardé para que decidas si merece una ficha. |
| Símbolo con varios usos | ρ se usa para dos cosas en la app: |

**Sinónimos para empezar.** El archivo `conceptos.mjs` tiene los 51 conceptos con sus variantes. Los que más importan para él:

| En la app | También se encuentra como |
|---|---|
| Ponderación | peso, factor de expansión, ponderador, sampling weight |
| Reparto de la muestra | afijación, afijación de Neyman, asignación, allocation |
| Conglomerado | racimo, UPM, PSU, unidad primaria de muestreo, cluster |
| Muestreo bietápico | en dos etapas, polietápico, multietápico, two-stage |
| Desviación estándar | desviación típica, desvío estándar, SD |
| Error estándar | error típico, SE |
| Poder estadístico | potencia, power, 1 − β |
| Calibración | raking, postestratificación, ajuste al censo |
| Corrección por población finita | cpf, fpc, 1 − n/N |
| Diferencias en diferencias | doble diferencia, dif en dif, DiD |

**Palabras con dos sentidos.** Aquí el buscador debe preguntar y no elegir:

| Escribe | Puede ser |
|---|---|
| sesgo | Error sistemático de un método (bias), o asimetría de una distribución (skewness) |
| potencia | Poder de una prueba, o elevar un número |
| error | Error estándar, margen de error, término de error de una regresión, o tipo I y II |
| razón | Cociente entre dos totales, o razón de momios (odds ratio) |
| p | Proporción, o valor p |
| β | Coeficiente de una regresión, o error tipo II |
| ρ | Correlación, o correlación intraclase (δ en el manual de la ONU) |
| π | Probabilidad de inclusión, o 3.1416 |

### 3.3 El índice

Cuatro vistas del mismo contenido, con botones planos arriba:

- **Qué quiero hacer:** las guías de trabajo. Es la vista inicial.
- **A a Z:** conceptos y sinónimos. Los sinónimos remiten: «Potencia: ver Poder estadístico». Un campo filtra mientras escribe.
- **Símbolos:** letras latinas, griegas y operaciones. Cada fila dice cómo se lee en voz alta, qué significa y en qué fichas aparece.
- **Libro:** Lohr por capítulo y sección, como en la maqueta, y después los demás.

Cada fila lleva el nivel de la ficha con una palabra: Definición, Breve o Completa. Nada queda sin abrir.

### 3.4 Las guías de trabajo

Tres a cinco pasos. Cada paso es una decisión, no una explicación.

| Guía | Pasos, con la ficha que abre cada uno |
|---|---|
| Decidir cuánta gente encuestar | Margen que necesitas → tamaño de muestra → efecto de diseño → falta de respuesta esperada → frase para la propuesta |
| Decidir cuántos alumnos por aula | Correlación intraclase → efecto de diseño → comparar dos repartos → costo por aula |
| Repartir la muestra entre regiones | Qué resultados quieres publicar por región → estratos → reparto → ponderación |
| Mi muestra salió descuadrada | Falta de respuesta → ponderación → calibración → cuánto creció el error |
| Escribir la ficha técnica | Población → marco → diseño → margen de error → ponderación |
| Decir si dos grupos son distintos | Error de la diferencia → intervalo → valor p → poder, si no salió |
| Explicar un intervalo a quien no sabe estadística | Qué decir → qué evitar → un ejemplo con sus números |
| Medir si un programa funcionó | ¿Hubo sorteo? → ¿hay antes y después con comparación? → ¿hay puntaje de corte? → qué no se puede afirmar |

Para la primera versión bastan las dos primeras. La última es una ruta de preguntas: cada respuesta lleva a un capítulo de evaluación. Un antecedente útil es la [tabla de UCLA](https://stats.oarc.ucla.edu/other/mult-pkg/whatstat/) para elegir una prueba, que en la misma fila enlaza el código de cada programa.

### 3.5 Los recorridos

**A. Una duda en plena jornada. Meta: menos de un minuto.**
1. Cmd + K y escribe «cuántos alumnos por aula».
2. Lee la respuesta en la lista. Si basta, Escape y sigue trabajando.
3. Si no, Enter. La ficha se abre con la calculadora lista.
4. Pone 600 y 10. Lee: «Valen como 316. El margen es de 5.5 puntos».
5. Copia la frase para el informe.
6. Si quiere entenderlo después, toca **Guardar para estudiar**. No se le ofrece nada más.

**B. Se va enredando.** De una ficha salta a otra y a otra. Arriba queda el camino: «Efecto de diseño, Correlación intraclase, Covarianza», y cada nombre permite regresar. **Volver a mi duda** lleva a la primera.

**C. Se sienta a estudiar.** La app propone una sola cosa, en este orden: una duda abierta, algo que guardó para estudiar o la ficha que sigue en el capítulo. Se abre en modo Estudiar. Al terminar, le pide una frase con sus palabras, que queda como nota.

**D. Tiene Lohr abierto.** Índice, Libro, capítulo 7, sección 7.4. Ve la ficha que la prepara y los símbolos que Lohr usa ahí.

**E. No existe la ficha.** El buscador lo dice, muestra lo más cercano y guarda la frase.

### 3.6 Pantallas en texto

Son esquemas de cómo debería verse. El orden de los resultados supone que ya existen las guías.

**Búsqueda abierta**

```
┌──────────────────────────────────────────────────────────────┐
│  cuantos alumnos por aula                              Esc   │
├──────────────────────────────────────────────────────────────┤
│  GUÍA                                                        │
│  Decidir cuántos alumnos por aula                            │
│  Cuatro pasos: parecido dentro del aula, efecto, reparto     │
│  y costo.                                                    │
├──────────────────────────────────────────────────────────────┤
│  Muestreo bietápico                 two-stage sampling       │
│  Sortear primero aulas y después alumnos dentro de cada una. │
├──────────────────────────────────────────────────────────────┤
│  Efecto de diseño                   design effect, deff      │
│  Cuánto crece la varianza por no haber sorteado persona      │
│  por persona.                                                │
├──────────────────────────────────────────────────────────────┤
│  También: Correlación intraclase · Conglomerado              │
│  ↑ ↓ para elegir    Enter abre    Cmd + C copia la respuesta │
└──────────────────────────────────────────────────────────────┘
```

**Ficha en modo Consultar, Mac**

```
┌──────────────────────────────────────────────────────────────┐
│ Alejandría      Capítulos  Índice  Laboratorio      Buscar   │
├──────────────────────────────────────────────────────────────┤
│ Decidir cuántos alumnos por aula  ›  Efecto de diseño        │
├──────────────────────────────┬───────────────────────────────┤
│ Efecto de diseño             │                               │
│ design effect, deff          │   [ FIGURA sobre amarillo ]   │
│                              │   20 aulas con 30 alumnos.    │
│ Cuántas veces crece la       │   A su lado, un bloque azul:  │
│ varianza por elegir grupos   │   los 154 casos que valen     │
│ en vez de personas sueltas.  │   dentro de los 600.          │
│                              │                               │
│ CON TUS NÚMEROS              │   Arrastra para cambiar       │
│ Encuestas          [ 600 ]   │   cuántos alumnos por aula.   │
│ Alumnos por aula   [  30 ]   │                               │
│ Parecido (ICC)     [0.10 ]   │                               │
│                              │                               │
│ Valen como 154               │                               │
│ Margen: 7.9 puntos, no 4.0   │                               │
│ deff = 1 + (m − 1) × ρ = 3.9 │                               │
├──────────────────────────────┴───────────────────────────────┤
│ [ Consultar ] [ Estudiar ]   [ Guardar para estudiar ]       │
├───────────────────────┬──────────────────────────────────────┤
│ Cuándo no vale        │ Se confunde con                      │
│ En R         Copiar   │ Para el informe             Copiar   │
│ Antes y después       │ Dónde leerlo                         │
├───────────────────────┴──────────────────────────────────────┤
│ Tus notas:  Duda   Ejemplo mío   Corrección                  │
└──────────────────────────────────────────────────────────────┘
```

**Vista breve al tocar un término**

```
        ... cuando los alumnos de un aula se parecen,
        la ▒correlación intraclase▒ sube y ...
           ┌───────────────────────────────────────┐
           │ Correlación intraclase        ρ, ICC  │
           │ Cuánto se parecen entre sí las        │
           │ personas de un mismo grupo. Va de     │
           │ casi 0 (nada) a 1 (son idénticas).    │
           │ [ Abrir ficha ]                       │
           └───────────────────────────────────────┘
```

**Celular.** Una sola columna: respuesta, calculadora, figura plegada en una franja y el resto. El buscador ocupa toda la pantalla.

**Índice, vista Símbolos**

```
 Qué quiero hacer    A a Z   [ Símbolos ]   Libro

 ρ   «ro»    Correlación entre dos variables          Capítulo 3
             Correlación intraclase                   Capítulo 2
 S   «ese    Desviación estándar de la población      Capítulo 1
     mayúscula»
 s   «ese»   Desviación estándar de tu muestra        Capítulo 1
```

### 3.7 Una ficha armada: efecto de diseño

La elegí porque resuelve una decisión que él toma en el trabajo y porque usó muestreo bietápico en aulas sin conocer esta parte de la teoría.

---

**Efecto de diseño** · design effect · deff

**Respuesta.** Cuántas veces crece la varianza de tu resultado por elegir grupos enteros, como aulas o manzanas, en vez de personas sueltas.

**Con tus números**

| Dato | Valor inicial |
|---|---|
| Encuestas en total | 600 |
| Alumnos por aula | 30 |
| Parecido dentro del aula (ICC) | 0.10 |

> Tus 600 encuestas valen como 154 sorteadas una por una. El margen de error es de 7.9 puntos, no de 4.0.

deff = 1 + (m − 1) × ρ = 1 + 29 × 0.10 = **3.9**

- **m:** alumnos encuestados por aula.
- **ρ:** cuánto se parecen entre sí los alumnos de una misma aula.
- **Encuestas efectivas:** encuestas ÷ deff.
- **Margen:** el de una muestra simple, multiplicado por la raíz de deff.

**La misma cantidad de encuestas, repartida de otra manera**

| Reparto | deff | Valen como | Margen |
|---|---|---|---|
| 20 aulas de 30 | 3.9 | 154 | 7.9 puntos |
| 40 aulas de 15 | 2.4 | 250 | 6.2 puntos |
| 60 aulas de 10 | 1.9 | 316 | 5.5 puntos |
| 120 aulas de 5 | 1.4 | 429 | 4.7 puntos |
| 600 alumnos sorteados uno por uno | 1.0 | 600 | 4.0 puntos |

Margen al 95 % para un resultado cercano al 50 %.

**Qué hacer con esto.** Con el mismo número de encuestas, conviene ir a más aulas y encuestar a menos alumnos en cada una. El límite lo pone el costo de llegar a cada aula. Si apuntas a 5 puntos con 10 alumnos por aula, necesitas unas 730 encuestas en 73 aulas, no 385.

**Cuándo no vale**
- **Menos de unas 30 aulas:** el 1.96 se queda corto. Con 20 aulas, el margen sube de 7.9 a 8.4. Usa la distribución t con aulas menos uno.
- **Aulas de tamaño muy distinto, o pesos desiguales:** la fórmula solo cuenta el agrupamiento. Calcula el deff con los datos y el paquete `survey`.
- **Otra pregunta de la misma encuesta:** cada variable tiene su propio parecido dentro del aula. El deff de matemática no sirve para una pregunta de opinión.
- **Aulas elegidas a dedo:** ninguna fórmula de error lo arregla.

**Se confunde con**
- **Correlación intraclase:** mide el parecido. El efecto de diseño es la consecuencia, y depende también de a cuántos encuestas por aula.
- **Factor de expansión:** corrige a cuántos representa cada persona. No corrige por sí solo el margen de error.
- **deft:** es la raíz de deff. Multiplica al error estándar; deff multiplica a la varianza.

**De dónde saco el ICC.** De una encuesta anterior parecida. Como orden de magnitud, en matemática de 2.º de secundaria en el Perú la parte entre escuelas ronda 0.16. Es una cuenta mía con los componentes de un [estudio con la evaluación censal de 2016](https://epaa.asu.edu/index.php/epaa/article/download/5129/2617), después de ajustar por otras variables y midiendo escuelas, no aulas. El 0.10 de arriba es inventado.

**En R**

```r
encuestas <- 600; por_aula <- 30; icc <- 0.10

deff <- 1 + (por_aula - 1) * icc
c(deff = deff,
  efectivas = encuestas / deff,
  margen = 100 * 1.96 * sqrt(0.25 / encuestas * deff))
```

Con la base ya recogida:

```r
library(survey)
diseno <- svydesign(ids = ~aula, weights = ~peso, data = base)
svymean(~aprueba, diseno, deff = TRUE)
```

**Para el informe.** «Se encuestó a 600 estudiantes en 20 aulas. Considerando un efecto de diseño de 3.9, el margen de error es de ±7.9 puntos porcentuales al 95 % de confianza para una proporción de 50 %.»

**Antes y después**
- **Necesita antes:** varianza, error estándar, correlación intraclase.
- **Abre la puerta a:** tamaño de muestra en encuestas complejas, errores agrupados.
- **Paso de las guías:** Decidir cuánta gente encuestar, Decidir cuántos alumnos por aula.

**Dónde leerlo**
- Lohr, tercera edición: 7.4, «Design Effects»; antes, 5.3 y 5.4 ([índice del libro](https://static1.squarespace.com/static/5b7f148eec4eb7ee4ea24591/t/6164b7d6439cb816538210ef/1633990614806/SDA+Table+of+Contents.pdf)).
- En español y gratis: [manual de la ONU](https://unstats.un.org/unsd/publication/seriesf/seriesf_98s.pdf), sección 3.5.4, página 52. Usa δ en vez de ρ.

**La figura.** Aulas en planta, con los alumnos elegidos en negro. A la derecha, dos bloques sobre la misma base: 600 en contorno y los efectivos en azul. Al arrastrar «alumnos por aula», las aulas se multiplican o se juntan y el bloque azul crece o se encoge. El total de encuestas no cambia nunca, y esa es la gracia.

**Modo Estudiar**

*Apuesta.* Tienes 500 encuestas en 25 aulas de 20, con ICC de 0.05. Te dan plata para 100 más. ¿Qué conviene?
1. Cuatro alumnos más en cada una de las 25 aulas.
2. Cinco aulas nuevas de 20 alumnos.
3. Da lo mismo: son 100 encuestas.

*Respuesta: 2.* Hoy valen como 256. Con más alumnos en las mismas aulas pasan a valer 279. Con cinco aulas nuevas, 308.

*Para calcular a mano.* Con esas 25 aulas de 20 e ICC de 0.05, ¿cuánto valen las 500 encuestas?

| Si responde | Qué pasó | Qué le dice la app |
|---|---|---|
| 256 | Bien | Sí: deff es 1.95 y 500 ÷ 1.95 da 256. |
| 250 | Usó m en lugar de m − 1 | Casi. Cada alumno se parece a los otros 19 de su aula, no a sí mismo. |
| 358 | Dividió entre la raíz de deff | Esa raíz corrige el error estándar. Para contar encuestas se usa deff entero. |
| 500 | No aplicó nada | Eso valdría si los hubieras sorteado uno por uno. |

*Cierre.* Explícale en una frase a un cliente por qué 600 encuestas en 20 aulas no son lo mismo que 600 encuestas.

**Comprobación.** Simulé 3000 aulas de 40 alumnos con ICC de 0.10 y saqué 6000 muestras de cada reparto. El error típico simulado y el de la fórmula fueron 0.0398 y 0.0403 con 20 aulas de 30; 0.0277 y 0.0281 con 60 de 10; 0.0237 y 0.0242 con 120 de 5. El código de `survey` corrió sin errores. Un aviso para la ficha completa: con solo 20 aulas, el deff calculado de una muestra varía mucho, de 2.1 a 6.0 en nueve de cada diez casos, aunque el verdadero sea 3.9.

### 3.8 Los datos de cada ficha

```ts
type Ficha = {
  id: string;                    // fijo, sin capítulo: "efecto-diseno"
  nivel: "definicion" | "breve" | "completa";
  capitulo: number;              // puede cambiar sin romper nada
  nombre: string;
  ingles: string[];
  simbolos: { escrito: string; seLee: string; sentido: string }[];
  sinonimos: string[];           // incluye siglas y nombres antiguos
  ambiguos?: string[];           // palabras que abren "puede ser"
  preguntas: string[];           // de una a tres, como las diría él
  respuesta: string;             // máximo 25 palabras
  formula?: { latex: string; otrasFormas: string[] };
  calculadora?: { entradas: Entrada[]; calcula: string; frase: string };
  noVale: { caso: string; enSuLugar: string; ficha?: string }[];
  seConfundeCon: { ficha: string; diferencia: string }[];
  necesita: string[];            // "abre la puerta a" se calcula solo
  r?: string;
  informe?: string;              // con espacios para los números
  lecturas: { obra: string; seccion: string; enlace?: string }[];
  revisada: string;              // fecha
};

type Nota = {
  ficha: string;
  clase: "duda" | "ejemplo" | "correccion";
  texto: string;
  cita?: { exacto: string; antes: string; despues: string };
  abierta?: boolean;             // solo para dudas
  fecha: string;
};
```

La `cita` guarda el texto marcado con unas palabras antes y después, según el [estándar de anotaciones del W3C](https://www.w3.org/TR/annotation-model). Si la ficha se reescribe y la frase ya no está, la nota no se pierde: pasa al final con su cita.

**La app no se publica si:**
- una conexión apunta a una ficha que no existe;
- dos fichas comparten un sinónimo y no está marcado como ambiguo;
- un símbolo de una fórmula no tiene significado declarado;
- una respuesta pasa de 25 palabras;
- alguna de las consultas de prueba deja de encontrar su ficha entre las tres primeras;
- la calculadora y R no dan lo mismo.

Las 75 consultas que hoy pasan ya sirven como esa prueba. Cada búsqueda fallida que él corrija se suma a la lista.

### 3.9 Por etapas

| Etapa del plan | Qué entra de aquí |
|---|---|
| 1. Una ficha que convenza | Plantilla nueva en error estándar, con calculadora y sin la pregunta en Consultar |
| 2. Primera versión | Buscador con sinónimos y símbolos, definiciones de los 51 conceptos, A a Z, vista breve |
| 3. Consulta útil | Dos guías, efecto de diseño completa, «Guardar para estudiar», búsquedas fallidas |
| 4. Usarla | Notas de tres clases, índice por símbolos |
| 5 en adelante | Búsqueda por fórmula, las otras seis guías |

---

## 4. Lo que conviene descartar

- **Buscador con inteligencia artificial de entrada.** Un modelo que entienda el sentido de las frases dentro del navegador pesa varios megas: solo el archivo de vocabulario de uno [conocido](https://huggingface.co/Xenova/multilingual-e5-small/tree/main) ocupa 17. Con 50 a 150 conceptos y una sola persona, los sinónimos rinden más y se pueden corregir. Se revisa si las búsquedas fallidas no bajan.
- **Un mapa de conceptos como pantalla principal.** Se ve bien y no responde ninguna duda. Con tres vecinos por lado en cada ficha alcanza. El informe 02 llega a lo mismo por otro camino.
- **Menú interno dentro de la ficha.** La evidencia no muestra que ayude, y una ficha que lo necesita es demasiado larga.
- **Saltar solo al primer resultado.** Con preguntas largas, el primero acierta la mitad de las veces.
- **Pestañas dentro de la ficha** para fórmula, ejemplo y código. Esconden lo que se vino a buscar.
- **Buscar solo dentro de una parte de la app.** Desde los años noventa se sabe que la gente [no nota en qué sección está buscando](https://www.nngroup.com/articles/search-and-you-may-find/). Se busca en todo, y el filtro viene después.
- **Resaltador de colores sin texto.** Produce marcas que después no dicen nada.
- **Etiquetas libres.** Con capítulo, conexiones y guías hay suficiente orden. Las etiquetas piden mantenimiento.
- **Una ficha por sinónimo.** Los sinónimos remiten; no se repiten.

---

## 5. Lo pendiente

**No pude leer o comprobar**
- El texto de la sección 3.5.4 del manual de la ONU. Vi su índice y el número de página, no la fórmula. La que uso está confirmada en la [documentación del paquete PracTools](https://cran.r-project.org/web/packages/PracTools/vignettes/Design-effects.html) y con la simulación.
- El libro de Lohr por dentro. Las secciones salen de su índice publicado.
- Los resultados completos del estudio clásico de recorte de palabras en español de Figuerola y otros. Solo vi el resumen.
- El glosario multilingüe del Instituto Internacional de Estadística, que sería la mejor fuente de equivalencias. Encontré su ficha, no el glosario.
- El peso exacto y la licencia del modelo de búsqueda por sentido que descarté.
- Las fuentes web las leí con una herramienta que resume la página. Las cifras vienen de ahí y conviene abrir cada enlace antes de citarlas fuera de la app.
- Las pantallas son esquemas. No se probaron en un navegador ni con él.

**Para que coincida con otros informes**
- **02:** propone «Quiero entender…» en la portada. Aquí el índice abre con «Qué quiero hacer». Son dos entradas distintas, estudiar y trabajar, y conviene que se llamen de forma que no se confundan.
- **03:** propone la ficha «Cuatro varianzas». La búsqueda de S², s² y σ² debería mostrarla.
- **05:** si arma su propia ficha de efecto de diseño, manda ese contenido. De esta vale el formato.
- **25:** decide si el buscador va con MiniSearch o con otra pieza. Los datos de cada ficha son los mismos.

**Le toca decidir a Gonzalo**
1. **¿Qué nombre manda cuando hay varios?** Sugiero el que usa en el trabajo: «conglomerado», «ponderación», «desviación estándar» y «poder». Me falta saber si dice «afijación» o «reparto».
2. **¿Qué dudas de trabajo se le repiten?** Cinco frases suyas mejorarían el buscador más que cualquier ajuste mío.
3. **¿La ficha con calculadora arriba y figura al lado, o la figura primero?** Sugiero lo primero en Consultar. En Estudiar, la figura sigue al centro, como pidió.
