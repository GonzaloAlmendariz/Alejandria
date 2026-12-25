---
en: sample size for a prediction model
simbolos: []
alias: [muestra para un modelo de predicción, eventos por variable, events per variable, EPV, criterios de Riley, tamaño de muestra para modelo logístico, encogimiento esperado]
preguntas: ["¿Cuántos casos necesito para un modelo que prediga quién abandona?", "¿Sirve la regla de diez casos por variable?"]
respuesta: "La muestra debe alcanzar para que el modelo prometa casi lo mismo que cumple. Depende de cuántas variables se prueban y de cuánto se espera explicar."
formula: |
  $$\n{1}{20}\cdot\n{2}{84.9}=1698$$
  1 arriba | variables que se prueban
  2 arriba | casos por cada una, si el modelo explica poco
  lee | veinte por ochenta y cuatro punto nueve son mil seiscientos noventa y ocho casos.
figura: muestra-modelo
confunde:
  - [sobreajuste, "Esa ficha explica el problema. Esta calcula cuántos casos hacen falta para que sea chico."]
  - [muestra-regresion, "Allí interesa un coeficiente. Aquí interesa que la predicción completa funcione con gente nueva."]
---
## La idea
Un modelo aprende también las casualidades de sus datos. Con gente nueva, sus predicciones salen exageradas: donde dice 60 %, ocurre 50 %.

**La meta habitual es perder como mucho un 10 %.** Se mide con el **encogimiento**: 0.9 quiere decir que las diferencias que predice son, en verdad, nueve décimos de lo que dice.

Los casos necesarios dependen de tres cosas:
:::anota
$$n=\frac{\n{1}{p}}{(\n{2}{S}-1)\,\ln\bigl(1-\n{3}{R^2}/S\bigr)}$$
1 arriba | coeficientes que se prueban
2 abajo | encogimiento buscado, 0.9
3 arriba | lo que se espera explicar
:::
- $p$ cuenta **todo lo que se probó,** aunque después se quite. Una variable con 25 categorías son 24 coeficientes.
- $R^2$ es la versión de Cox y Snell. En un resultado de sí o no, 0.1 ya puede ser un modelo útil.

## Un ejemplo resuelto
Modelo para predecir quién abandona un programa, con $R^2$ esperado de 0.1:

| Coeficientes | Casos |
|--:|--:|
| 5 | 425 |
| 10 | 849 |
| 20 | 1698 |

:::anota
$$\frac{20}{(\n{1}{-0.1})\cdot(\n{2}{-0.118})}=1698$$
1 abajo | 0.9 menos 1
2 abajo | logaritmo de uno menos 0.1 entre 0.9
:::

**Si se espera explicar más, bastan menos.** Con $R^2$ de 0.2 y 20 coeficientes son 796.

**La regla de diez casos con el hecho por variable** da otra cosa. Con 20 variables pide 200 abandonos. Si abandona el 10 %, son 2000 personas. Si abandona el 50 %, 400. La regla mira la cantidad de hechos y no cuánto explica el modelo.

También se revisa que alcance para estimar bien el porcentaje general. Con 385 casos, el margen es de 5 puntos.

## Problemas
### Doce coeficientes
Con $R^2$ de 0.1 y encogimiento de 0.9, cada coeficiente pide 84.9 casos. ¿Cuántos piden 12?
:::respuesta 1019 2 casos
Correcto.
:::
:::si 120
Esa es la regla de diez por variable.
:::
:::pista
$12\cdot84.9$.
:::
:::solución
$12\cdot84.9=1018.8$.
:::
### Categorías que cuentan
Un modelo usa edad, sexo, si trabaja y la región, que tiene 25 categorías. ¿Cuántos coeficientes se prueban?
:::respuesta 27 0
Correcto. La región sola son 24.
:::
:::si 4
Contaste las variables. La región entra como una comparación por cada categoría menos una.
:::
:::si 28
Una de las 25 regiones es la referencia y no lleva coeficiente.
:::
:::pista
Una variable de $k$ categorías son $k-1$ coeficientes.
:::
:::solución
$1+1+1+24=27$. Juntar las regiones en cuatro zonas baja la cuenta a 6, y la muestra necesaria a menos de la cuarta parte.
:::
### Modelo con 300 casos
Solo hay 300 casos y 20 variables candidatas. ¿Qué conviene?
:::opciones
- Elegir tres o cuatro por lo que ya se sabe, antes de mirar los datos :: Correcto. Reduce los coeficientes que se prueban de verdad.
- Dejar que un programa elija las cuatro mejores :: Se probaron las veinte. El encogimiento es casi el mismo que con todas.
- Usar un bosque, que no necesita muestra :: Los métodos flexibles suelen pedir más casos, no menos.
:::
:::pista
¿Cuántos coeficientes se probaron en cada opción?
:::
:::solución
También ayuda un método que encoge los coeficientes, como [[contraccion|ridge]], e informar cómo le va con datos que no vio.
:::

## Cuándo no vale
- **Para medir el efecto de una variable** se usa otra cuenta: [[muestra-regresion]].
- **Para métodos muy flexibles** no hay una fórmula simple. Se necesitan más casos y una [[validacion-cruzada]].
- **$R^2$ se adivina.** Se toma de un modelo publicado. Sin uno, se usa un valor bajo.
- **Los casos deben parecerse a los de uso.** Mil estudiantes de Lima no hacen un modelo para la selva.

## En R
```r
n <- function(p, r2, S = 0.9) p / ((S - 1) * log(1 - r2 / S))
round(n(c(5, 10, 20), 0.1))          # 425 849 1698
round(n(20, 0.2))                    # 796
ceiling(1.96^2 * 0.25 / 0.05^2)      # 385
# paquete con todos los criterios: pmsampsize
```

## Para el informe
"Se probaron 10 coeficientes con 900 casos. Con lo que el modelo explica, se espera que sus diferencias se reduzcan cerca de 10 % al aplicarlo a personas nuevas."

## Dónde leerlo
El <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6519266" target="_blank" rel="noreferrer">artículo de Riley y otros</a> propone estos criterios y muestra por qué diez por variable no alcanza como regla. En inglés.
