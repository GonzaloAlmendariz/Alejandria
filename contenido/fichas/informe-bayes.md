---
en: reporting a Bayesian analysis
simbolos: []
alias: [informe bayesiano, reporte de un análisis bayesiano, intervalo creíble en un informe, BARG, Bayesian reporting]
preguntas: ["¿Cómo cuento un resultado bayesiano a un cliente?", "¿Qué no puede faltar en un informe bayesiano?"]
respuesta: "Se dice qué se creía antes y por qué, cuánto pesó, cuál es el resultado con su intervalo y qué cambia con otra previa razonable."
formula: |
  $$P(\n{1}{p>0.35}\mid\n{2}{\text{datos y previa}})$$
  1 arriba | la pregunta del cliente
  2 abajo | siempre depende de las dos cosas
  lee | la probabilidad de que p pase de 35 por ciento, dados los datos y la previa.
confunde:
  - [intervalo, "**\"Intervalo creíble es otro nombre del intervalo de confianza.\"** Es falso. Del creíble se dice que contiene el valor con 95 % de probabilidad, si se acepta la previa. Del de confianza se dice que el método acierta 95 de cada 100 veces."]
---
## La idea
La ventaja de este tipo de análisis es que contesta lo que el cliente pregunta: "hay un 77 % de probabilidad de que más de 35 % conozca el programa". El precio es que esa frase tiene un supuesto adentro, y el lector debe poder verlo.

**Seis cosas que no pueden faltar:**
1. **Por qué se usó.** Había información anterior, pocos datos o una decisión que tomar.
1. **La previa y de dónde sale,** con su peso en entrevistas.
1. **Cómo se calculó.** Una fórmula exacta o cadenas; si son cadenas, $\hat R$ y muestras efectivas.
1. **Que el modelo se parece a los datos,** con una comprobación.
1. **El resultado con su intervalo,** no solo una probabilidad.
1. **Qué pasa con otras previas.** Es la parte que más se omite y la que más convence.

**En el texto principal van tres frases y un cuadro.** Lo demás, en el anexo metodológico.

## Un ejemplo resuelto
En una encuesta de 150 personas, 60 conocen el programa. La encuesta anterior dio 30 %.

| Previa | Vale | Resultado | Intervalo de 95 % | Prob. de pasar de 35 % |
|:--|--:|--:|--:|--:|
| Plana | 2 | 40.1 % | 32.5 a 48.0 | 0.90 |
| Encuesta anterior (30 %) | 50 | 37.5 % | 30.9 a 44.3 | 0.77 |
| Escéptica (10 %) | 50 | 32.5 % | 26.2 a 39.1 | 0.22 |

Las tres frases:
1. "Conoce el programa el 37.5 % de la población, con un intervalo creíble de 95 % de 31 a 44 %."
1. "La probabilidad de haber pasado la meta de 35 % es 0.77."
1. "El cálculo da a la encuesta anterior el peso de 50 entrevistas. Sin ella, la probabilidad sería de 0.90. Solo con una previa que suponga 10 % de conocimiento bajaría de la mitad."

El cliente ve cuánto depende la conclusión de lo que se supuso, y puede decir qué previa le parece justa.

## Problemas
### Frase para un intervalo creíble
¿Cuál frase es correcta para un intervalo creíble de 31 a 44 %?
:::opciones
- "Con la previa usada, hay 95 % de probabilidad de que el valor real esté entre 31 y 44 %" :: Correcto. Es lo que mucha gente cree que dice el de confianza.
- "En 95 de cada 100 encuestas el resultado saldría entre 31 y 44 %" :: Eso sería una predicción de encuestas nuevas, y su rango es más ancho.
- "El 95 % de la población está entre 31 y 44 %" :: El intervalo es para una proporción, no para las personas.
:::
:::pista
¿De qué se habla: del valor real, de otra encuesta o de las personas?
:::
:::solución
La condición "con la previa usada" se puede poner una sola vez, en la nota del cuadro.
:::
### Efecto de una previa
Con la previa plana, la probabilidad de pasar la meta es 0.90. Con la elegida, 0.77. ¿Cuántos puntos baja por la previa?
:::respuesta 13 puntos
Correcto.
:::
:::pista
Se restan las dos probabilidades.
:::
:::solución
$90-77=13$ puntos. Si el cliente exige 0.80 para actuar, la previa decide, y hay que decírselo.
:::
### Omisión en un cuadro
Un informe presenta: "Efecto: 4.2 puntos. Probabilidad de que sea positivo: 0.96". ¿Qué falta con más urgencia?
:::opciones
- La previa y qué pasa con otra :: Correcto. Sin eso no se sabe si el 0.96 viene de los datos o de lo que se creía antes.
- El valor p :: Responde otra pregunta y no aclara esta.
- Más decimales :: La duda está en los supuestos, no en el redondeo.
:::
:::pista
¿De qué dos cosas depende esa probabilidad?
:::
:::solución
También falta el intervalo. Un efecto con 0.96 de ser positivo puede ir de casi cero a 8 puntos.
:::

## Cuándo no vale
- **"Probabilidad de 0.97" no es significancia.** No se escribe "significativo con 97 %".
- **Un cliente que pide comparar con años anteriores** necesita el mismo método en todos. Cambiar de uno a otro mueve las cifras.
- **Si el marco del estudio exige pruebas clásicas,** como en una evaluación registrada, este análisis va como complemento.

## En R
```r
previas <- list(plana = c(1, 1), anterior = c(15, 35), esceptica = c(5, 45))
t(sapply(previas, function(p) { a <- p[1] + 60; b <- p[2] + 90
  round(c(promedio = a / (a + b), qbeta(c(.025, .975), a, b), meta = 1 - pbeta(.35, a, b)), 3) }))
```

## Para el informe
"Análisis bayesiano con distribución beta. La previa resume la encuesta de 2023 y equivale a 50 entrevistas. Los resultados con una previa plana y con una escéptica están en el anexo 2, junto con el código."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8526359" target="_blank" rel="noreferrer">Bayesian Analysis Reporting Guidelines</a>, de John Kruschke, en inglés: seis pasos y qué se informa en cada uno.
