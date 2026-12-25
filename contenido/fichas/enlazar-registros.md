---
en: probabilistic record linkage, Fellegi-Sunter model
simbolos: ["m_j", "u_j", "O_0"]
alias: [enlace de registros, vinculación de registros, record linkage, Fellegi-Sunter, cruce por nombre, coincidencia difusa, fuzzy matching, emparejar nombres, distancia de edición, entity resolution]
preguntas: ["¿Cómo cruzo dos listas que solo tienen nombres?", "¿José Quispe de una lista es el mismo de la otra?"]
respuesta: "Cada dato que coincide suma a favor de que sean la misma persona, y cada uno que difiere, en contra. Lo raro pesa más que lo común."
formula: |
  $$\text{ventaja}=\n{1}{O_0}\cdot\prod_j\n{2}{\frac{m_j}{u_j}}$$
  1 arriba | la que había antes de comparar
  2 abajo | cuánto dice cada dato que coincide
  lee | la ventaja de que sean la misma persona es la inicial por el producto de lo que aporta cada dato.
figura: enlazar-registros
calculadora: enlazar-registros
apuesta:
  p: "Una encuesta de 100 personas se cruza con un padrón de 1000 donde están todas. Tomas una pareja al azar, una fila de cada lista. ¿Qué probabilidad hay de que sean la misma persona?"
  o: ["1 en 1000", "1 en 100", "1 en 10"]
  x: "Cada persona de la encuesta se puede comparar con 1000 del padrón, y solo una es ella."
confunde:
  - [captura, "Ahí se cruzan dos listas para estimar cuánta gente falta en ambas. Ese cálculo depende de que el enlace esté bien hecho."]
---
## Notación
Dos listas tienen a las mismas cuatro personas, una por casa. Para enlazarlas solo está la inicial del nombre.
- $j$ | **Un dato que se compara:** apellido, año de nacimiento, sexo. | la inicial
- $m_j$ | **Probabilidad de que el dato coincida si es la misma persona.** Baja de 1 por errores al escribir. | $0.9$
- $u_j$ | **Probabilidad de que coincida si son personas distintas.** Es la casualidad. | $0.1$
- $O_0$ | **Ventaja inicial:** parejas verdaderas entre parejas falsas, antes de mirar nada. | $4/12=1/3$
- $\prod_j$ | **Multiplicar** todos los factores, uno por dato. |
- $p$ | **Probabilidad de que sean la misma,** después de comparar. $p_i$ es la de la pareja $i$. | $0.75$
- $c$ | **El corte:** se aceptan las parejas con $p$ mayor. | $0.7$
- $D$ | **Lo que se vio al comparar,** todos los datos juntos. |
- $\log_2$ | **Cuántas veces hay que duplicar** 1 para llegar a un número. $\log_2 8=3$. |

### Símbolos de fichas anteriores
- $P(A\mid B)$ | **Probabilidad de $A$ si ocurrió $B$.** |

## Definición y supuestos
La **ventaja** compara lo que está a favor con lo que está en contra. Con probabilidad $p$, es $p/(1-p)$. De vuelta, $p=\text{ventaja}/(1+\text{ventaja})$. Una ventaja de 3 es 3 a 1, o 75 %.

Se comparan parejas, una fila de cada lista. Se supone que:
1. En cada lista una persona está una sola vez.
1. **Los datos son independientes entre sí,** tanto en las parejas verdaderas como en las falsas. Es lo que más falla: distrito y provincia dicen casi lo mismo.
1. $m_j$ y $u_j$ se conocen, o se estiman con una muestra revisada a mano.

## Teorema
### a. Cada dato multiplica
Si coinciden todos los datos,
:::anota
$$\text{ventaja}=\n{1}{O_0}\cdot\frac{m_1}{u_1}\cdot\frac{m_2}{u_2}\cdots$$
1 abajo | casi siempre muy chica
:::
Un dato que no coincide aporta otro factor:
:::anota
$$\frac{\n{1}{1-m_j}}{\n{2}{1-u_j}}$$
1 arriba | la misma persona, con un error al escribir
2 abajo | dos personas distintas, que es lo normal
:::
### b. En pesos, se suma
Con logaritmos, cada dato tiene un peso que se suma o se resta:
:::anota
$$\log_2\text{ventaja}=\log_2O_0+\sum_j\n{1}{\log_2\frac{m_j}{u_j}}$$
1 abajo | un punto más duplica la ventaja
:::
### c. Los errores que se aceptan
Si se aceptan solo las parejas con probabilidad mayor que un corte $c$, la parte equivocada que se espera entre las aceptadas es menor que $1-c$.

## Demostración
**El plan.** (a) es el teorema de Bayes escrito como ventaja: el denominador, que es lo más difícil, desaparece al dividir. (b) sale de que el logaritmo convierte productos en sumas. En (c) se promedia la probabilidad de error de cada pareja aceptada.

### 1. Bayes para las dos posibilidades
Sea $D$ lo que se vio al comparar. Se escribe Bayes para "es la misma" y para "son distintas":
:::anota
$$\begin{aligned}P(\text{misma}\mid D)&=\frac{P(D\mid\text{misma})\,P(\text{misma})}{\n{1}{P(D)}}\\[4pt]P(\text{distintas}\mid D)&=\frac{P(D\mid\text{distintas})\,P(\text{distintas})}{P(D)}\end{aligned}$$
1 abajo | es igual en las dos
:::

Al dividir la primera entre la segunda, $P(D)$ se cancela:
$$\text{ventaja}=\frac{P(\text{misma})}{P(\text{distintas})}\cdot\frac{P(D\mid\text{misma})}{P(D\mid\text{distintas})}$$
:::usa condicional
Es el teorema de Bayes, usado dos veces con el mismo $D$.
:::
:::casas
La ventaja inicial es $4/12=1/3$. Hay 16 parejas posibles y 4 son verdaderas.
:::
### 2. Un factor por dato
Como los datos son independientes, la probabilidad de verlos todos es el producto de cada una. Arriba queda $m_1m_2\cdots$ y abajo, $u_1u_2\cdots$. Si un dato no coincide, se usa la probabilidad de no coincidir, $1-m_j$ y $1-u_j$. **Queda probado (a).**
:::usa independencia
La probabilidad de que ocurran cosas independientes es el producto.
:::
:::casas
Si la inicial coincide, el factor es $0.9/0.1=9$ y la ventaja, $9/3=3$: 75 %. Si no coincide, $0.1/0.9=1/9$ y la ventaja baja a $1/27$: 3.6 %.
:::
### 3. De productos a sumas
El logaritmo de un producto es la suma de los logaritmos. Al aplicarlo a (a) sale (b). **Queda probado (b).**
:::casas
$\log_2(1/3)+\log_2 9=-1.58+3.17=1.58$. Y $2^{1.58}=3$, la ventaja de antes.
:::
### 4. El error entre las aceptadas
Cada pareja aceptada tiene probabilidad $p_i>c$ de ser verdadera, así que se equivoca con probabilidad $1-p_i<1-c$. La parte equivocada que se espera es el promedio de esos números:
:::anota
$$\frac{1}{\n{1}{n}}\sum_i(1-p_i)<\n{2}{1-c}$$
1 abajo | parejas aceptadas
2 arriba | un promedio no pasa el tope de sus partes
:::

**Queda probado (c).**
:::usa esperanza
El promedio esperado de aciertos y errores es la suma de sus probabilidades, entre cuántos son.
:::
:::casas
Con un corte de 0.7 se aceptan las parejas con la misma inicial, que tienen 0.75. Se espera que una de cada cuatro esté mal: menos que 30 %.
:::

## Un ejemplo resuelto
Se cruzan 100 encuestados con un padrón de 1000 donde están todos. Hay 100 000 parejas y 100 verdaderas: la ventaja inicial es $100/99\,900=1/999$.

| Dato | $m$ | $u$ | Si coincide | Si no coincide |
|:--|--:|--:|--:|--:|
| Apellido | 0.95 | 0.01 | 95 | 0.051 |
| Año de nacimiento | 0.96 | 0.02 | 48 | 0.041 |
| Sexo | 0.99 | 0.50 | 1.98 | 0.020 |
| Distrito | 0.90 | 0.05 | 18 | 0.105 |

**Coinciden los cuatro:**
:::anota
$$\frac{1}{999}\cdot\n{1}{95\cdot48\cdot1.98\cdot18}=\n{2}{162.7}$$
1 abajo | los cuatro factores
2 arriba | 163 a 1: probabilidad de 99.4 %
:::

**Todo coincide menos el distrito:** el 18 se cambia por 0.105. La ventaja baja a 0.95 y la probabilidad, a 49 %. Puede ser alguien que se mudó o dos personas distintas. **Esa es la zona que se revisa a mano.**

Con el sexo se aprende casi nada cuando coincide y mucho cuando no.

## Problemas
### Fuerza de un dato
El año de nacimiento coincide en 90 % de las parejas verdaderas y en 3 % de las falsas. ¿Por cuánto multiplica la ventaja cuando coincide?
:::respuesta 30 0.1
Correcto.
:::
:::si 0.87
Las restaste. La ventaja se multiplica por el cociente.
:::
:::pista
$m/u$.
:::
:::solución
$0.90/0.03=30$.
:::
### Probabilidad de ser la misma
La ventaja inicial es 1 a 200. Coinciden dos datos, con factores 50 y 20. ¿Qué probabilidad hay de que sean la misma persona?
:::respuesta 83.3 % 0.1
Correcto.
:::
:::si 5
Esa es la ventaja. Falta pasarla a probabilidad.
:::
:::si 25.9
Sumaste los factores. Se multiplican.
:::
:::pista
Ventaja: $50\cdot20/200$. Después, ventaja entre uno más ventaja.
:::
:::solución
Ventaja de 5. Probabilidad: $5/6=83.3\,\%$.
:::
### Apellido común
Coincide el apellido Quispe en una pareja y Bustíos en otra. Todo lo demás es igual. ¿Cuál tiene más probabilidad de ser la misma persona?
:::opciones
- La de Bustíos, porque es menos común coincidir en él por casualidad :: Correcto. $u$ es menor, y el factor $m/u$ crece.
- La de Quispe, porque hay más :: Justamente por eso coincidir dice poco.
- Igual: en las dos coincide el apellido :: Un solo $u$ para todos los apellidos es una simplificación. Los programas permiten ajustarlo.
:::
:::pista
¿En cuál es más fácil que coincidan dos desconocidos?
:::
:::solución
Si 1 de cada 40 personas se apellida Quispe y 1 de cada 20 000 se apellida Bustíos, el segundo pesa 500 veces más.
:::
### Teléfono vacío
En una pareja, el teléfono está vacío en una de las listas. ¿Qué aporta?
:::opciones
- Nada: ni a favor ni en contra :: Correcto. El factor es 1. No se sabe si coincidiría.
- En contra, porque no coincide :: Vacío no es distinto. Castigaría a quien no dio su teléfono.
- A favor, si en las dos está vacío :: Dos vacíos no son el mismo número.
:::
:::pista
¿Qué se vio al comparar?
:::
:::solución
Es un error frecuente al programarlo: hay que tratar el vacío como un tercer caso, aparte de coincide y no coincide.
:::
### Dato que no sirve
Demuestra que si $m_j=u_j$, comparar ese dato no cambia la probabilidad, coincida o no.
:::pista
Calcula los dos factores posibles.
:::
:::solución
Si coincide, el factor es $m_j/u_j=1$. Si no, $(1-m_j)/(1-u_j)=1$. La ventaja se multiplica por 1 en ambos casos. Un dato sirve solo si coincide más en las parejas verdaderas que en las falsas.
:::

## Cuándo no vale
- **Si hay un código común,** se usa el código. Esto es para cuando no lo hay o falta en muchos casos.
- **Si los datos repiten información,** como distrito y provincia, la ventaja sale exagerada. Se usa uno, o los dos como uno solo.
- **Los nombres rara vez coinciden letra por letra.** Se compara qué tan parecidos son: "Quispe" y "Quizpe" difieren en una letra. Se define un nivel intermedio, con su propio $m$ y $u$.
- **Con listas grandes no se comparan todas las parejas.** Dos listas de 100 000 dan 10 000 millones. Se comparan solo las del mismo distrito o año, y se pierde a quien tiene mal ese dato.
- **Los que no se enlazan no son al azar.** Suelen fallar más los nombres indígenas, las mujeres que cambiaron de apellido y quienes se mudan. Se informa quiénes quedaron fuera.
- **Es un tratamiento de datos personales.** Hace falta permiso o una base legal: [[anonimizar]].

## En R
```r
m <- c(.95, .96, .99, .90); u <- c(.01, .02, .50, .05); O0 <- 100 / 99900
enlace <- function(igual) { O <- O0 * prod(ifelse(igual == 1, m / u, (1 - m) / (1 - u))); c(ventaja = O, prob = O / (1 + O)) }
rbind(enlace(c(1, 1, 1, 1)), enlace(c(1, 1, 1, 0)))                      # 162.7 y 0.994; 0.951 y 0.487
adist("Quispe", "Quizpe")                                                # 1 letra de diferencia
```
El paquete `fastLink` estima $m$ y $u$ de los propios datos. En Python, `splink` hace lo mismo con listas de millones.

## Para el informe
"Las listas se cruzaron por apellido, año de nacimiento, sexo y distrito. Se aceptaron las parejas con probabilidad mayor que 95 % y se revisaron a mano las 41 dudosas. Se enlazó al 88 % de los encuestados. Entre los no enlazados hay más personas de la sierra."

## Dónde leerlo
<a href="https://moj-analytical-services.github.io/splink/topic_guides/theory/fellegi_sunter.html" target="_blank" rel="noreferrer">La guía de Splink</a>, del Ministerio de Justicia del Reino Unido, en inglés: el modelo explicado con pesos que se suman. Más completo y más técnico, <a href="https://arxiv.org/pdf/2008.04443" target="_blank" rel="noreferrer">(Almost) All of Entity Resolution</a>, de Binette y Steorts.

## Explícalo sin mirar
1. Qué son $m$ y $u$, con el apellido como ejemplo.
1. Por qué la ventaja inicial es tan baja.
1. Por qué coincidir en el sexo dice poco.
1. Qué se hace con las parejas dudosas.
:::modelo Por qué coincidir en el sexo dice poco.
Porque dos desconocidos coinciden en el sexo la mitad de las veces. Si son la misma persona coinciden casi siempre, así que la ventaja apenas se duplica. En cambio, si el sexo no coincide, casi seguro son personas distintas, porque ese dato rara vez se escribe mal. Un apellido poco común es lo contrario: coincidir en él dice mucho.
- Dos desconocidos coinciden la mitad de las veces.
- La ventaja se multiplica por algo menos de 2.
- Si no coincide, pesa mucho en contra.
falta | Decir que el sexo no sirve para nada al enlazar.
:::
