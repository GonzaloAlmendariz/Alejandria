---
en: nonresponse bias
simbolos: ["φ", NR]
alias: [no respuesta, falta de respuesta, tasa de respuesta, sesgo por no respuesta, rechazo, ausentes, no contesta, missing at random, MAR, propensión a responder, ajuste por no respuesta, nonresponse]
preguntas: ["¿Cuándo sesga que la gente no conteste?", "¿Qué tasa de respuesta es aceptable?", "¿Puedo reemplazar a quien no quiso contestar?"]
respuesta: "Sesga cuando contestar va de la mano con lo que preguntas. Si no hay relación, solo pierdes casos."
formula: '\text{sesgo}\approx\frac{\operatorname{Cov}(\varphi,y)}{\bar\varphi}'
figura: no-responde
apuesta:
  p: "La encuesta A logra que conteste el 80 %. La B, el 30 %. ¿Cuál tiene más sesgo?"
  o: [No se puede saber solo con eso, La B, La A]
  x: "Depende de cuánto se diferencian quienes contestan y quienes no. Una tasa alta pone un límite al daño, pero no lo mide."
confunde:
  - [peso, "El peso del diseño corrige las probabilidades que tú pusiste. Aquí quien decide es la persona."]
  - [sesgo-seleccion, "Es el mismo mecanismo: quién queda en tu tabla no es casualidad."]
---
## Notación
Las cuatro casas gastan 2, 4, 6 y 8. Mientras más gastan, menos abren la puerta.
- $\varphi_i$ | **La probabilidad de que la persona $i$ conteste** si le toca. Se lee "fi". | $0.9,\,0.7,\,0.5,\,0.3$
- $\bar\varphi$ | **La tasa de respuesta esperada.** | $0.6$
- $\bar y_{\mathcal U}$ | **El promedio real,** de todos. | $5$
- $\bar y_\varphi$ | **Hacia dónde va el promedio de quienes contestan.** | $4.17$
- $\operatorname{Cov}(\varphi,y)$ | **La covarianza en la población,** dividida entre $N$. | $-0.5$
- $h,\;W_h$ | **Celda de ajuste,** un grupo que conoces, y su parte de la población. |
- $\bar\varphi_h,\;\operatorname{Cov}_h$ | **Lo mismo, dentro de la celda.** |

## Definición y supuestos
Todos salen sorteados con la misma probabilidad y cada quien contesta con su $\varphi_i$, sin que influyan los demás. Con una muestra grande, el promedio de quienes contestan se acerca a
$$\bar y_\varphi=\frac{\sum_i\varphi_iy_i}{\sum_i\varphi_i}$$

Se supone que:
1. $\bar\varphi>0$ y, para el ajuste, que en cada celda contesta alguien.
1. Quien contesta dice la verdad. Lo contrario es otro problema: [[sensible|preguntar lo que no quieren contestar]].

**Ajustar por celdas** es hacer que cada celda pese su parte real $W_h$, y no la que quedó entre quienes contestaron.

## Teorema
### a. El sesgo es una covarianza
$$\bar y_\varphi-\bar y_{\mathcal U}=\frac{\operatorname{Cov}(\varphi,y)}{\bar\varphi}$$
### b. Si cada quien contesta siempre o nunca
$$\text{sesgo}=(1-\bar\varphi)\,(\bar y_{\text{sí}}-\bar y_{\text{no}})$$
Los promedios son los de quienes contestan y quienes no.
### c. Lo que queda después de ajustar
$$\text{sesgo}=\sum_hW_h\,\frac{\operatorname{Cov}_h(\varphi,y)}{\bar\varphi_h}$$

## Demostración
### 1. Dividir entre $N$
Arriba y abajo, $\bar y_\varphi=\dfrac{\frac1N\sum\varphi_iy_i}{\bar\varphi}$.
### 2. Reconocer la covarianza
El promedio de un producto es el producto de los promedios más la covarianza: $\frac1N\sum\varphi_iy_i=\bar\varphi\,\bar y_{\mathcal U}+\operatorname{Cov}(\varphi,y)$. Divide entre $\bar\varphi$ y resta $\bar y_{\mathcal U}$. **Queda probado (a).**
:::usa covarianza
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$.
:::
:::cuenta En las cuatro casas
$\tfrac14(1.8+2.8+3.0+2.4)=2.5$. La covarianza es $2.5-0.6\cdot5=-0.5$, y el sesgo, $-0.5/0.6=-0.83$.
:::
### 3. Dos clases de personas
Si $\varphi_i$ es 1 o 0, el promedio de quienes contestan es $\bar y_{\text{sí}}$, y el de todos, $\bar\varphi\,\bar y_{\text{sí}}+(1-\bar\varphi)\,\bar y_{\text{no}}$. Réstalos. **Queda probado (b).**
:::usa promedio-grupo
El total es el promedio de los grupos con sus pesos.
:::
### 4. Celda por celda
Con el ajuste, el resultado tiende a $\sum_hW_h\,\bar y_{\varphi h}$, y el valor real es $\sum_hW_h\,\bar y_{\mathcal Uh}$. La diferencia es la suma de los sesgos de cada celda, y a cada uno se le aplica (a). **Queda probado (c).**
:::nota Cuándo desaparece
Basta con que en cada celda todos tengan la misma $\varphi$, o la misma $y$. Por eso sirven las celdas que explican quién contesta **y** lo que preguntas.
:::

## Un ejemplo resuelto
El 60 % de una ciudad vive en casas y contesta el 80 % de las veces. El 40 % vive en edificios y contesta el 40 %. Están de acuerdo con una obra 50 y 30 %. El valor real es $0.6\cdot50+0.4\cdot30=42\,\%$.

**Sin ajustar.** De cada 100 sorteados contestan $48+16=64$. Los de casas son el 75 % de las respuestas y no el 60 %. Sale $0.75\cdot50+0.25\cdot30=45\,\%$.

**Con el teorema.** La covarianza es $0.24+0.048-0.64\cdot0.42=0.0192$, y $0.0192/0.64=0.03$: tres puntos.

**Ajustando por tipo de vivienda** vuelve a 42, si dentro de cada tipo contestar no depende de la opinión. Eso no se puede comprobar con tu propia encuesta.

:::nota Más casos no ayudan
El sesgo no tiene $n$. Con más encuestas, el intervalo se angosta alrededor de 45.
:::

## Problemas
### Las que sí contestaron
Contesta el 70 % de una muestra, y de ellos usa el servicio el 40 %. Una visita especial muestra que, entre quienes no contestaron, lo usa el 20 %. ¿De cuántos puntos es el sesgo de quedarse con los primeros?
:::respuesta 6
Correcto: 40 contra 34.
:::
:::si 20
Esa es la diferencia entre los dos grupos. Falta multiplicarla por la parte que no contestó.
:::
:::si 14
Usaste el 70 %. Va la parte que falta.
:::
:::pista
$(1-0.7)\cdot(40-20)$.
:::
:::solución
$0.3\cdot20=6$. El valor real es $0.7\cdot40+0.3\cdot20=34$.
:::
### El peor caso
Contesta el 80 % y el 50 % de ellos dice que sí. Sin suponer nada de los demás, ¿cuál es el porcentaje más bajo que podría tener toda la población?
:::respuesta 40
Correcto. El más alto es 60. Con los que faltan se puede mover 10 puntos hacia cada lado.
:::
:::si 30
Restaste todo el 20 %. Quienes faltan aportan entre 0 y 20 puntos a un total de 40.
:::
:::pista
¿Y si todos los que faltan dijeran que no?
:::
:::solución
$0.8\cdot50+0.2\cdot0=40$. Es un rango honesto, y no depende del tamaño de la muestra.
:::
### ¿Qué celda elegirías?
Encuesta sobre horas de trabajo. Contestan menos quienes pasan el día fuera. ¿Qué celdas de ajuste ayudan más?
:::opciones
- Situación laboral registrada en el censo :: Correcto. Va con contestar y con lo que preguntas.
- La inicial del apellido :: No tiene que ver con ninguna de las dos cosas.
- El día en que se hizo la visita :: Puede explicar quién contesta, y no lo que trabaja la gente.
:::
:::pista
En (c), la covarianza dentro de la celda tiene que ser casi cero.
:::
:::solución
La primera.
:::
### Reemplazar
Cuando nadie abre, el encuestador pasa a la casa de al lado hasta completar la cuota. ¿Qué se logra?
:::opciones
- Recuperar el tamaño de la muestra, con el mismo sesgo :: Correcto. Entran más personas de las que sí abren.
- Quitar el sesgo, porque se llega a la muestra planeada :: La persona que falta sigue faltando.
- Aumentar la tasa de respuesta :: Se ve mejor en el papel. La tasa se calcula con todos los sorteados al inicio.
:::
:::pista
¿Quién reemplaza a quien trabaja hasta tarde?
:::
:::solución
La primera. Si el reemplazo también estaba en casa, se parece más a quienes contestan que al ausente.
:::
### ¿Puede empeorar?
Da un ejemplo en que ajustar por celdas aumente el sesgo.
:::pista
Busca dos sesgos dentro de las celdas que antes se cancelaban con la diferencia entre celdas.
:::
:::solución
Dos celdas iguales. En A contesta el 50 % y su promedio es 10; en B contesta el 100 % y su promedio es 0. El real es 5. En A, quienes contestan promedian 15. Sin ajustar: $\tfrac{0.5\cdot15+1\cdot0}{1.5}=5$, exacto. Ajustando: $\tfrac{15+0}2=7.5$. Los dos errores se compensaban y corregiste uno. Es raro, y por eso conviene comparar tu resultado con algún dato externo.
:::

## Cuándo no vale
- **La fórmula es para muestras grandes.** Con pocas respuestas el promedio también cambia por azar.
- **No existe un porcentaje mágico de respuesta.** Una tasa de 80 % pone un tope al daño, y nada más.
- **Un supuesto que no se puede ver.** "Dentro de la celda da igual quién contesta" se defiende con argumentos, no con una prueba.

## En R
```r
si   <- c(casa = .50, edificio = .30)
phi  <- c(casa = .80, edificio = .40)
W    <- c(casa = .60, edificio = .40)
weighted.mean(si, W)          # 0.42, real
weighted.mean(si, W * phi)    # 0.45, sin ajustar

# con una base: peso por el inverso de la tasa de su celda
base |> dplyr::mutate(tasa = weighted.mean(contesto, peso),
                      peso_nr = peso / tasa, .by = celda) |>
  dplyr::filter(contesto == 1)
```

## Para el informe
"Respondió el 64 % de los hogares seleccionados. Los pesos se ajustaron por tipo de vivienda, bajo el supuesto de que dentro de cada tipo la respuesta no depende de la opinión sobre la obra."

## Dónde leerlo
@lohr(8.1) explica el sesgo, @lohr(8.4) los mecanismos por los que falta gente y @lohr(8.5), el ajuste por pesos.

## Explícalo sin mirar
1. Por qué una tasa de respuesta baja no siempre sesga.
1. Por qué duplicar la muestra no arregla nada.
1. Qué dos cosas debe explicar una buena celda de ajuste.
1. Qué parte del ajuste es un supuesto que no puedes comprobar.
