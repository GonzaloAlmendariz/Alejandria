# El lenguaje de Alejandría: claro, y con las palabras del libro

23 de diciembre de 2026. Las cuentas se hicieron sobre las 150 fichas del commit `16ac090`, antes de las anotaciones que otros hilos están agregando. No se cambió ninguna ficha. El glosario está aparte, en [glosario.md](glosario.md).

## En breve
La app ya se lee fácil: la frase media de una ficha tiene unas 10 palabras, y menos del 1 % pasa de 25. El problema es otro. **Explica la idea y a veces no dice el nombre con que la vas a encontrar en Lohr**, en el INEI o en un artículo. Quien termina el capítulo 1 sabe qué es "la montaña de promedios", pero nunca leyó "distribución muestral".

Cinco cambios, por orden de provecho:

1. **Dar el nombre formal una vez, justo después de la idea.** Hoy muchos nombres están solo en el buscador y en el índice, y la ficha no los muestra.
2. **Poner una tabla de equivalencias con las letras de Lohr en el capítulo 6.** Allí la app y el libro usan $N$ y $M$ para cosas distintas.
3. **Reservar "error estándar" y "varianza" para lo que son.** "Error típico" aparece en seis lugares con cuatro sentidos.
4. **Agregar 22 nombres al buscador.** Buscar "distribución muestral" hoy no lleva a error estándar.
5. **Cerrar cada ficha completa con la misma idea dicha en inglés de libro.** Lohr está en inglés, y la app solo enseña el título.

## 1. Lo que dicen las fuentes

| Hallazgo | Fuente | Cuánto pesa |
|:--|:--|:--|
| Las palabras corrientes traen su sentido corriente. De 66 estudiantes, el 94 % entendió "confidence" como seguridad en uno mismo y uno solo dio el sentido estadístico. "Average" fue "típico" o "mediocre" para el 39 %, y la media para el 23 %. | [Kaplan, Fisher y Rogness, 2009](https://jse.amstat.org/v17n3/kaplan.html) | Piloto de una universidad de Estados Unidos, la primera semana de clase, en inglés |
| A los estudiantes les cuesta unir símbolo y concepto, y ven esa unión como arbitraria. Tampoco suelen ver un estadístico como algo que varía. | [Kim, Fukawa-Connelly y Cook, 2016](https://doi.org/10.1007/978-3-319-23470-0_21) | Leí el resumen, no el capítulo |
| Se puede calcular bien $E(X)$ y leerlo mal: muchos lo toman por una función de $X$, como $f(x)$, y no por un número fijo. | [Kim y Fukawa-Connelly, 2019](https://core.ac.uk/download/267592731.pdf) | Ocho estudiantes |
| Conviene elegir un solo juego de palabras y símbolos, comparar el uso diario con el técnico y tener un glosario. $\alpha$, $\beta$ y $p$ cambian de sentido según el tema. | [Dunn y otros, 2016](https://www.fpce.uc.pt/iase-web/documents/SERJ/SERJ15(1)_Dunn.pdf) | Revisión y experiencia docente. Los autores avisan que casi nada está probado con experimentos |
| La norma de lenguaje claro pide usar siempre la misma palabra para lo mismo, y términos especializados solo si el lector los conoce. | [Resumen de la UNE-ISO 24495-1](https://portal.edu.gva.es/llenguatgeclar/wp-content/uploads/sites/2012/2026/08/Normas-UNE-lenguaje-claro.pdf) | Resumen de la Generalitat Valenciana; la norma completa es de pago |
| Poner la definición al pasar el puntero no hizo que un texto con jerga se sintiera más fácil. | [Bullock y otros, 2019](https://comm.osu.edu/sites/comm.osu.edu/files/PUS%202019-%20Bullock%20et%20al..pdf) | 650 adultos. Midió qué tan fácil se sentía, no cuánto se entendió |
| Enseñar en 15 minutos a explicarse cada línea de una demostración mejoró su comprensión en 0.41 desviaciones, y en 0.35 veinte días después. | [Hodds, Alcock e Inglis](https://mjinglis.github.io/files/JRME_SelfExpl_Paper.pdf) | 107 estudiantes de cálculo, en su clase |
| Empezar por algo concreto y retirarlo poco a poco reúne las ventajas de lo concreto y lo abstracto. | [Fyfe y otros, 2014](https://www.doi.org/10.1007/S10648-014-9249-3) | Leí el resumen. El [informe 16](../diseno/informes/16-ciencia-aprendizaje.md) encontró resultados mixtos |

**Lo que propongo a partir de esto.** El término técnico no se quita: Gonzalo quiere leer a Lohr. Se pone una vez, dentro de la frase que lo explica, y después se usa siempre igual. Un globo de ayuda puede acompañar, pero no reemplaza esa frase.

## 2. Lo que encontré en la app

### Lo que ya está bien
- Frases cortas, con casas y soles. La idea va antes que la fórmula.
- "Se llama **exclusión**", "se llama **parámetro**": ese orden, idea y luego nombre, es el correcto. Falta hacerlo siempre.
- La ficha de intervalo separa el método de tu intervalo, y la de valor p corrige su lectura al revés.
- $\bar y_{\mathcal U}$, $\mathcal S$, $S^2$, $s^2$ y $1-n/N$ coinciden con los [apuntes de la Universidad de Nuevo México basados en la 3.ª edición de Lohr](https://math.unm.edu/~luyan/stat472572/chapter2.pdf). El capítulo 1 sí prepara para el 2 de Lohr.

### Nombres que faltan a la vista
Veces que aparecen en el texto visible de fichas, capítulos, guías, historias y laboratorio:

| Nombre | A la vista | Cómo lo dice hoy la app |
|:--|--:|:--|
| distribución muestral | 0 | montaña de promedios, reparto entre muestras |
| factor de expansión | 0 | peso |
| marco muestral | 0 | marco, lista |
| muestreo complejo | 0 | encuesta con estratos, etapas y pesos |
| covariable | 0 | control, lo que mediste antes |
| heterocedasticidad | 0 | que no todos se dispersen igual |
| hipótesis nula | 1 | $H_0$, sin efecto |

"Factor de expansión" importa en Perú: es como el [INEI llama al peso en la ENAHO](https://proyectos.inei.gob.pe/iinei/srienaho/Descarga/DocumentosMetodologicos/2024-63/01_Ficha_Tecnica.pdf).

### Las letras del capítulo 6 no son las del libro
Es el tropiezo más serio para volver a Lohr. En conglomerados, $N$ pasa de contar hogares a contar conglomerados:

| Qué es | Alejandría | Lohr |
|:--|:-:|:-:|
| Conglomerados en la población | $C$ | $N$ |
| Conglomerados sorteados | $c$ | $n$ |
| Unidades en un conglomerado | $B$ o $M_g$ | $M_i$ (o $M$) |
| Unidades entrevistadas en él | $b$ | $m_i$ |
| Unidades en toda la población | $N=CB$ o $M$ | $M_0$ |
| Total de un conglomerado | no se usa | $t_i$ |
| Varianza entre conglomerados | $S_b^2$, de los promedios | $S_t^2$, de los totales |
| Probabilidad en una extracción | $p_g$ | $\psi_i$ |

No tuve el libro. La columna de Lohr sale de [código de un curso que usa su 3.ª edición](https://math.unm.edu/~luyan/stat472572/ch05output.pdf) y de un [formulario de curso](https://sampling-458.netlify.app/formulas) que enlaza a Lohr. $\psi_i$ la pongo de memoria. **Hay que confirmarla con el libro antes de llevarla a la app.**

Las dos escrituras dan lo mismo. Con conglomerados iguales, $S_t^2=M^2S_b^2$, así que
$$\Bigl(1-\frac cC\Bigr)\frac{S_b^2}c=\Bigl(1-\frac nN\Bigr)\frac{S_t^2}{n\,M^2}$$
En las cuatro casas, con una manzana de dos: los promedios son 3 y 7 y $S_b^2=8$; los totales son 6 y 14 y $S_t^2=32$. Los dos lados dan 4, el número que ya trae la ficha de efecto de diseño.

**Propuesta:** dejar las letras de la app, que evitan que $N$ cambie de sentido, y poner esta tabla en "De vuelta a Lohr" de conglomerados, dos etapas y efecto de diseño.

### Una palabra con varios sentidos
- **Error típico.** Para el [glosario del Instituto Internacional de Estadística](https://isi-web.org/glossary/2667) es sinónimo de error estándar. En la app es la raíz del error cuadrático medio (razón, multinivel), la desviación del error de un modelo (áreas), la de una brecha (control sintético) y un error estándar (muchos datos mal elegidos).
- **Error, a secas.** A veces es lo que falló una muestra, a veces el error estándar y una vez la varianza.
- **Control.** Grupo de control, variable de control y control de salud. El nombre completo, al menos la primera vez en cada ficha.
- **Sesgo de selección.** En impacto, los grupos ya eran distintos. En encuestas, y así lo usa la ficha de población al citar a Lohr, parte de la gente no podía salir. Conviene decirlo en las dos.
- **Con y sin reposición, con y sin reemplazo.** La app alterna. Las dos son correctas. Propongo "reemplazo", que ya está en el capítulo 1, y mencionar "reposición" una vez.
- **Letras.** $Z$ es salir en la muestra (capítulo 1) y recibir la oferta (capítulo 3). $\rho$ es el parecido entre vecinos y también la forma reducida en variables instrumentales. $\pi$ es la probabilidad de inclusión y la primera etapa. Lo ofrecido y lo recibido ya lo avisa: "aquí $Z$ no es la muestra del capítulo 1". Hace falta el mismo aviso en variables instrumentales.
- **$\theta$** se lee "zeta o teta" en una ficha y "theta" en otra. En español es [zeta](https://dle.rae.es/zeta). Propongo: se lee "zeta", y en inglés "theta".

### El buscador
Probé 22 nombres que elegí porque sospechaba que faltaban. En 17 la ficha correcta no sale entre las tres primeras: "distribución muestral" lleva a repartir la muestra; "covariable", a covarianza; "desgaste", a curvatura; "accuracy" no encuentra nada. Con estos alias, en una prueba que no guardé en el repo, los 22 salieron primeros:

| Ficha | Alias que faltan |
|:--|:--|
| `error-estandar` | distribución muestral, sampling distribution |
| `poblacion` | estadístico, estadístico muestral, statistic, sampling frame, unidad de muestreo, sampling unit |
| `fpc` | sin reposición, sampling without replacement |
| `residuos` | covariable, covariate, regresor |
| `dos-etapas` | unidad secundaria de muestreo, USM, SSU |
| `perdidos` | desgaste |
| `error-total` | undercoverage, subcobertura |
| `sesgo-varianza` | accuracy, exactitud |

"Marco muestral" ya está en `poblacion` y funciona.

## 3. Antes y después
Frases reales de la app. Las que llevan número se comprobaron de nuevo.

| Dónde | Antes | Después | Por qué |
|:--|:--|:--|:--|
| `inclusion`, paso 4 | "el error del promedio al cuadrado es 5/3 en el primero y 1/2 en el segundo" | "la varianza del promedio es 5/3 en el primero y 1/2 en el segundo" | Es una varianza: el promedio de los errores al cuadrado, no el error de una muestra |
| `conglomerados`, La idea | "Cien hogares en 4 manzanas dan cuatro datos independientes, no cien." | "Para calcular este error, cien hogares en 4 manzanas son cuatro datos: un promedio por manzana." | Sin reemplazo, las manzanas no son independientes |
| `multinivel`, problema | "¿Cuál es el error típico de la estimación encogida?" | "¿Cuál es la raíz del error cuadrático medio de la estimación encogida?" | Incluye el sesgo de encoger, así que no es un error estándar |
| `fpc`, respuesta | "a quienes ya entrevistaste no les queda azar" | "Achica la varianza cuando entrevistas a buena parte de la población: queda menos gente cuyo dato no conoces." | El azar está en quién sale, no en las personas |
| Capítulo 1 | "forman una montaña. El error estándar es el ancho típico de esa montaña." | "forman una montaña, la **distribución muestral** del promedio. Su desviación estándar es el **error estándar**." | La imagen se queda y gana sus dos nombres |
| `lista-valores`, supuesto 1 | "su reparto entre muestras tiene forma de campana" | "su distribución muestral, la montaña del capítulo 1, tiene forma de campana" | Una sola palabra para lo mismo |
| Capítulo 4, pregunta de entrada | "Lo raro que sería ver algo así o mayor si no hubiera diferencia" | "La probabilidad de ver una diferencia así o mayor si, en la población, no hubiera ninguna" | "Raro" no dice qué se mide |
| `buen-estimador`, respuesta | "Que apunte bien, que tiemble poco y que mejore con más datos." | "Que no tenga sesgo, que varíe poco entre muestras y que se acerque al valor real con más datos." | Son las tres palabras de Lohr. "Apuntar" y "temblar" siguen en la figura |
| `peso-idea`, respuesta | "Es a cuántas unidades de la población representa cada persona de tu muestra." | "Es a cuántas unidades de la población representa cada persona de tu muestra. El INEI lo llama factor de expansión." | Enlaza con lo que ves en una base real |

## 4. De no saber notación a leer a Lohr
Es una propuesta mía, apoyada en lo de arriba. La misma idea pasa por cuatro voces, y cada una quita un apoyo:

1. **Con cosas.** "Si sorteas otras dos casas, el promedio cambia. ¿Cuánto suele cambiar?"
2. **Con nombres.** "La varianza del promedio dice cuánto cambia de una muestra a otra."
3. **Con símbolos.** $V(\bar y)=\bigl(1-\tfrac nN\bigr)\tfrac{S^2}n$, con sus flechas.
4. **Como en un libro.** Un bloque corto al final, en inglés y sin flechas, escrito por nosotros:

> **Léelo como en un libro.** "Under simple random sampling without replacement, $\bar y$ is unbiased for $\bar y_{\mathcal U}$, with variance $(1-n/N)\,S^2/n$."
> Di en español qué es fijo, qué cambia con el sorteo y de dónde sale $1-n/N$.

Las tres primeras ya existen. Falta la cuarta, que es donde Gonzalo se frenó: la frase que junta palabras y símbolos sin ayuda.

**Orden para aprender a leer símbolos.** Cada paso agrega una sola cosa: $y_i$ y $\sum$ (`sumatorias`); mayúscula, minúscula y raya (`poblacion`, `varianzas`); qué es fijo y qué cambia, con $Z_i$ (`sorteado`); $E$ y $V$ como números fijos y no funciones (`esperanza`); el sombrero (`error-estandar`). Con eso se puede abrir la sección 2.3 de Lohr.

**En las demostraciones,** dos preguntas por línea antes de mirar la nota: ¿qué regla se usó? ¿Para qué sirve este paso?

## 5. Reglas para escribir una ficha
Para sumar a `contenido/diseno.md`, si Gonzalo está de acuerdo:

1. Idea, nombre en negrita e inglés, en ese orden y en la misma frase. Después, siempre el mismo nombre.
2. La primera vez, el nombre completo: "muestra aleatoria simple". "Muestra simple" vale después de decirlo.
3. "Promedio" en el texto. "Media" solo donde nombra un símbolo o un resultado, como la media de la muestra.
4. "Error estándar" para un estimador y "desviación estándar" para los datos. Con sesgo de por medio, "raíz del error cuadrático medio". "Error típico" no se usa.
5. Una imagen por idea, y con su nombre al lado: montaña es distribución muestral; cerro es verosimilitud; red es intervalo.
6. Si una letra ya significó otra cosa, se avisa en Notación.
7. "Confianza" es cada cuánto acierta el método. "Significativo" lleva siempre "estadísticamente", y al lado el tamaño del efecto.

El punto decimal se queda. La [RAE recomienda el punto](https://www.rae.es/ortografía/los-números-decimales-y-el-separador-decimal), aunque registra que en Perú se usa la coma. Basta tenerlo presente al copiar una frase a un informe.

## 6. Lo que no pude comprobar
- No abrí Lohr. Su notación viene de cursos que lo usan.
- Los estudios sobre palabras ambiguas son en inglés. No busqué a fondo réplicas en español.
- De dos fuentes leí solo el resumen, y está dicho en la tabla.
- Nadie ha probado estos cambios con un lector. La mejor prueba es que Gonzalo lea una página de Lohr 2.3 después del capítulo 1 y marque dónde se frena.
- El conteo de palabras es del texto, sin figuras. Las fichas están cambiando hoy, así que algún número ya puede ser otro.
