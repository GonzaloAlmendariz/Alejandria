# 14. Videos, applets y artículos interactivos que ya existen

Investigación del 22 de diciembre de 2026 (hora de Lima). Los números de capítulo son los del plan actual; si la síntesis los cambia, hay que seguir el nombre del concepto.

**En una frase:** en álgebra y cálculo ya hay videos excelentes con audio oficial en español, así que conviene usarlos; en muestreo complejo no encontré nada a la altura, y ahí la app tiene que construir lo suyo.

**Lo que debes saber antes de confiar en la selección:** no pude ver ningún video. YouTube me dejó leer listas, títulos, duraciones y capítulos, pero el reproductor pedía iniciar sesión. Elegí por autor, tema, duración, índice del video y público. Antes de fijar cada uno, tú o alguien tiene que verlo. De los interactivos, abrí en el navegador el de la Universidad de Columbia Británica, la página de PhET y el de regresión de Carlos Mendez; los demás los conozco por el texto de sus páginas.

---

## 1. Lo que cambiaría en la propuesta

Ordenado por impacto.

### 1. Usar 3Blue1Brown en español para toda la matemática

- **Cambio:** en los capítulos 5, 6, 7, 11, 12 y 14, y en Bayes y límite central del 3, el video de la ficha es de 3Blue1Brown, y la ficha avisa «con audio en español».
- **Por qué:** el canal tiene una lista oficial, [Traducciones al Español](https://www.youtube.com/playlist?list=PLZHQObOWTQDM4HpiIzNVFtvy9BZQd8fH9), con 81 videos descritos como «Vídeos con pista de audio en español». Están los 16 de álgebra lineal, la serie de cálculo, Bayes y el límite central. La maqueta hoy los cita solo en inglés y sin enlace.
- **Es el mismo video**, no una copia: la voz se elige en el engranaje del reproductor.
- **Esfuerzo:** bajo.

### 2. Gastar el esfuerzo de construcción en muestreo, no en repetir lo que ya está bien hecho

- **Cambio:** construir cinco figuras propias, en este orden: cómo repartir cien encuestas entre manzanas, el error calculado bien y mal, los pesos, los dos futuros de un hogar y la falta de respuesta. Las especificaciones están en la sección 3.
- **Por qué:** los resultados de YouTube en español sobre muestreo son sobre todo clases de «tipos de muestreo», que ya dominas. Sobre efecto de diseño, los tres primeros resultados en inglés tenían 8, 59 y 16 vistas y pocas semanas de publicados. Lo más cercano es una [calculadora en español](https://metricgate.com/calculator/es/cluster-sampling) que da el efecto de diseño y hasta una simulación con histogramas. Sirve para sacar el número con tus datos, pero no encontré ninguna figura que te deje mover el diseño y ver por qué los conglomerados cuestan precisión.
- **Esfuerzo:** alto, repartido por capítulo.

### 3. Una lámina de video dentro de la ficha, cerrada por defecto

- **Cambio:** un solo componente, siempre en el mismo lugar: después de la figura y de la pregunta, junto a «Dónde leerlo». Cerrado muestra título, duración, idioma y una pregunta que el video responde. Al abrirlo, el reproductor ocupa el mismo hueco y nada salta de lugar.
- **Por qué:** consultar es la prioridad y un video de 15 minutos corta la lectura. Además carga más lento, necesita internet y puede desaparecer. La ficha tiene que entenderse completa sin él.
- **Esfuerzo:** medio. Va la especificación y el código de las partes delicadas en la sección 3.

### 4. Fragmentos con una pregunta antes y otra después

- **Cambio:** cada video se guarda con inicio, fin, una pregunta para mirar y otra para comprobar. Meta: hasta 6 minutos por fragmento. En modo Estudiar, el video aparece después de responder la pregunta de la ficha, nunca antes.
- **Por qué:** en 6.9 millones de sesiones de edX, la mediana de tiempo de atención fue de [6 minutos como máximo, sin importar cuánto durara el video](https://www.cs.rochester.edu/hci/pubs/pdfs/edX-MOOC-video-production-and-engagement_LAS-2014.pdf). Y [ver con preguntas guía, o con preguntas intercaladas, mejoró los resultados en pruebas posteriores](https://pmc.ncbi.nlm.nih.gov/articles/PMC5132380).
- **Esfuerzo:** bajo en código. Pide que alguien vea cada video una vez y marque los minutos.

### 5. Un botón de «paso a paso» en las figuras de muestreo del capítulo 1

- **Cambio:** en la ficha de error estándar, agregar tres pasos antes de «Soltar una muestra»: elegir un hogar, completar la muestra, calcular el promedio. Y dejar a la vista la montaña de cada tamaño de muestra, una encima de otra y con la misma escala.
- **Por qué:** es lo que hacen bien los dos mejores interactivos del tema. El de la [Universidad de Columbia Británica](https://www.zoology.ubc.ca/~whitlock/Kingfisher/SamplingNormal.htm) separa esos cuatro gestos en cuatro botones. El de [PhET](https://phet.colorado.edu/es_PE/simulations/projectile-sampling-distributions) guarda al costado los histogramas de n = 2, 5, 15 y 40. En la maqueta, al cambiar de 25 a 400 hogares se borra lo anterior y hay que comparar de memoria.
- **Esfuerzo:** bajo. Cómo se dibuja le toca al informe 23.

### 6. Regla de enlaces: ninguna ficha depende de algo ajeno

- **Cambio:** cada recurso externo se guarda con su licencia, la fecha en que se revisó y si se incrusta, se copia o solo se enlaza. Un script revisa los enlaces cada cierto tiempo.
- **Por qué:** ya hay desgaste. [Seeing Theory](https://seeing-theory.brown.edu/) se anuncia hoy como archivado. Distill advierte que los cambios de la web [pueden romper un artículo interactivo en pocos años](https://distill.pub/2020/communicating-with-interactive-articles/).
- **Esfuerzo:** bajo.

---

## 2. Hallazgos

### 2.1 Selección por capítulo

Una lista corta a propósito: un video principal y un interactivo. «Audio ES» significa que está en la lista oficial en español. «CC» significa que el buscador de YouTube mostró la marca de subtítulos, sin decir en qué idiomas. Donde no hay marca, no lo pude comprobar.

**1. La media de la muestra**
- **Video:** [Standard Deviation vs Standard Error](https://www.youtube.com/watch?v=A82brFpdr9g), StatQuest, 2:52, inglés, CC. Es el más corto y el más útil del capítulo.
- **Para la ficha de n − 1, opcional:** [Why Dividing By N Underestimates the Variance](https://www.youtube.com/watch?v=sHRBg6BhKjI), StatQuest, 17:15. Es largo para una idea que la figura de los seis cuadrados ya muestra.
- **Interactivo:** [Distribuciones de muestreo de proyectiles](https://phet.colorado.edu/es_PE/simulations/projectile-sampling-distributions), PhET, en español de Perú y descargable.
- **Interactivo:** [Confidence intervals for the mean](https://www.zoology.ubc.ca/~whitlock/Kingfisher/CIMean.htm), Universidad de Columbia Británica, con tutorial, en inglés.

**2. Estratos y conglomerados**
- **Video:** ninguno. Lo que hay repite la clasificación de tipos de muestreo.
- **Para contrastar números:** [calculadora de MetricGate](https://metricgate.com/calculator/es/cluster-sampling), en español. Da correlación intraclase, efecto de diseño, tamaño efectivo y, si lo pides, 1 000 simulaciones con histogramas. Parte de un archivo de datos, no de un mapa que se pueda mover.
- **Se construyen:** las figuras A y C de la sección 3.4.

**3. Distribuciones, pruebas y poder**
- **Condicional y Bayes:** [Bayes theorem, the geometry of changing beliefs](https://www.youtube.com/watch?v=HZGCoVF3YvM), 3Blue1Brown, 15:11, audio ES.
- **Límite central:** [But what is the Central Limit Theorem?](https://www.youtube.com/watch?v=zeJD6dqJ5lo), 3Blue1Brown, 31:15, audio ES. Solo un fragmento.
- **Poder:** [Statistical Power](https://www.youtube.com/watch?v=Rsc5znwR5FA), StatQuest, 8:19.
- **Covarianza, opcional:** [Covariance](https://www.youtube.com/watch?v=qtaqvPAeEJY), StatQuest, 22:23. Largo: necesita fragmento.
- **Interactivo:** [d de Cohen](https://rpsychologist.com/cohend/), Kristoffer Magnusson, disponible en español, con opción de incrustar.
- **Interactivo:** [Seeing Theory](https://seeing-theory.brown.edu/), probabilidad condicional y límite central, con opción en español. Archivado.

**4. Contrafactual y experimentos**
- **Sesgo de selección:** [Will You Make More Going to a Private University?](https://www.youtube.com/watch?v=6YrIDhaUQOE), Marginal Revolution University (MRU) con Josh Angrist, 9:33, inglés.
- **Sorteo:** [Randomized Trials: The Ideal Weapon](https://www.youtube.com/watch?v=eGRd8jBdNYg), MRU, 10:01, inglés.
- **Interactivo:** no encontré uno bueno. Se construye la figura D.
- En español encontré clases grabadas de unos 12 minutos con pizarra o diapositivas. No vi una pieza corta y cuidada.

**5. Matrices como transformaciones**
- **Video:** [Linear transformations and matrices](https://www.youtube.com/watch?v=kYB8IZa5AuE), 3Blue1Brown, 10:59, audio ES.
- **Para la ficha en 3D:** [Three-dimensional linear transformations](https://www.youtube.com/watch?v=rHLEWRxRGiM), 4:46, audio ES. Entra completo.
- **Determinante:** [The determinant](https://www.youtube.com/watch?v=Ip3X9LOh2dk), 10:03, audio ES.
- **Interactivo:** el de la maqueta. No hace falta otro.

**6. Sistemas, inversa y proyección**
- **Inversa y rango:** [Inverse matrices, column space and null space](https://www.youtube.com/watch?v=uQhTuRlWMxw), 3Blue1Brown, 12:09, audio ES.
- **Proyección:** la serie de 3Blue1Brown no tiene un video dedicado a eso. Candidato: [Linear Regression Is Just Projection](https://www.youtube.com/watch?v=p1GGs9flZA4), DataMListic, 9:34, inglés. Tiene nueve capítulos. Es un canal menos conocido: conviene verlo antes.
- **Clase de respaldo:** [Projections onto subspaces](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/lecture-15-projections-onto-subspaces/), Strang, MIT, con transcripción y descarga.
- **Interactivo:** [Interactive Linear Algebra](https://textbooks.math.gatech.edu/ila/), capítulo 6, Margalit y Rabinoff, en inglés.

**7. Derivadas y optimización**
- **Pendiente:** [The paradox of the derivative](https://www.youtube.com/watch?v=9vKqVkMQHKk), 3Blue1Brown, 16:50, audio ES. Fragmento.
- **Regla de la cadena:** [Visualizing the chain rule and product rule](https://www.youtube.com/watch?v=YG15m2VwSjA), 15:56, audio ES. Fragmento.
- **Máximos y mínimos:** no elegí ninguno. La figura propia puede ser bajar por la curva de errores al cuadrado hasta la recta que menos se equivoca.

**8. Regresión**
- **Qué significa «a igualdad de lo demás»:** [Ceteris Paribus: Public vs. Private University](https://www.youtube.com/watch?v=iPBV3BlV7jk), MRU, 6:17, inglés.
- **Interactivo:** [laboratorio de Frisch-Waugh-Lovell](https://carlos-mendez.rbind.io/tutorials/r_fwlplot/web_app/), Carlos Mendez, inglés. Abre con una nube cuya pendiente sale con el signo equivocado y se corrige al quitar el efecto del ingreso. Es la mejor explicación visual de «controlar» que encontré.
- **Artículo interactivo:** [Linear Regression](https://mlu-explain.github.io), MLU-Explain, inglés.

**9. Diferencias en diferencias y panel**
- **Video:** [Introduction to Differences-in-Differences](https://www.youtube.com/watch?v=eiffOVbYvNc), MRU, 11:22, inglés, CC. Usa [la Gran Depresión](https://learn.mru.org/lessons/introduction-differences-differences), que calza con tu gusto por la historia económica.
- **Interactivo:** [laboratorio de diferencias en diferencias](https://carlos-mendez.rbind.io/tutorials/python_did101/web_app/), Carlos Mendez. Mueves el efecto real, la tendencia y el ruido, y comparas con el antes y después ingenuo.
- **Efectos fijos:** [laboratorio de panel](https://carlos-mendez.rbind.io/tutorials/r_demeaning_twfe/web_app/), mismo autor.

**10. Cuando no hubo sorteo**
- **Variables instrumentales:** [Introduction to Instrumental Variables](https://www.youtube.com/watch?v=eoJUPd6104Q), MRU, 12:57, inglés.
- **Regresión discontinua:** [An intuitive introduction to Regression Discontinuity](https://www.youtube.com/watch?v=tWRsYWSP3fM), Doug McKee, 6:03, inglés. Alternativa más completa: [el episodio 61 de The Effect](https://www.youtube.com/watch?v=5FM4-xbaS58), Nick Huntington-Klein, 10:08.
- **Interactivo:** [laboratorio de regresión discontinua](https://carlos-mendez.rbind.io/tutorials/stata_rd/web_app/), donde arrastras el ancho de banda y ves moverse la estimación.
- **Interactivo:** [laboratorio de instrumentos](https://carlos-mendez.rbind.io/tutorials/stata_iv/web_app/). Parte del caso de la mortalidad de los colonos y las instituciones, el estudio de Acemoglu, Johnson y Robinson. Preguntaste por ellos: es un buen puente con tus lecturas.

**11. Integrales y densidades**
- **Video:** [Integration and the fundamental theorem of calculus](https://www.youtube.com/watch?v=rfG8ce4nNh0), 3Blue1Brown, 20:46, audio ES. Fragmento.

**12. Varias variables y Taylor**
- **Taylor:** [Taylor series](https://www.youtube.com/watch?v=3d6DsjIBzJ4), 3Blue1Brown, 22:20, audio ES. Fragmento.
- **Lagrange:** [Lagrange multipliers, using tangency](https://www.youtube.com/watch?v=yuqB-d5MjZA), Khan Academy, inglés. Su último capítulo empieza en 3:55; no vi la duración total. Es el único con [minutos de cada parte publicados](https://rosetta.to/u/khanacademy/lagrange-multipliers-using-tangency-to-solve-constrained-optimization): la tangencia va de 0:40 a 1:00, y los gradientes de 1:00 a 2:30.

**13. Varianza en muestras complejas**
- **Puente, no explicación:** [Bootstrapping Main Ideas](https://www.youtube.com/watch?v=Xz0x-8-cgaQ), StatQuest, 9:27, inglés. Sirve para la idea de volver a sortear; no cubre conglomerados.
- **Se construye:** figura B.

**14. Valores propios y SVD**
- **Valores propios:** [Eigenvectors and eigenvalues](https://www.youtube.com/watch?v=PFDu9oVAE-g), 3Blue1Brown, 17:16, audio ES.
- **SVD:** [SVD Visualized](https://www.youtube.com/watch?v=vSczTbgc8Rc), Visual Kernel, 16:28, inglés. 3Blue1Brown no la cubre en su serie.

**15. Inferencia formal**
- **Verosimilitud:** [Maximum Likelihood](https://www.youtube.com/watch?v=XepXtl9YKwc), StatQuest, 6:12, inglés. Entra casi completo.
- **Límite central a fondo:** [Convolutions, why X+Y in probability is a beautiful mess](https://www.youtube.com/watch?v=IaSGqQa5O-M), 3Blue1Brown, 27:25, audio ES.
- **Interactivo:** la visualización de verosimilitud en [rpsychologist.com](https://rpsychologist.com/viz), que incluye las pruebas de razón de verosimilitud, Wald y score.

### 2.2 Qué se puede incrustar, copiar o solo enlazar

| Fuente | Licencia que leí | Qué hacer en la app |
|---|---|---|
| 3Blue1Brown | [Clips de menos de 60 segundos](https://www.3blue1brown.com/about/#faqs), aportando algo propio, con crédito visible y enlace. Todo lo demás, con permiso. La respuesta aparece al desplegar la pregunta sobre licencias | Incrustar el reproductor. No copiar ni volver a subir |
| StatQuest, Khan Academy en YouTube, The Effect, Doug McKee, Visual Kernel, DataMListic | No encontré la licencia de cada video | Incrustar o enlazar, sin copiar |
| MRU | Las dos lecciones que abrí ([causa y efecto](https://learn.mru.org/lessons/path-cause-effect) y [diferencias en diferencias](https://learn.mru.org/lessons/introduction-differences-differences)) dicen CC BY-ND 4.0 y ofrecen descargar video y audio. El pie del [curso](https://learn.mru.org/courses/mastering-econometrics) dice «All rights reserved» | Incrustar. Copia local sin cortar ni doblar, solo tras confirmar la licencia lección por lección |
| MIT OCW | [CC BY-NC-SA 4.0](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/lecture-15-projections-onto-subspaces/), con descarga | Se puede guardar y recortar, con crédito y la misma licencia |
| PhET | [CC BY-NC 4.0](https://phet.colorado.edu/en/licensing). El logo debe quedar visible | Incrustar o descargar el archivo en español. Nunca con fines comerciales |
| Columbia Británica (UBC) | [Dominio público](https://whitlockschluter.zoology.ubc.ca/stats-visualizations) las cuatro animaciones | Copiar y adaptar sin pedir permiso |
| rpsychologist, d de Cohen | [CC0 la visualización, MIT el código, CC BY 4.0 el texto](https://rpsychologist.com/cohend/) | Incrustar o adaptar. Para las otras del sitio, revisar cada una |
| MLU-Explain | [CC BY-SA 4.0 los artículos, MIT modificada el código](https://awesome.ecosyste.ms/projects/github.com%2Faws-samples%2Faws-mlu-explain), según un índice de repositorios | Enlazar. Si se adapta, misma licencia |
| Interactive Linear Algebra | GNU de documentación libre el [libro](https://textbooks.math.gatech.edu/ila/), GPL la [biblioteca de los demos](https://sites.math.duke.edu/~jdr/linalg_js/doc/index.html) | Enlazar |
| Seeing Theory | Dudosa: una [copia del repositorio](https://gitee.com/guocheng2020/Seeing-Theory) figura como Apache 2.0, pero su texto pide solo uso educativo y no comercial | Enlazar |
| Laboratorios de Carlos Mendez | [«All rights reserved»](https://carlos-mendez.rbind.io/webapps/) | Solo enlazar |
| Animaciones de Nick Huntington-Klein | No se ve licencia en [su página](https://nickchk.substack.com/p/standard-causal-inference-research) | Solo enlazar |

Tres precisiones:

- **PhET cambió sus condiciones.** Los [términos vigentes](https://phet.colorado.edu/es_PE/terms-of-use) son del 20 de septiembre de 2026. Prohíben poner su sitio dentro de un marco; el botón de incrustar es para la simulación, no para la página.
- **Copia local de YouTube:** [prohibida](https://developers.google.com/youtube/terms/developer-policies), igual que ofrecerlo sin conexión, separar el audio o reproducirlo de fondo.
- **MRU no cubre todo.** Su [curso en YouTube](https://www.youtube.com/playlist?list=PL-uRhZ_p-BM5ovNRg-G6hDib27OCvcyW8) tiene ocho videos y ninguno es de regresión discontinua.

### 2.3 Lo que manda YouTube sobre el reproductor

Leído en las [reglas de funcionamiento mínimo](https://developers.google.com/youtube/terms/required-minimum-functionality), los [parámetros](https://developers.google.com/youtube/player_parameters?csw=1), la [referencia del reproductor](https://developers.google.com/youtube/iframe_api_reference) y la [ayuda para incrustar](https://support.google.com/youtube/answer/171780?hl=en).

- **Tamaño:** al menos 200 por 200 píxeles.
- **Encima, nada:** ni marcos, ni botones, ni el título de la app.
- **Arranque automático:** solo con más de la mitad del reproductor a la vista.
- **Identificación:** la app debe enviar su dirección. Si no, sale el error 153. Dentro de una app de escritorio viene vacía y hay que ponerla a mano, algo que importa si Alejandría termina en Electron.
- **Subtítulos:** `cc_lang_pref=es` pide español y `cc_load_policy=1` los enciende.
- **Fragmento:** `start` y `end`, en segundos.
- **Privacidad:** `youtube-nocookie.com` evita que lo visto en la app influya en tus recomendaciones de YouTube.
- **Videos relacionados:** ya no se pueden apagar. `modestbranding` tampoco hace nada.
- **Voz en español:** la referencia oficial no trae ninguna función para elegirla. El autor de una propuesta de código para una extensión reporta que [las pistas de audio sí funcionan en videos incrustados](https://github.com/TomaszJanusz/Theater-Mode-Everywhere/pull/315). Entonces tú la eliges en el engranaje; no pude comprobarlo en un reproductor real.

### 2.4 Qué tienen en común los que funcionan

Esto es lectura mía a partir de los que pude abrir o de sus páginas, salvo donde pongo fuente.

1. **Un gesto por idea.** El de Columbia Británica saca un individuo, completa la muestra, calcula el promedio y recién entonces repite muchas veces.
2. **La misma escala arriba y abajo.** Individuos y promedios comparten el eje horizontal, y se ve que los promedios se juntan.
3. **La verdad se puede tapar.** En el de Columbia Británica, la población y la distribución de muestreo aparecen solo cuando las pides.
4. **Un error que se corrige a la vista.** El laboratorio de Mendez empieza con la pendiente al revés.
5. **Comparar con lo ingenuo.** En sus laboratorios de impacto, el resultado malo aparece al lado del bueno.
6. **No todos tocan los controles.** Distill recoge que [solo una parte de los lectores interactúa](https://distill.pub/2020/communicating-with-interactive-articles/). Por eso la figura debe decir algo útil antes del primer clic.

---

## 3. Ejemplos listos para usar

### 3.1 Cómo se ve la lámina de video

```
FICHA (modo Consultar)
  figura en amarillo            <- lo que se mueve
  idea, fórmula, cuándo vale
  En tus encuestas | En R
  ---------------------------------------------
  LÁMINA (fondo tinta, no amarillo)
  Mírala moverse
  Matrices como transformaciones, 3Blue1Brown
  Fragmento de __ min. Audio en español.
  Fíjate en: ¿qué dos cosas bastan para saber
  adónde va toda la hoja?
  [ Ver el fragmento ]   [ Volver a la figura ]
  ---------------------------------------------
  Dónde leerlo
```

Reglas:

- **Lugar:** nunca abre la ficha y nunca va sobre la figura. En modo Estudiar aparece después de responder.
- **Color:** tinta o azul. El amarillo ya significa «esto se mueve» y el video no se mueve con la mano.
- **Hueco fijo:** 16:9 desde el inicio, ancho de la columna de lectura, para que el texto no salte.
- **Carga:** antes del clic no se pide nada a YouTube. Es una lámina dibujada por la app, sin la miniatura del video.
- **Uno a la vez:** abrir otro cierra el anterior. Al salir de la ficha, el reproductor se retira y deja de sonar.
- **Al terminar:** debajo, fuera del reproductor, aparece la pregunta de comprobación y el botón para volver a la figura.
- **Sin internet o con error 101, 150 o 153:** la lámina queda como enlace, con una línea que lo explica. La ficha sigue completa.
- **Audio en español:** la primera vez, un texto fuera del reproductor dice «Para oírlo en español, abre el engranaje y elige la pista de audio».
- **Teclado:** el foco pasa al reproductor al abrir y vuelve al botón al cerrar.
- **Límite:** un video por ficha y dos por capítulo a la vista. Los demás van en «Dónde leerlo».

### 3.2 Los datos de cada video

```yaml
id: kYB8IZa5AuE
titulo: "Linear transformations and matrices"
autor: "3Blue1Brown"
ficha: matriz-como-transformacion
duracion: 659            # 10:59
desde: null              # lo marca quien lo vea
hasta: null
audio_es: true
subtitulos_es: sin-comprobar
modo: incrustar          # incrustar | local | enlazar
licencia: "Clips de menos de 60 s con crédito; lo demás, con permiso"
revisado: 2026-12-22
visto_por_gonzalo: false # no se publica en la ficha hasta que sea true
fijate_en: "¿Qué dos cosas bastan para saber adónde va toda la hoja?"
comprueba: "Si i cae en (2, 0) y j en (1, 1), ¿adónde va el punto (1, 3)?"
respuesta: "(5, 3)"      # 1 × (2, 0) + 3 × (1, 1)
```

### 3.3 Las partes que conviene no improvisar

Probado con Node: arma bien la dirección, rechaza fragmentos imposibles y pasa a enlace cuando falla. No está probado contra un reproductor real.

```js
export function urlVideo({ id, desde = 0, hasta, origen }) {
  if (!/^[\w-]{11}$/.test(id)) throw new Error("id de YouTube no válido: " + id);
  if (hasta !== undefined && hasta <= desde) throw new Error("el fragmento termina antes de empezar");
  const p = new URLSearchParams({
    start: String(desde), hl: "es", cc_lang_pref: "es", cc_load_policy: "1",
    playsinline: "1", rel: "0", enablejsapi: "1", origin: origen,
  });
  if (hasta !== undefined) p.set("end", String(hasta));
  return `https://www.youtube-nocookie.com/embed/${id}?${p}`;
}

export function estadoVideo({ conInternet, abierto, error }) {
  if (error || !conInternet) return "enlace";
  return abierto ? "reproductor" : "lamina";
}
```

El `iframe` lleva `title` con el nombre del video y `referrerpolicy="strict-origin-when-cross-origin"`, para que YouTube reciba la dirección de la app. Esto último es criterio mío a partir de la regla de identificación: hay que probarlo.

### 3.4 Lo que la app debería construir

**A. Las mismas cien encuestas, repartidas de otra manera (capítulo 2)**

Un control con cinco posiciones. La Ciudad enciende las casas elegidas y la montaña de promedios se ensancha o se angosta. Usé la ciudad de la maqueta: 900 hogares, 36 manzanas de 25. Calculado con la fórmula de dos etapas y confirmado con 20 000 muestras por fila.

| Manzanas | Hogares en cada una | Error estándar | Efecto de diseño | Equivale a una muestra simple de |
|---:|---:|---:|---:|---:|
| 4 | 25 | 3.80 | 19.9 | 5 |
| 5 | 20 | 3.35 | 15.5 | 6 |
| 10 | 10 | 2.19 | 6.6 | 15 |
| 20 | 5 | 1.26 | 2.2 | 45 |
| 25 | 4 | 0.98 | 1.3 | 76 |
| Muestra simple | | 0.85 | 1.0 | 100 |

«Equivale a» es 100 dividido entre el efecto de diseño.

Texto de la figura: «Siempre son cien entrevistas. Si las juntas en cuatro manzanas, aprendes casi lo mismo que con cinco hogares sorteados por toda la ciudad, porque los vecinos se parecen».

Dos avisos para quien la construya:

- **La Ciudad exagera.** Su correlación intraclase es 0.77, muy alta. Con un valor más realista el castigo sería menor. Agregaría un segundo control, «cuánto se parecen los vecinos». Los valores de encuestas reales le tocan al informe 05.
- **La fórmula corta no calza aquí.** Con 10 por manzana, 1 + (10 − 1) × 0.77 da 7.9, y el valor exacto es 6.6. La diferencia aparece porque se eligen muchas de las 36 manzanas. Si la ficha muestra la fórmula, tiene que decirlo.

**B. El error calculado bien y mal (capítulo 13, con una versión breve en el 2)**

Diez manzanas y diez hogares en cada una. Dos botones: «tratar como cien hogares sueltos» y «tratar como diez manzanas». Abajo, cien intervalos como los de la maqueta. En 4 000 simulaciones:

- **El error verdadero:** 2.21 soles.
- **Tratándolos como sueltos:** calculas 0.83 en promedio, y tus intervalos «al 95 %» atrapan el valor real solo 52 de cada 100 veces.
- **Respetando las manzanas:** calculas 2.17 en promedio, y atrapan 96 de cada 100.

Es quizá la figura más útil para tu trabajo: muestra lo que pasa cuando se analiza una encuesta sin declarar el diseño.

**C. El peso como gente representada (capítulo 2)**

Cada casa elegida despliega a su alrededor las casas que representa. Si entrevistas a la misma cantidad en un distrito grande y en uno chico, los grupos salen de distinto tamaño. Al quitar los pesos, el promedio se mueve hacia el distrito sobrerrepresentado.

**D. Dos futuros para cada hogar (capítulo 4)**

Cada casa tiene dos alturas: con programa y sin programa. Solo una se enciende; la otra queda en contorno. Quien estudia elige primero a quién darle el programa, ve el sesgo y luego deja que el sorteo decida. Un botón, «mirar lo que nunca se ve», enseña las dos alturas a la vez.

**E. Quién no abrió la puerta (capítulo 13, o donde quede la falta de respuesta)**

Las casas de más gasto responden menos. El promedio se corre aunque subas de 100 a 400 encuestas. Al ajustar por distrito, se corrige una parte y no todo.

Las cifras de C, D y E hay que calcularlas al construirlas.

### 3.5 Una ficha con su video, escrita

> **Error estándar. Mírala moverse**
> Desviación estándar y error estándar, StatQuest. 2 minutos y 52 segundos, en inglés.
>
> **Fíjate en:** ¿de qué son los puntos en cada gráfico, de personas o de promedios?
>
> **Después de verlo:** mides el gasto de 100 hogares y te piden describir qué tan distintos son entre sí. ¿Reportas la desviación estándar o el error estándar?
>
> **Respuesta:** la desviación estándar. El error estándar habla de tu promedio, no de los hogares.

---

## 4. Lo que conviene descartar

- **Los videos recién publicados y casi sin vistas** que salen primero al buscar efecto de diseño. Con 8, 16 o 59 vistas no hay forma de saber si alguien los revisó.
- **Los videos cortos verticales.** No dejan margen para una pregunta antes y otra después.
- **Las clases grabadas de una hora en la ficha.** Van en «Dónde leerlo», como respaldo.
- **Descargar videos de YouTube para verlos sin internet.** Está prohibido. Para eso sirven MIT y, si se confirma, MRU.
- **Doblar o cortar los videos de MRU.** Su licencia no permite obras derivadas.
- **Incrustar los laboratorios de Carlos Mendez.** Tienen todos los derechos reservados. Se enlazan y se toma la idea, con dibujo y código propios.
- **Rehacer lo que 3Blue1Brown ya hizo.** Las figuras propias de matemática deben hacer lo que un video no puede: dejarte mover la flecha y equivocarte.
- **Un muro de videos o una sección «Videos».** Convertiría una app de consulta en otro YouTube.
- **Reproducción automática y miniaturas de YouTube.** Rompen el estilo de cartel y cargan servicios ajenos sin que lo pidas.

---

## 5. Qué no pude comprobar y qué te toca decidir

**No comprobado**

- **El contenido de los videos.** No vi ninguno; los minutos de cada fragmento quedan en blanco.
- **La calidad del doblaje** y si los subtítulos en español están en cada video.
- **Que cada video permita incrustarse.** El dueño puede bloquearlo. Se sabe al probarlo en la app servida como web.
- **La voz en español dentro de un video incrustado.** Hay un reporte a favor, no una prueba mía.
- **La licencia de StatQuest** y de los canales pequeños.
- **La licencia de MRU** más allá de las dos lecciones que abrí.
- **La licencia del código de Nick Huntington-Klein.** GitHub limitó la lectura.
- **Mi afirmación de que falta algo bueno en muestreo** se apoya en búsquedas en español e inglés sobre efecto de diseño, estratos y conglomerados, calibración, falta de respuesta, pesos replicados y método del cubo. Puede existir algo poco visible.

**Te toca a ti**

1. **¿Aceptas videos en inglés con subtítulos?** En evaluación de impacto casi todo lo bueno está en inglés. Si no, los capítulos 4, 8, 9 y 10 quedarían solo con figuras propias.
2. **¿Quieres que la app funcione completa sin internet?** Si es así, los videos quedan siempre como extra, que es lo que recomiendo de todos modos.
3. **Ver cuatro videos antes de construir el componente:** el de error estándar (2:52), el de matrices en 3D (4:46), el de máxima verosimilitud (6:12) y el de ceteris paribus (6:17). Son unos 20 minutos. Dicen si el tono de cada autor te gusta y si vale la pena seguir.
