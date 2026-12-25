---
en: confirmatory factor analysis, fit indices
simbolos: [RMSEA, CFI]
alias: [análisis factorial confirmatorio, AFC, CFA, lavaan, CFI, RMSEA, SRMR, índices de ajuste, ajuste de un modelo]
preguntas: ["¿Mis preguntas se agrupan como dice la teoría?", "¿Qué quiere decir un CFI de 0.95?"]
respuesta: "Se escribe antes qué pregunta mide qué cosa y se comprueba si esa estructura reproduce las correlaciones de los datos. Que ajuste bien no prueba que sea la única posible."
formula: |
  $$\n{1}{0.8}\cdot\n{2}{0.5}\cdot\n{3}{0.7}=0.28$$
  1 arriba | carga de la pregunta 1 en confianza
  2 abajo | correlación entre confianza y apoyo
  3 arriba | carga de la pregunta 4 en apoyo
  lee | cero ocho por cero cinco por cero siete da cero veintiocho, la correlación que el modelo espera entre las dos preguntas.
confunde:
  - [factorial, "El exploratorio busca cuántos factores hay. El confirmatorio parte de una estructura escrita antes y la pone a prueba."]
---
## La idea
Un cuestionario de seis preguntas se diseñó para medir dos cosas: las tres primeras, confianza en la municipalidad; las tres últimas, apoyo a los impuestos. El [[factorial|análisis exploratorio]] busca grupos sin que se le diga nada. El **confirmatorio** recibe la estructura escrita y contesta si los datos son compatibles con ella.

**Qué se escribe:** qué pregunta mide qué factor, con las demás cargas en cero, y qué factores se relacionan entre sí.

**Cómo se comprueba.** La estructura obliga a que las correlaciones valgan algo. Dos preguntas de factores distintos solo se parecen a través de sus factores: carga, por correlación entre factores, por carga. Se compara lo que el modelo espera con lo que hay en los datos.

**Cuántas cosas quedan por comprobar.** Seis preguntas tienen $6\cdot7/2=21$ varianzas y covarianzas. El modelo estima 6 cargas, 6 errores y 1 correlación, 13 en total. Quedan $21-13=8$ **grados de libertad:** ocho cosas que pudieron salir mal. Con tres preguntas y un factor quedan cero, y el modelo ajusta siempre.

**Medidas de ajuste:**

| Medida | Mira | Se suele pedir |
|:--|:--|:--|
| Ji cuadrado | si la diferencia es solo azar | con muestras grandes rechaza casi todo |
| RMSEA | error por grado de libertad | 0.06 o menos |
| CFI | mejora frente a suponer que nada se relaciona | 0.95 o más |
| SRMR | distancia promedio entre correlaciones | 0.08 o menos |

Estos límites se usan mucho y se discuten. Salieron de simulaciones con pocas estructuras, y hoy se recomienda calcularlos para el modelo propio o, al menos, mirar qué correlaciones fallan.

## Un ejemplo resuelto
Con 401 personas, la ji cuadrado del modelo es 20, con 8 grados de libertad. Son datos inventados.
:::anota
$$\text{RMSEA}=\sqrt{\frac{\n{1}{20-8}}{\n{2}{8}\cdot\n{3}{400}}}=0.061$$
1 arriba | lo que pasa de lo esperado por azar
2 abajo | grados de libertad
3 abajo | personas menos una
:::
Está en el límite. Lo útil es ver dónde falla. El modelo espera 0.28 entre las preguntas 1 y 4 y en los datos hay 0.45. Las dos nombran al alcalde: comparten algo que el modelo no puso.

## Problemas
### Grados de libertad de un factor
Un cuestionario tiene 5 preguntas y un solo factor. Se estiman 5 cargas y 5 errores. ¿Cuántos grados de libertad quedan?
:::respuesta 5
Correcto.
:::
:::si 15
Esas son las varianzas y covarianzas. Falta restar lo que se estima.
:::
:::si 0
Eso ocurre con 3 preguntas. Con 5 hay 15 datos y 10 cosas por estimar.
:::
:::pista
Hay $5\cdot6/2$ varianzas y covarianzas.
:::
:::solución
$15-10=5$.
:::
### Cálculo del RMSEA
Con 301 personas, la ji cuadrado es 50 con 20 grados de libertad. ¿Cuánto vale el RMSEA?
:::respuesta 0.071 0.001
Correcto.
:::
:::si 0.005
Falta la raíz.
:::
:::si 0.091
Falta restar los grados de libertad: es lo que se espera por puro azar.
:::
:::pista
Arriba, $50-20$. Abajo, $20\cdot300$.
:::
:::solución
$\sqrt{30/6000}=\sqrt{0.005}=0.071$.
:::
### Modelo con buen ajuste
El modelo de dos factores tiene CFI de 0.97 y RMSEA de 0.04. ¿Qué se puede concluir?
:::opciones
- Los datos son compatibles con esa estructura :: Correcto. Otras estructuras pueden ajustar igual de bien.
- Los dos factores son confianza y apoyo a los impuestos :: El ajuste no sabe de nombres. Eso se argumenta aparte.
- Las preguntas son fiables :: Con cargas bajas un modelo también puede ajustar bien. La fiabilidad se calcula aparte.
:::
:::pista
¿Qué compara el ajuste?
:::
:::solución
Solo dice que las correlaciones esperadas se parecen a las de los datos. De hecho, con cargas bajas es más fácil ajustar, porque hay menos que explicar.
:::

## Cuándo no vale
- **Agregar relaciones hasta que ajuste** convierte lo confirmatorio en exploratorio. Si se cambia el modelo, se prueba con otros datos.
- **Con respuestas de "de acuerdo a en desacuerdo",** se usa un método para categorías ordenadas. Los límites de siempre no se calcularon para eso.
- **Con pocas personas,** menos de 200, los resultados son inestables.
- **Para un índice de carencias** no corresponde: [[indice-escala]].

## En R
```r
library(lavaan)
modelo <- "confianza =~ p1 + p2 + p3
           apoyo     =~ p4 + p5 + p6"
# ajuste <- cfa(modelo, data = d, ordered = TRUE)
# fitMeasures(ajuste, c("cfi", "rmsea", "srmr")); residuals(ajuste, type = "cor")
sqrt((20 - 8) / (8 * 400))                           # 0.061
```

## Para el informe
"La estructura prevista, con dos factores, es compatible con los datos (CFI de 0.96, RMSEA de 0.06, 401 personas). La correlación entre las preguntas 1 y 4 es mayor que la esperada, porque las dos mencionan al alcalde."

## Dónde leerlo
- <a href="https://stats.oarc.ucla.edu/r/seminars/rcfa/" target="_blank" rel="noreferrer">El seminario de UCLA con lavaan</a> va paso a paso, en inglés, con un cuestionario de ocho preguntas.
- <a href="https://kodaqs-toolbox.gesis.org/github.com/GESIS-Methods-Hub/ZIS_R_tutor/index/index.pdf" target="_blank" rel="noreferrer">El tutorial de GESIS</a> explica por qué no conviene usar los límites fijos a ciegas.
