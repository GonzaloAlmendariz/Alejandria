---
en: interviewer workload, interviewer design effect
simbolos: ["ρ_e", "ρ_c", "m*"]
alias: [número de encuestadores, carga por persona, tamaño del equipo de campo, interviewer workload, efecto conjunto de zona y encuestador]
preguntas: ["¿Cuánta gente contrato para el campo?", "¿Es mejor un equipo chico que haga muchas entrevistas?"]
respuesta: "Cada encuestador deja una huella en lo que recoge. Con pocos encuestadores esa huella no se compensa, y hacer más entrevistas con el mismo equipo ayuda poco."
formula: |
  $$\text{deff}=1+\n{1}{(b-1)\rho_c}+\n{2}{(m-1)\rho_e}$$
  1 abajo | vecinos que se parecen
  2 arriba | respuestas que recoge la misma persona
  lee | el efecto de diseño es uno, más lo que repiten los vecinos, más lo que repite cada encuestador.
figura: cuantos-encuestadores
apuesta:
  p: "Hay 20 encuestadores y 1200 entrevistas, diez por manzana. ¿Qué mejora más el resultado?"
  o: ["Las mismas 1200 con 40 encuestadores", "Hacer 1800 con los mismos 20", "Da lo mismo"]
  x: "Con 40 personas equivalen a 591 entrevistas simples. Con 1800 y los mismos 20, a 557, y se paga medio campo más."
confunde:
  - [optimo-manzana, "**\"El tamaño de la muestra se decide sin mirar cuánta gente la recoge.\"** Es falso: con un equipo fijo hay un error que no baja. En la otra ficha se reparten las entrevistas entre manzanas. Aquí, entre personas."]
---
## Notación
Una encuesta inventada: 1200 entrevistas, diez por manzana, con 20 encuestadores.

- $n$ | **Entrevistas.** | $1200$
- $b$ | **Entrevistas por manzana.** Las hace una sola persona. | $10$
- $m$ | **Entrevistas por encuestador.** | $60$
- $G$ | **Encuestadores.** | $20$
- $\rho_c$ | **Parecido entre vecinos** de una manzana. | $0.05$
- $\rho_e$ | **Parecido entre respuestas que recoge la misma persona.** | $0.02$
- $C_e$ | **Costo de sumar a un encuestador:** capacitarlo, equiparlo y trasladarlo. | $1200$ soles
- $C$ | **Costo de cada entrevista.** | $40$ soles
- $A$ | **Un nombre corto** para $1+(b-1)\rho_c-\rho_e$. | $1.43$
- $m^*$ | **La carga que da más precisión por sol.** | $46$

### Símbolos de fichas anteriores
- $\sigma^2$ | **Varianza** de la respuesta en la población. |
- $\text{deff}$ | **Efecto de diseño:** cuántas veces crece la varianza frente a una muestra simple. |

## Definición y supuestos
Una respuesta tiene tres partes que varían: la persona, su manzana y quién le preguntó. Dos respuestas se parecen según lo que comparten:

| Comparten | Correlación |
|:--|--:|
| Manzana y encuestador | $\rho_c+\rho_e$ |
| Solo encuestador | $\rho_e$ |
| Nada | $0$ |

1. Cada manzana la hace una sola persona.
1. Las manzanas se reparten al azar entre los encuestadores.
1. Todos hacen el mismo número de entrevistas.

El segundo casi nunca se cumple. Si cada uno trabaja en su barrio, no se puede saber qué parte del parecido es suya: [[reparto-encuestadores|reparto cruzado]].

## Teorema
### a. Efecto de diseño con las dos huellas
$$\text{deff}=1+(b-1)\rho_c+(m-1)\rho_e$$
### b. Un piso para un equipo fijo
:::anota
$$V(\bar y)>\frac{\sigma^2\rho_e}{\n{1}{G}}$$
1 abajo | solo baja con más encuestadores
:::
### c. Carga que más rinde
:::anota
$$m^*=\sqrt{\n{1}{\frac{C_e}{C}}\cdot\frac{A}{\n{2}{\rho_e}}}$$
1 arriba | contratar es caro: más carga
2 abajo | huella fuerte: menos carga
:::

## Demostración
**El plan.** Se cuentan las parejas de entrevistas que comparten algo y se suma lo que aporta cada una. Eso da (a). Al hacer crecer $n$ con el equipo fijo sale (b). Para (c) se multiplica el costo por la varianza y se busca el mínimo.

### 1. Parejas que comparten algo
La varianza de un promedio suma las de cada entrevista y las covarianzas de todas las parejas. Para una entrevista hay $b-1$ de su misma manzana y $m-b$ más del mismo encuestador:
$$V(\bar y)=\frac{\sigma^2}{n}\bigl[1+(b-1)(\rho_c+\rho_e)+(m-b)\rho_e\bigr]$$
Los dos términos con $\rho_e$ se juntan en $(m-1)\rho_e$. **Queda probado (a).**
:::usa covarianza b
La varianza de una suma son las varianzas más dos veces cada covarianza.
:::
:::cuenta El ejemplo
$1+9\cdot0.05+59\cdot0.02=2.63$. Las 1200 equivalen a $1200/2.63=456$.
:::
### 2. Más entrevistas con el mismo equipo
Como $n=Gm$, el término del encuestador es
$$\frac{\sigma^2(m-1)\rho_e}{Gm}=\frac{\sigma^2\rho_e}{G}\Bigl(1-\frac1m\Bigr)$$
Cuando $m$ crece se acerca a $\sigma^2\rho_e/G$ y no a cero. A eso se suma $\frac{\sigma^2[1+(b-1)\rho_c]}{Gm}$, que es más grande que lo que falta, $\frac{\sigma^2\rho_e}{Gm}$. Por eso la varianza queda siempre por encima del piso. **Queda probado (b).**
:::usa deff c
Lo mismo pasa con las manzanas: hay un límite que no depende de cuántas se hagan dentro.
:::
:::cuenta El ejemplo
Para un porcentaje de 50 %, $\sigma^2=0.25$. El piso es $0.25\cdot0.02/20=0.00025$, un error estándar de 1.6 puntos. El margen no baja de 3.1 ni con un millón de entrevistas.
:::
### 3. Costo por varianza
Cada entrevista cuesta $\frac{C_e}{m}+C$. El efecto de diseño es $A+m\rho_e$. Se multiplican:
$$\frac{C_eA}{m}+C_e\rho_e+CA+C\rho_em$$
Los dos del medio no dependen de $m$. El primero baja y el último sube. Su suma es mínima cuando son iguales:
$$\frac{C_eA}{m}=C\rho_em$$
De ahí se despeja $m^*$. **Queda probado (c).**
:::usa optimo-manzana b
Una suma de algo que baja como $1/m$ y algo que sube como $m$ tiene un solo mínimo.
:::
:::cuenta El ejemplo
$\sqrt{\frac{1200}{40}\cdot\frac{1.43}{0.02}}=\sqrt{2145}\approx46$. Para 1200 entrevistas son 26 personas.
:::

## Un ejemplo resuelto
Es la misma encuesta inventada. Se comparan tres planes:

| Plan | Efecto de diseño | Equivalen a |
|:--|--:|--:|
| 20 personas, 1200 entrevistas | 2.63 | 456 |
| 40 personas, 1200 entrevistas | 2.03 | 591 |
| 20 personas, 1800 entrevistas | 3.23 | 557 |

:::anota
$$1+9\cdot0.05+\n{1}{29}\cdot0.02=2.03$$
1 abajo | con 40 personas, 30 entrevistas cada una
:::
**Duplicar el equipo rinde más que hacer 600 entrevistas más.** Con los costos de la ficha, contratar a 20 personas más cuesta 24 000 soles, y 600 entrevistas también.

**¿Qué valor de $\rho_e$ se usa?** Depende de la pregunta. En una encuesta agropecuaria de Sudán fue 0.027 en las preguntas fáciles y 0.207 en las que pedían cuentas o memoria. En promedio los encuestadores pesaron más que las zonas: 0.161 contra 0.099. Ahí las personas no se repartieron al azar, así que una parte puede ser del lugar.

## Problemas
### Efecto de las dos huellas
Se hacen 8 entrevistas por manzana y 40 por encuestador. La correlación entre vecinos es 0.05 y la del encuestador, 0.02. ¿Cuál es el efecto de diseño?
:::respuesta 2.13
Correcto. Más de la mitad del aumento viene de los encuestadores.
:::
:::si 1.35
Contaste solo a los vecinos.
:::
:::si 1.78
Contaste solo a los encuestadores.
:::
:::pista
$7\cdot0.05$ y $39\cdot0.02$.
:::
:::solución
$$1+7\cdot0.05+39\cdot0.02=2.13$$
:::
### Piso de un equipo
Un equipo de 25 personas mide un porcentaje cercano a 50 %, con una correlación por encuestador de 0.04. ¿De cuántos puntos es el error estándar que no baja, por muchas entrevistas que hagan?
:::respuesta 2
Correcto. El margen no baja de 4 puntos.
:::
:::si 10
Falta dividir entre los 25 encuestadores.
:::
:::si 0.04
Es la varianza, llevada a porcentaje. Falta la raíz.
:::
:::pista
La raíz de $0.25\cdot0.04/25$, en porcentaje.
:::
:::solución
$$100\sqrt{\frac{0.25\cdot0.04}{25}}=2$$
:::
### Carga que más rinde
Sumar a una persona cuesta 800 soles y cada entrevista, 40. Se hacen 10 por manzana, con correlación de 0.05 entre vecinos y 0.02 por encuestador. ¿Cuántas entrevistas conviene dar a cada uno? Redondea al entero.
:::respuesta 38 0.5
Correcto.
:::
:::si 1430
Falta la raíz.
:::
:::si 5
Falta dividir entre 0.02.
:::
:::pista
$A=1.43$ y $800/40=20$.
:::
:::solución
$$\sqrt{20\cdot\frac{1.43}{0.02}}\approx38$$
:::
### Un encuestador por región
Para ahorrar viajes, cada región la hace una sola persona. En una región la confianza en el municipio sale 15 puntos más baja. ¿Qué se puede decir?
:::opciones
- No se sabe si es la región o quien preguntó :: Correcto. Las dos cosas cambian juntas y ninguna cuenta las separa después.
- Que en esa región confían menos :: Puede ser, y también puede ser el tono de quien entrevista.
- Que hay que hacer más entrevistas ahí :: Las haría la misma persona.
:::
:::pista
¿Qué más cambia al cambiar de región?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La persona contesta sola,** en papel o en pantalla. No hay encuestador que deje huella.
- **No se conoce $\rho_e$.** Se prueba con 0.01, 0.03 y 0.10 y se ve si la decisión cambia.
- **Más gente significa menos control.** Con el doble de personas y los mismos supervisores, la huella de cada una puede crecer.
- **La misma persona se equivoca siempre igual que las demás.** Si toda la capacitación enseñó mal una pregunta, es un sesgo, y no baja con más encuestadores.

## En R
```r
deff <- function(b, m, rc = .05, re = .02) 1 + (b - 1) * rc + (m - 1) * re
d <- c(deff(10, 60), deff(10, 30), deff(10, 90))
round(rbind(d, equivalen = c(1200, 1200, 1800) / d), 2)      # 2.63 2.03 3.23; 456.27 591.13 557.28
carga <- function(ce, c, b, rc, re) sqrt(ce / c * (1 + (b - 1) * rc - re) / re)
round(c(carga(1200, 40, 10, .05, .02), carga(800, 40, 10, .05, .02)), 1)   # 46.3 37.8
round(c(deff(8, 40), 100 * sqrt(.25 * .04 / 25), 196 * sqrt(.25 * .02 / 20)), 2)   # 2.13 2.00 3.10
```

## Para el informe
:::anota
"Trabajaron {1:40 encuestadores, con un máximo de 30 entrevistas cada uno}. El efecto de diseño, {2:contando zona y encuestador, se calculó en 2.0}. {3:Las manzanas se repartieron al azar dentro de cada distrito}."
1 arriba | un dato que casi nunca se informa
2 abajo | las dos huellas
3 abajo | lo que permite medirlas
:::

## Dónde leerlo
- <a href="https://openknowledge.worldbank.org/bitstreams/440e0255-f1b9-51bc-82bd-bda4220bd532/download" target="_blank" rel="noreferrer">Etang, Fuje y Root (2022)</a>, abierto y en inglés. La encuesta de Sudán, pregunta por pregunta.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9983757" target="_blank" rel="noreferrer">Artículo sobre efectos del encuestador</a>, abierto y en inglés. Valores de varias encuestas y una manera de medirlos sin repartir al azar.
- <a href="https://ccsg.isr.umich.edu/chapters/interviewer-recruitment-selection-and-training/appendix-a" target="_blank" rel="noreferrer">Guía de encuestas entre países, Universidad de Michigan</a>, abierta y en inglés. La cuenta para un solo efecto.

## Explícalo sin mirar
1. Por qué dos respuestas recogidas por la misma persona se parecen.
1. Qué parte del error no baja con más entrevistas.
1. Qué hace subir y qué hace bajar la carga que conviene.
1. Por qué no sirve un encuestador por región.
:::modelo Qué parte del error no baja con más entrevistas.
No baja la parte que deja cada encuestador, si el equipo sigue siendo el mismo.
- Cada persona corre sus respuestas un poco hacia un lado.
- Al promediar, esas huellas se compensan entre encuestadores y no entre entrevistas.
- El piso es la varianza por la correlación, entre el número de encuestadores.
falta | Decir que se arregla con más encuestadores o con mejor capacitación.
:::
