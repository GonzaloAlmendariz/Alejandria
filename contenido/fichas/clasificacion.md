---
en: sensitivity, specificity, ROC curve, AUC, classification
simbolos: ["Se", "Sp", "VPP"]
alias: [sensibilidad, especificidad, curva ROC, AUC, área bajo la curva, matriz de confusión, falsos positivos, falsos negativos, valor predictivo, punto de corte, error de inclusión, error de exclusión, focalización, precisión y exhaustividad]
preguntas: ["¿Qué tan bien identifica a los pobres un puntaje?", "¿Qué punto de corte elijo?"]
respuesta: "Al clasificar con un puntaje hay dos errores: dejar fuera a quien correspondía e incluir a quien no. Mover el corte baja uno y sube el otro."
formula: |
  $$\text{VPP}=\frac{\n{1}{\text{Se}\cdot p}}{\text{Se}\cdot p+\n{2}{(1-\text{Sp})(1-p)}}$$
  1 arriba | los pobres que el puntaje señala
  2 abajo | los no pobres que señala por error
  lee | de los señalados, la parte que de verdad cumple es sensibilidad por p, entre eso más uno menos especificidad por uno menos p.
figura: clasificacion
calculadora: clasificacion
confunde:
  - [condicional, "**\"Acierta con el 80 % de los pobres, así que el 80 % de los elegidos es pobre.\"** Es falso. Son dos preguntas distintas, y la segunda depende de cuántos pobres hay."]
  - [kappa, "Kappa compara a dos personas que clasifican, sin saber quién acierta. Aquí hay un dato que se toma como verdadero."]
---
## La idea
Un programa elige hogares con un puntaje. Con una encuesta de ingresos se comprueba después quién era pobre. Hay cuatro grupos:

| | Era pobre | No era pobre |
|:--|:--|:--|
| Elegido | Acierto | Error de inclusión |
| No elegido | Error de exclusión | Acierto |

- **Sensibilidad (Se):** de los pobres, la parte elegida. Lo que falta para 100 % es el error de exclusión.
- **Especificidad (Sp):** de los no pobres, la parte no elegida.
- **Valor predictivo (VPP):** de los elegidos, la parte que era pobre.

En un informe de focalización, "error de inclusión" suele ser la parte de los **elegidos** que no era pobre, es decir $1-\text{VPP}$. Hay que decir entre quiénes se divide.

**El corte se decide, no se calcula.** Bajarlo incluye a más pobres y a más no pobres. La curva ROC dibuja todos los cortes posibles: hacia arriba, los pobres incluidos, y hacia la derecha, los no pobres incluidos. El área debajo, AUC, es la probabilidad de que un pobre elegido al azar tenga un puntaje de pobreza más alto que un no pobre. Con 0.5 no distingue nada.

## Un ejemplo resuelto
Datos inventados: 1000 hogares, 200 pobres. El puntaje elige a 240, y 160 de ellos eran pobres.

| | Pobre | No pobre | Total |
|:--|--:|--:|--:|
| Elegido | 160 | 80 | 240 |
| No elegido | 40 | 720 | 760 |

:::anota
$$\text{Se}=\frac{160}{\n{1}{200}}=0.80,\quad\text{Sp}=\frac{720}{\n{2}{800}}=0.90,\quad\text{VPP}=\frac{160}{\n{3}{240}}=0.67$$
1 abajo | entre los pobres
2 arriba | entre los no pobres
3 abajo | entre los elegidos
:::

Con el mismo puntaje en una zona con solo 5 % de pobres, el valor predictivo baja a 0.30: de cada diez elegidos, siete no serían pobres. El puntaje no empeoró. Hay muchos más no pobres para equivocarse.

El porcentaje de aciertos, 88 %, no ayuda: no elegir a nadie ya acierta en el 80 %.

## Problemas
### Error de exclusión
De 500 hogares pobres, un puntaje deja fuera a 125. ¿Cuál es su sensibilidad?
:::respuesta 0.75
Correcto.
:::
:::si 0.25
Ese es el error de exclusión.
:::
:::pista
Los que sí incluyó, entre los pobres.
:::
:::solución
$375/500=0.75$.
:::
### El mismo puntaje en otra zona
Un puntaje tiene sensibilidad 0.80 y especificidad 0.90. En un distrito, el 5 % de los hogares es pobre. De los elegidos, ¿qué parte es pobre?
:::respuesta 0.296 0.003
Correcto.
:::
:::si 0.8
Esa es la parte de los pobres que es elegida. Se pregunta al revés.
:::
:::si 0.04
Esos son los pobres elegidos entre todos los hogares. Falta dividir entre los elegidos.
:::
:::pista
De 1000 hogares: 50 pobres y 950 que no.
:::
:::solución
Elige a 40 de los 50 pobres y a 95 de los 950 que no lo son. $40/135=0.296$.
:::
### Elección del corte
Un programa de alimentación infantil tiene fondos de sobra, y dejar fuera a un niño desnutrido es grave. ¿Qué corte conviene?
:::opciones
- Uno que incluya a más hogares, aunque entren algunos que no lo necesitan :: Correcto. Cuando excluir cuesta más que incluir, se acepta más error de inclusión.
- El que da más aciertos en total :: Ese corte trata los dos errores como iguales.
- El punto de la curva ROC más cercano a la esquina :: También supone que los dos errores cuestan lo mismo.
:::
:::pista
¿Los dos errores cuestan lo mismo?
:::
:::solución
Se calcula el costo de cada error, o se acuerda con el programa cuántos no pobres se acepta incluir por cada pobre más. Eso define el corte.
:::

## Cuándo no vale
- **Si el dato verdadero también tiene error,** como el gasto declarado, parte de los "errores" son de la encuesta.
- **Si se mide en los mismos datos con que se armó el puntaje,** sale demasiado bien. Hace falta [[validacion-cruzada|datos apartados]].
- **La AUC no dice si las probabilidades son correctas,** solo si ordena bien. Un puntaje puede ordenar perfecto y predecir 5 % donde es 30 %.
- **En una encuesta,** las cuatro casillas se calculan con los pesos.
- **Para informar un porcentaje** no basta con que el puntaje acierte casi siempre. El error se corrige aparte: [[corregir-clasificacion]].
- **No dice qué corte usar.** Depende de cuánto cuesta cada error: [[punto-corte]].
- **Con muy pocos casos positivos** no hace falta balancear la base: [[resultado-raro]]. Para comparar grupos está [[equidad-modelo]].
- **Encontrar más casos no es salvar más gente:** [[deteccion-temprana]].

## En R
```r
vpp <- function(se, sp, p) se * p / (se * p + (1 - sp) * (1 - p))
round(c(vpp(0.8, 0.9, 0.20), vpp(0.8, 0.9, 0.05)), 3)     # 0.667 0.296
m <- glm(am ~ wt, family = binomial, data = mtcars); p <- fitted(m)
mean(outer(p[mtcars$am == 1], p[mtcars$am == 0], ">"))    # 0.93: la AUC
# con pesos: svytable(~elegido + pobre, diseno). Con curva: pROC::roc()
```

## Para el informe
"El puntaje llega al 80 % de los hogares pobres. Uno de cada tres elegidos no es pobre. En los distritos con poca pobreza serían siete de cada diez, y ahí conviene agregar una visita de verificación."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8831439" target="_blank" rel="noreferrer">Una introducción a la curva ROC</a>, en inglés: qué mide el área y cómo se elige el corte.
