---
en: combining probability and nonprobability samples
simbolos: ["λ", "m(x)"]
alias: [combinar muestras, integrar datos, data integration, panel en línea, fusión de encuestas, estimador compuesto, estimador de diferencias, doubly robust, muestra de referencia, reference survey, registros administrativos]
preguntas: ["¿Puedo juntar mi encuesta sorteada con un panel de internet?", "¿Cómo aprovecho un registro administrativo grande?"]
respuesta: "Usa los muchos datos para predecir y los pocos sorteados para corregir. Así ganas precisión sin heredar el sesgo."
formula: |
  $$\bar y_c=\n{1}{\bar m_{\mathcal U}}+\n{2}{\frac1n\sum_{i\in\mathcal S}}\bigl(\n{3}{y_i}-\n{4}{m(x_i)}\bigr)$$
  1 arriba | lo que la regla predice para todos
  2 abajo | promedia en tu muestra sorteada
  3 arriba | lo que la persona contestó
  4 abajo | lo que la regla decía de ella
  lee | la predicción para todos, corregida por lo que falló en la muestra sorteada.
figura: combinar
apuesta:
  p: "Tienes 400 entrevistas sorteadas y 10 000 de un panel voluntario con un sesgo que desconoces. ¿Conviene juntarlas en una sola base y promediar todo?"
  o: ["No, el panel dominaría y traería su sesgo", "Sí, siempre es mejor tener más datos", "No, el panel no sirve para nada"]
  x: "En la mezcla, 96 de cada 100 datos serían del panel. Sirve de otra manera: para predecir, o con un peso mucho menor."
confunde:
  - [calibracion, "**\"Si el panel tiene sesgo, no sirve para nada.\"** Es falso. Sirve para predecir, y la muestra sorteada corrige la predicción. Calibrar trae totales de fuera. Aquí se trae una predicción completa, aprendida en otros datos."]
---
## Notación
:::anota
$$\n{1}{\bar m}_{\n{2}{\mathcal U}}$$
1 arriba | la raya: promedio de las predicciones
2 abajo | en toda la población, no solo en tu muestra
:::

- $A$ | **El estimador de la muestra sorteada.** Insesgado, con varianza $v$. | $v=2.5^2$
- $B$ | **El del panel voluntario.** Tiene varianza $u$ y sesgo $b$. | $u=0.5^2$, $b=4$
- $\lambda$ | **Cuánto pesa $B$ en la mezcla.** | entre $0$ y $1$
- $m(x)$ | **Una predicción de $y$** a partir de $x$, aprendida en el panel. |
- $\bar m_{\mathcal U}$ | **El promedio de esa predicción en toda la población.** |
- $e_i=y_i-m(x_i)$ | **Lo que falla la predicción** en la persona $i$. |
- $S_e^2$ | **La varianza de esos errores** en la población. |
- $v$ | **La varianza de la muestra sorteada.** | $6.25$
- $u,\;b$ | **La varianza y el sesgo del panel.** | $0.25$ y $4$
- $q=u+b^2$ | **El error cuadrático medio del panel.** | $16.25$
- $C$ | **La mezcla** de los dos resultados. |
- $\bar y_c$ | **El promedio corregido:** lo que predice la regla, más lo que falla en promedio en la muestra sorteada. |

### Símbolos de fichas anteriores
- $\bar y_{\mathcal U}$ | **El promedio real,** en toda la población. |
- $n,\;f=n/N$ | **Tamaño de la muestra sorteada** y qué parte de la población es. |

## Definición y supuestos
Hay dos maneras de combinar.

**Mezclar resultados.** Un solo número, con un peso para cada fuente:
:::anota
$$C=\n{1}{(1-\lambda)A}+\n{2}{\lambda B}$$
1 arriba | la muestra sorteada, con el resto del peso
2 abajo | el panel, con el peso que le des
:::

Se supone que las dos muestras son independientes.

**Predecir y corregir.** Se aprende una regla $m(x)$ con el panel. Se aplica a toda la población, de la que conoces $x$ por un censo o un registro. Después se suma el error promedio que la regla tuvo en la muestra sorteada. Se supone que:
1. La muestra sorteada es aleatoria simple y mide $x$ y $y$.
1. $m$ se fijó con otros datos, no con esa muestra.
1. $\bar m_{\mathcal U}$ se conoce.

No se supone que $m$ sea buena.

## Teorema
### a. La mejor mezcla
:::anota
$$\lambda^*=\frac{\n{1}{v}}{v+\n{2}{u+b^2}}$$
1 arriba | cuánto varía tu muestra
2 abajo | el error del panel: su varianza y su sesgo
:::

:::anota
$$\text{ECM}(C)=v\,\n{1}{\frac{u+b^2}{v+u+b^2}}<\n{2}{v}$$
1 arriba | menor que 1: el error siempre baja
2 abajo | lo que tenías sin el panel
:::

### b. Estimación del sesgo del panel
:::anota
$$E\bigl[(B-A)^2\bigr]=\n{1}{b^2}+\n{2}{u+v}$$
1 arriba | el sesgo que buscas
2 abajo | el azar de las dos muestras
:::

### c. Predecir y corregir
:::anota
$$\begin{aligned}E(\bar y_c)&=\n{1}{\bar y_{\mathcal U}}\\[6pt]V(\bar y_c)&=(1-f)\n{2}{\frac{S_e^2}n}\end{aligned}$$
1 arriba | insesgado, aunque la regla sea mala
2 abajo | lo que falla la regla, en lugar de $S^2$
:::

para cualquier $m$.

## Demostración
**El plan.** Una fuente tiene sesgo y la otra, pocos datos. Primero se mezclan: se escribe el error de una mezcla cualquiera y se busca el peso que lo hace menor. Después el panel se usa solo para predecir, y la muestra sorteada mide cuánto falla esa predicción. Así su sesgo no llega al resultado.

### 1. Error de la mezcla
Su error cuadrático medio es
:::anota
$$\n{1}{(1-\lambda)^2v+\lambda^2u}+\n{2}{(\lambda b)^2}$$
1 arriba | la varianza: cada peso sale al cuadrado
2 abajo | el sesgo: solo viene del panel
:::

Con $q=u+b^2$ es más corto: $(1-\lambda)^2v+\lambda^2q$.
:::usa sesgo-varianza a
Varianza más sesgo al cuadrado.
:::
:::cuenta Mitad y mitad
Con $\lambda=0.5$: $0.25\cdot6.25+0.25\cdot16.25=5.625$. La raíz es 2.37, menos que el 2.50 de la muestra sola.
:::
### 2. Completar el cuadrado
Eso es igual a
:::anota
$$(v+q)\n{1}{\Bigl(\lambda-\frac v{v+q}\Bigr)^2}+\n{2}{\frac{vq}{v+q}}$$
1 abajo | cero en $\lambda^*$, y nunca menos
2 arriba | lo que queda: menor que $v$
:::

**Queda probado (a).**
:::cuenta Con los números de arriba
$q=0.25+16=16.25$. $\lambda^*=6.25/22.5=0.28$, y la raíz del ECM pasa de 2.50 a 2.12.
:::
:::nota Límite que pone el sesgo
Si $b$ es grande, $\lambda^*$ se acerca a cero, y diez millones de respuestas no lo cambian.
:::
### 3. Diferencia entre las dos muestras
$B-A$ tiene promedio $b$ y varianza $u+v$. El promedio de su cuadrado es la suma. **Queda probado (b).** Una sola diferencia mezcla el sesgo con el azar de las dos muestras. Por eso una mezcla con $b$ estimado reduce el error menos de lo que indica (a).
:::cuenta Con los números de arriba
$V(B-A)=0.25+6.25=6.5$. El promedio del cuadrado es $4^2+6.5=22.5$. Al restarle 6.5 vuelve $b^2=16$.
:::
### 4. Esperanza y varianza del estimador corregido
$m(x_i)$ es un número fijo para cada persona, así que $e_i$ también. El promedio de $e$ en una muestra simple es insesgado para $\bar e_{\mathcal U}=\bar y_{\mathcal U}-\bar m_{\mathcal U}$.
:::anota
$$\bar y_c=\n{1}{\bar m_{\mathcal U}}+\n{2}{\bar e}$$
1 arriba | un número fijo: no varía
2 abajo | en promedio completa lo que falta para $\bar y_{\mathcal U}$
:::

La varianza es la de un promedio de $e$. **Queda probado (c).**
:::usa error-estandar b
La fórmula de siempre, con $e_i$ en lugar de $y_i$.
:::
:::cuenta 400 entrevistas sorteadas
Las respuestas tienen desviación 80, y los errores de la regla, 48. La varianza pasa de $80^2/400=16$ a $48^2/400=5.76$.
:::
:::nota Efecto de una mala predicción
No produce sesgo, pero agranda $S_e$. Si es peor que no predecir, la varianza aumenta.
:::

## Un ejemplo resuelto
Quieres el gasto mensual promedio en transporte. Un panel de 10 000 voluntarios sirve para aprender cómo cambia con la edad, el distrito y el trabajo. De la población conoces esas tres cosas por un registro.

- Aplicas la regla a todos: $\bar m_{\mathcal U}=182$ soles.
- En tu muestra sorteada de 400, la gente gastó en promedio 9 soles menos de lo que decía la regla.

:::anota
$$\n{1}{182}-\n{2}{9}=\n{3}{173}$$
1 arriba | lo que dice la regla, para todos
2 abajo | el sesgo del panel, medido con la muestra sorteada
3 arriba | la estimación corregida
:::

El error estándar también baja:
:::anota
$$\frac{\n{1}{80}}{\sqrt{400}}=4.0\qquad\frac{\n{2}{48}}{\sqrt{400}}=2.4$$
1 arriba | lo que se diferencian las personas
2 arriba | lo que se diferencian los errores de la regla
:::

Es como si tuvieras 1111 entrevistas sorteadas en vez de 400.

## Problemas
### Peso del panel
Tu muestra tiene error estándar de 3. El panel, error de 1 y un sesgo que crees de 4. ¿Cuánto debe pesar el panel?
:::respuesta 0.346 0.005
Correcto: 9 entre 26.
:::
:::si 0.9
Eso sería sin sesgo.
:::
:::si 0.654
Ese es el peso de la muestra sorteada.
:::
:::pista
$v=9$, $u=1$, $b^2=16$.
:::
:::solución
:::anota
$$\frac{\n{1}{9}}{9+\n{2}{1}+\n{3}{16}}=0.346$$
1 arriba | tu muestra, $3^2$
2 abajo | la varianza del panel
3 abajo | su sesgo, $4^2$
:::
:::
### Ganancia por predecir
La desviación de $y$ es 50 y la de los errores de predicción, 30. ¿Por cuánto multiplica eso el valor de tu muestra?
:::respuesta 2.78 0.02
Correcto.
:::
:::si 1.67 raiz-del-tamano
Esa es la razón de desviaciones. El tamaño va con su cuadrado.
:::
:::pista
El tamaño que hace falta va con la varianza, no con la desviación.
:::
:::pista
$(50/30)^2$.
:::
:::solución
$2500/900=2.78$.
:::
### Una regla sin información
Usas $m(x)=0$ para todos. ¿Qué estimador resulta?
:::opciones
- El promedio de tu muestra :: Correcto. Sin predicción, solo queda la corrección.
- Cero :: La corrección suma el promedio de $y_i-0$.
- El promedio del panel :: El panel no entra si la regla no usa nada de él.
:::
:::pista
Reemplaza en la fórmula.
:::
:::solución
$0+\tfrac1n\sum(y_i-0)=\bar y$. Es el estimador que tendrías sin el panel.
:::
### Muestra sorteada sin la respuesta
Tu muestra sorteada mide $x$ pero no preguntó $y$. Solo el panel la tiene. Entonces la estimación es el promedio de $m(x_i)$ en la muestra sorteada. ¿Qué cambió?
:::opciones
- Depende de que la regla del panel valga para todos :: Correcto. Ya no hay con qué corregir.
- Nada, es insesgado igual :: La demostración usó $y_i$ de la muestra sorteada.
- Queda mejor, porque hay más datos :: Hay más datos de quienes se ofrecieron.
:::
:::pista
¿Qué parte de (c) ya no se puede calcular?
:::
:::solución
La primera. Es útil si $x$ explica bien quién se inscribe, y no se puede comprobar con esos datos.
:::
### Indicios de sesgo
El panel da 48 y tu muestra, 42, con errores estándar de 0.5 y 3. ¿Puedes afirmar que el panel tiene sesgo? ¿Qué harías?
:::pista
Compara 6 con el error estándar de la diferencia.
:::
:::solución
El error de la diferencia es $\sqrt{0.25+9}=3.04$, y $6/3.04=1.97$: apenas pasa el corte. Hay indicios, con mucha incertidumbre sobre el tamaño. Lo prudente es mostrar las dos cifras, dar más peso a la sorteada y buscar qué variable separa a los del panel.
:::

## Cuándo no vale
- **Las dos fuentes deben medir lo mismo.** Otra redacción u otro modo es otro sesgo.
- **Si aprendes $m$ con la propia muestra sorteada,** (c) es solo aproximado, y con muchas variables el error estándar sale chico.
- **Con conglomerados y pesos,** el promedio de los errores se pondera y su error estándar se calcula con el diseño.
- **Si las dos muestras son sorteadas y sus listas se cruzan,** el método es otro: [[marco-doble|marcos superpuestos]].
- **Si la primera fuente es algo que ya sabías** y no otra muestra del mismo estudio, la cuenta es la misma y la lectura cambia: [[media-bayes|estimación bayesiana de un promedio]].

## En R
```r
mezcla <- function(se_a, se_b, b) {
  v <- se_a^2; q <- se_b^2 + b^2
  c(peso_panel = v / (v + q), error = sqrt(v * q / (v + q)))
}
mezcla(2.5, 0.5, 4)           # 0.28 2.12

# predecir y corregir
m   <- lm(gasto ~ edad + distrito + trabajo, data = panel)
mU  <- mean(predict(m, registro))
e   <- muestra$gasto - predict(m, muestra)
c(mU + mean(e), sd(e) / sqrt(nrow(muestra)))
```

## Para el informe
:::anota
"Se usó {1:un panel voluntario para predecir} el gasto a partir de edad, distrito y ocupación. La predicción se corrigió con {2:una muestra aleatoria de 400 personas}, que sustenta el margen de error."
1 arriba | el trabajo del panel
2 abajo | el trabajo de la muestra sorteada
:::

## Dónde leerlo
- @lohr(15.3) ordena las maneras de reducir el sesgo de estas muestras.
- Una <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2025001/article/00008-eng.htm" target="_blank" rel="noreferrer">revisión de 2025 en Survey Methodology</a> separa los métodos que combinan de los que usan solo la voluntaria.

## Explícalo sin mirar
1. Por qué juntar las dos bases y promediar es mala idea.
1. Qué hace la muestra sorteada en "predecir y corregir".
1. Por qué una predicción mala no produce sesgo.
1. Qué registro de tu institución podría servir para predecir.
