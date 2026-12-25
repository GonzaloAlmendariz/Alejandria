---
en: multinomial logistic regression, ordinal logistic regression
simbolos: ["p_j/p_0"]
alias: [regresión multinomial, logística multinomial, regresión ordinal, logística ordinal, momios proporcionales, odds proporcionales, resultado con varias categorías]
preguntas: ["Mi resultado tiene tres opciones. ¿Qué regresión uso?", "¿Y si las opciones tienen orden?"]
respuesta: "Con un resultado de varias categorías, el modelo compara cada una con una de referencia. Los coeficientes son difíciles de leer. Se informan las probabilidades que predice."
formula: |
  $$\ln\frac{\n{1}{p_j}}{\n{2}{p_0}}=\alpha_j+\n{3}{\beta_j}x$$
  1 arriba | la probabilidad de la opción $j$
  2 abajo | la de la opción de referencia
  3 abajo | un coeficiente por cada opción
  lee | el logaritmo del cociente entre la probabilidad de la opción j y la de la referencia es alfa j más beta j por x.
figura: multinomial
confunde:
  - [si-no, "**\"Coeficiente positivo: la opción se vuelve más probable.\"** Con más de dos opciones puede ser falso. Dice que gana frente a la referencia. Otra opción puede crecer más y quitarles a las dos."]
  - [likert, "Con cinco opciones ordenadas, muchas veces alcanza con tratarlas como un puntaje. Esta ficha es para cuando interesa cada opción."]
---
## La idea
Una persona puede ir al trabajo en bus, en auto o a pie. No hay un sí y un no. Se elige una opción de referencia, por ejemplo el bus, y se compara a cada una de las otras con ella. Son dos ecuaciones a la vez.

De las ecuaciones a las probabilidades se pasa así: se calcula un número por opción, y cada uno se divide entre la suma.
:::anota
$$p_j=\frac{\n{1}{e^{\alpha_j+\beta_jx}}}{\n{2}{1}+\sum_ke^{\alpha_k+\beta_kx}}$$
1 arriba | el número de la opción $j$
2 abajo | el de la referencia siempre es 1
:::

Así las probabilidades suman 1 y ninguna es negativa.

**Un supuesto fuerte.** El cociente entre dos opciones no depende de cuáles otras hay. Si se agrega un segundo tren igual al primero, el modelo cree que les quita gente a todas por igual, y en realidad solo se reparten los del tren.

**Si las opciones tienen orden** (malo, regular, bueno), hay un modelo más simple. Usa un solo coeficiente para todos los cortes: el que mueve de "malo" a "regular o más" es el mismo que mueve de "regular o menos" a "bueno". Se llama de momios proporcionales. Si ese supuesto no se parece a los datos, se vuelve al multinomial.

## Un ejemplo resuelto
Con datos inventados, según el ingreso $x$ en miles de soles y con el bus de referencia:
:::anota
$$\ln\frac{p_{\text{auto}}}{p_{\text{bus}}}=-1+\n{1}{0.5}x\qquad\ln\frac{p_{\text{pie}}}{p_{\text{bus}}}=-0.5-\n{2}{0.4}x$$
1 abajo | más ingreso, más auto frente a bus
2 abajo | más ingreso, menos a pie frente a bus
:::

| Ingreso | Bus | Auto | A pie |
|:--|--:|--:|--:|
| 0 | 51 % | 19 % | 31 % |
| 2000 soles | 44 % | 44 % | 12 % |
| 5000 soles | 18 % | 81 % | 1 % |

Con 2000 soles, el número del auto es $e^0=1$ y el de ir a pie, $e^{-1.3}=0.27$. La suma con el bus es 2.27, y $1/2.27=0.44$.

La tabla de probabilidades se entiende. La de coeficientes, casi nunca.

## Problemas
### De los números a la probabilidad
En una encuesta de voto, los números de los candidatos son 1 para la referencia, 2 para B y 0.5 para C. ¿Cuál es la probabilidad de votar por B?
:::respuesta 0.571
Correcto.
:::
:::si 0.667
Dejaste fuera a C. Se divide entre los tres.
:::
:::si 2
Ese es el cociente con la referencia.
:::
:::pista
$2/(1+2+0.5)$.
:::
:::solución
$2/3.5=0.571$.
:::
### Razón entre dos opciones
El coeficiente de "tiene hijos" para "alquila" frente a "vive con sus padres" es 0.7. ¿Por cuánto se multiplica el cociente entre las dos probabilidades?
:::respuesta 2.01
Correcto.
:::
:::si 0.7
Ese es el cambio en el logaritmo.
:::
:::si 1.7
Falta la potencia de $e$. Sumar 1 solo sirve con coeficientes chicos.
:::
:::pista
$e^{0.7}$.
:::
:::solución
$e^{0.7}=2.01$. El cociente se duplica. No dice cuánto cambia la probabilidad de alquilar.
:::
### Opciones con orden
Un resultado es "nada", "poco", "bastante" o "mucho". ¿Qué se pierde al usar el modelo multinomial?
:::opciones
- Precisión: estima tres coeficientes por variable donde el ordinal usa uno :: Correcto. El orden es información, y el multinomial no la aprovecha.
- Nada, siempre es mejor el más general :: Con pocos casos, los tres coeficientes salen muy imprecisos.
- No se puede usar con opciones ordenadas :: Se puede. Es válido y gasta más datos.
:::
:::pista
¿Cuántos coeficientes estima cada modelo?
:::
:::solución
Primero el ordinal, y se revisa si el coeficiente se parece en los tres cortes. Si no se parece, el multinomial.
:::

## Cuándo no vale
- **Con pocos casos en una opción,** sus coeficientes son muy imprecisos. Se junta con otra que tenga sentido.
- **Si las opciones son casi iguales entre sí,** falla el supuesto del cociente fijo.
- **Si solo interesa una opción,** alcanza con la [[si-no|logística]]: esa o cualquier otra.
- **En una encuesta con diseño,** para el ordinal está `svyolr`. El multinomial se hace con pesos replicados.

## En R
```r
f <- function(x) { v <- c(bus = 1, auto = exp(-1 + 0.5 * x), pie = exp(-0.5 - 0.4 * x)); round(v / sum(v), 2) }
f(0); f(2); f(5)
m <- nnet::multinom(cyl ~ wt, data = mtcars, trace = FALSE)
round(predict(m, data.frame(wt = 3), type = "probs"), 2)      # 0.38 0.58 0.03
# ordinal: MASS::polr(factor(y, ordered = TRUE) ~ x)
```

## Para el informe
"Con un ingreso de 2000 soles, 44 de cada 100 personas irían en auto. Con 5000, 81 de cada 100." Va un gráfico de las tres probabilidades, y los coeficientes quedan en el anexo.

## Dónde leerlo
La Universidad de California en Los Ángeles tiene una guía para la <a href="https://stats.oarc.ucla.edu/r/dae/multinomial-logistic-regression/" target="_blank" rel="noreferrer">multinomial</a> y otra para la <a href="https://stats.oarc.ucla.edu/r/dae/ordinal-logistic-regression/" target="_blank" rel="noreferrer">ordinal</a>, en inglés y con R.
