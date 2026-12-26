---
en: exploratory factor analysis, common factor model
simbolos: ["l_j", "h²"]
alias: [análisis factorial, análisis factorial exploratorio, factores, cargas factoriales, comunalidad, rotación, varimax, oblimin, AFE, AFC, factor latente]
preguntas: ["¿Mis diez preguntas miden una sola cosa o tres?", "¿En qué se diferencia de los componentes principales?"]
respuesta: "Supone que las respuestas se parecen porque dependen de algo que no se ve, como la confianza. Busca cuántas de esas cosas hay y cuánto depende cada pregunta de ellas."
formula: |
  $$z_j=\n{1}{l_j}\,\n{2}{F}+\n{3}{u_j}$$
  1 arriba | la carga: cuánto depende la pregunta $j$ del factor
  2 abajo | el factor, que nadie midió
  3 arriba | lo propio de esa pregunta, con su error
  lee | la respuesta estandarizada es la carga por el factor, más una parte única.
figura: factorial
apuesta:
  p: "Dos preguntas dependen de un mismo factor, con cargas de 0.8 y 0.7. ¿Qué correlación tienen entre sí?"
  o: ["0.56", "0.75", "1"]
  x: "Se parecen solo por lo que comparten con el factor: $0.8\\cdot0.7$."
confunde:
  - [componentes, "**\"Es lo mismo que componentes principales.\"** Es falso. Los componentes resumen todo lo que varían las preguntas, con su error. El factor explica solo lo que tienen en común."]
  - [validez, "Que cinco preguntas formen un factor dice que van juntas. El nombre que se le pone, \"empoderamiento\" por ejemplo, hay que justificarlo aparte."]
---
## Notación
Tres preguntas sobre confianza en las instituciones, con datos inventados. Sus correlaciones son 0.56, 0.48 y 0.42.
- $z_j$ | **La respuesta a la pregunta $j$,** estandarizada. |
- $F$ | **El factor:** la confianza de cada persona, que no se observa. Promedio 0 y varianza 1. |
- $l_j$ | **La carga** de la pregunta $j$. | $0.8,0.7,0.6$
- $u_j$ | **La parte única:** lo que esa pregunta tiene de propio y su error. |
- $h_j^2$ | **La comunalidad:** la parte de la varianza que viene del factor. | $0.64,0.49,0.36$
- $r_{jk}$ | **La correlación** entre las preguntas $j$ y $k$. | $r_{12}=0.56$
- $\Lambda$ | **La tabla de cargas,** con una columna por factor. Se lee "lambda mayúscula". |

### Símbolos de fichas anteriores
- $\operatorname{Cov}$ | **La covarianza.** Con variables estandarizadas es la correlación. |
- $G$ | **Una matriz de giro:** $GG'$ es la identidad. |

## Definición y supuestos
La parte única $u_j$ no tiene relación con el factor ni con la parte única de otra pregunta. **Es la idea central:** si se pudiera fijar la confianza de una persona, sus respuestas ya no tendrían relación entre sí.

:::anota
$$\n{1}{1}=\n{2}{l_j^2}+\n{3}{V(u_j)}$$
1 arriba | la varianza de una pregunta estandarizada
2 abajo | la comunalidad
3 arriba | lo que queda
:::

Con varios factores, cada pregunta tiene una carga en cada uno. Se espera que sea alta en uno y baja en los demás.

El análisis tiene tres decisiones, y ninguna es automática:
1. **Cuántos factores.** La regla de contar los valores propios mayores que 1 suele dar demasiados. Es mejor compararlos con los de datos al azar del mismo tamaño, y probar con uno más y uno menos.
1. **Qué giro.** Se giran los ejes para que las cargas sean fáciles de leer. Conviene un giro que permita que los factores estén relacionados, como `oblimin`.
1. **Qué preguntas quedan.** Se revisan las que cargan menos de 0.32, o más de 0.32 en dos factores. Un factor necesita al menos tres.

## Teorema
### a. Correlación entre dos preguntas
:::anota
$$r_{jk}=\n{1}{l_j\,l_k}$$
1 abajo | solo se parecen por el factor
:::
### b. Carga desde tres correlaciones
:::anota
$$l_1^2=\frac{\n{1}{r_{12}\,r_{13}}}{\n{2}{r_{23}}}$$
1 arriba | las dos en que está la pregunta 1
2 abajo | la que no la incluye
:::
### c. Los giros explican lo mismo
:::anota
$$(\Lambda G)(\Lambda G)'=\n{1}{\Lambda\Lambda'}$$
1 abajo | las correlaciones que predice no cambian
:::

## Demostración
**El plan.** (a) es abrir una covarianza en la que casi todo es cero. (b) usa (a) tres veces y despeja. (c) es una propiedad de los giros: deshacerlos da la identidad.

### 1. Covarianza de dos sumas
:::anota
$$\operatorname{Cov}(l_jF+u_j,\;l_kF+u_k)=l_jl_k\n{1}{V(F)}+\n{2}{0}$$
1 abajo | vale 1
2 arriba | las partes únicas no se relacionan con nada
:::

**Queda probado (a).**
:::usa covarianza
La covarianza se abre como un producto.
:::
:::cuenta Preguntas 1 y 2
$0.8\cdot0.7=0.56$.
:::
### 2. Despeje de una carga
:::anota
$$\frac{r_{12}r_{13}}{r_{23}}=\frac{(l_1\n{1}{l_2})(l_1\n{1}{l_3})}{\n{1}{l_2l_3}}=l_1^2$$
1 abajo | se cancelan arriba y abajo
:::

**Queda probado (b).** Con cuatro preguntas o más hay varias formas de despejar la misma carga. Si dan valores muy distintos, un solo factor no alcanza.
:::cuenta Las tres cargas
$0.56\cdot0.48/0.42=0.64$, y su raíz es 0.8. Las otras dos salen 0.7 y 0.6.
:::
### 3. Giro de los factores
:::anota
$$(\Lambda G)(\Lambda G)'=\Lambda\,\n{1}{GG'}\,\Lambda'=\Lambda\Lambda'$$
1 arriba | la identidad
:::

**Queda probado (c).** Los datos no pueden elegir entre dos giros. Se elige el que se entiende mejor, y otra persona puede elegir otro.
:::usa matriz
Al transponer un producto se invierte el orden.
:::
:::cuenta Un giro de 45 grados
Una pregunta con cargas 0.6 y 0.6 pasa a 0.85 y 0. Su comunalidad es 0.72 antes y después.
:::

## Un ejemplo resuelto
Se aplica a las tres preguntas de confianza:

| Pregunta | Carga | Comunalidad | Parte única |
|:--|--:|--:|--:|
| Confianza en la municipalidad | 0.8 | 0.64 | 0.36 |
| Confianza en la policía | 0.7 | 0.49 | 0.51 |
| Confianza en los jueces | 0.6 | 0.36 | 0.64 |

En promedio, el factor explica el 50 % de la varianza: $(0.64+0.49+0.36)/3$.

Los componentes principales de los mismos datos dicen 66 %. No es que resuman mejor. Cuentan también parte de lo propio de cada pregunta, y por eso el número siempre sale más alto.

## Problemas
### Correlación que predice el modelo
Dos preguntas tienen cargas de 0.9 y 0.5 en el mismo factor. ¿Qué correlación predice el modelo?
:::respuesta 0.45
Correcto.
:::
:::si 0.7
Promediaste las cargas. Se multiplican.
:::
:::pista
$l_1l_2$.
:::
:::solución
$0.9\cdot0.5=0.45$. Si la observada fuera 0.70, esas dos preguntas comparten algo más: quizá están casi repetidas.
:::
### Comunalidad con dos factores
Una pregunta carga 0.6 en un factor y 0.4 en otro, sin relación entre los dos. ¿Qué parte de su varianza es común?
:::respuesta 0.52
Correcto.
:::
:::si 1
Sumaste las cargas. Se suman sus cuadrados.
:::
:::si 0.36
Falta el segundo factor.
:::
:::pista
$0.6^2+0.4^2$.
:::
:::solución
$0.36+0.16=0.52$. Como pesa más de 0.32 en los dos, no se sabe a cuál escala pertenece. Se revisa su redacción.
:::
### Carga a partir de las correlaciones
Tres preguntas dependen de un factor. $r_{12}=0.30$, $r_{13}=0.40$ y $r_{23}=0.24$. ¿Cuál es la carga de la primera?
:::respuesta 0.707
Correcto.
:::
:::si 0.5
Esa es la carga al cuadrado.
:::
:::pista
$0.30\cdot0.40/0.24$.
:::
:::solución
$0.12/0.24=0.5$ y su raíz es 0.707.
:::
### El nombre del factor
Un informe halla un factor con cinco preguntas y lo llama "capital social". ¿Qué falta?
:::opciones
- Mostrar que se comporta como debería: se relaciona con lo que se espera y no con otras cosas :: Correcto. El análisis agrupa preguntas. El significado se argumenta con otros datos.
- Un alfa mayor que 0.70 :: Dice que las preguntas van juntas, que ya se sabía.
- Nada, para eso sirve el análisis factorial :: Cinco preguntas con la misma forma de respuesta pueden agruparse solo por eso.
:::
:::pista
¿Qué otra cosa podría hacer que cinco preguntas vayan juntas?
:::
:::solución
Las preguntas redactadas en negativo, por ejemplo, suelen formar un factor propio que no es un concepto.
:::
### La prueba de las cuatro correlaciones
Muestra que, con un solo factor, $r_{12}\,r_{34}=r_{13}\,r_{24}$. ¿Para qué sirve?
:::pista
Reemplaza cada correlación por un producto de cargas.
:::
:::solución
Los dos lados son $l_1l_2l_3l_4$.

Sirve para comprobar el modelo sin estimarlo: si en los datos los dos productos son muy distintos, un solo factor no explica las cuatro preguntas. Así trabajaba Spearman en 1904, antes de las computadoras.
:::

## Cuándo no vale
- **Con pocos casos.** Con dos casos por pregunta, el resultado casi nunca es el correcto. Con veinte por pregunta todavía falla a veces. Hay que repetirlo en otra muestra.
- **Con preguntas de sí o no,** las correlaciones usuales salen bajas. Se usan correlaciones tetracóricas o la [[respuesta-item|teoría de respuesta al ítem]].
- **Si las preguntas forman el concepto,** en lugar de reflejarlo. Los bienes de un hogar construyen su riqueza, y ahí van los [[componentes|componentes principales]].
- **Para confirmar una teoría** se fija antes qué pregunta va con qué factor: es el análisis factorial confirmatorio.
- **Para comprobar una estructura escrita antes** se usa el [[confirmatorio]].
- **El número de factores y el giro** son decisiones aparte: [[cuantos-factores]] y [[girar-factores]]. Con pocas opciones de respuesta, [[policorica]].
- **Las respuestas suman una cantidad fija,** como al repartir 100 puntos. Los factores salen de la suma: [[repartir-puntos]].

## En R
```r
S <- matrix(c(1, .56, .48, .56, 1, .42, .48, .42, 1), 3)
round(factanal(covmat = S, factors = 1, n.obs = 500)$loadings[, 1], 2)   # 0.8 0.7 0.6
round(eigen(S)$values[1] / 3, 2)                                         # 0.66, componentes
# cuantos factores: psych::fa.parallel(datos)
# con giro: psych::fa(datos, nfactors = 2, rotate = "oblimin")
```

## Para el informe
"Las doce preguntas se agrupan en dos factores, confianza en instituciones y confianza en vecinos, con una relación de 0.35 entre ellos. Se quitaron dos preguntas que cargaban en ambos. El resultado se repitió en la otra mitad de la muestra."

## Dónde leerlo
<a href="https://www.stat.cmu.edu/~brian/303-2012-full/303-2011/303-2010/fa/10.1.1.110.9154.pdf" target="_blank" rel="noreferrer">Costello y Osborne (2005)</a>, en inglés: qué decisiones tomar y qué tan seguido falla según el número de casos.

## Explícalo sin mirar
1. Qué se supone que causa las correlaciones.
1. En qué se diferencia de los componentes principales.
1. Por qué se pueden girar los factores.
1. Qué no demuestra un análisis factorial.
:::modelo En qué se diferencia de los componentes principales.
Los componentes principales arman un resumen: buscan la suma de preguntas que más distingue a las personas, y toman todo lo que varía cada pregunta, también su error. El análisis factorial parte de una idea sobre los datos: hay algo que no se ve y que hace que las respuestas se parezcan. Solo le interesa la parte compartida. Por eso explica un porcentaje menor, y eso no lo hace peor.
- Uno resume, el otro supone una causa común.
- El factor deja aparte lo propio de cada pregunta.
- Su porcentaje de varianza sale más bajo.
falta | Decir que se elige el que explica más varianza.
:::
