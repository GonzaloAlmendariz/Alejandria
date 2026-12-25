---
en: retransformation bias, smearing estimator
simbolos: []
alias: [retransformación, volver del logaritmo, sesgo de retransformación, smearing, factor de duan, predecir en soles, antilogaritmo del promedio, exp de la predicción, GLM gamma, logaritmo de cero, log más uno]
preguntas: ["Mi modelo está en logaritmos. ¿Cómo predigo en soles?", "¿Por qué mi predicción sale más baja que el promedio?"]
respuesta: "Deshacer el logaritmo de un promedio da el hogar típico, no el promedio. Para llegar a los soles promedio hay que multiplicar por un factor."
formula: |
  $$\n{1}{300}\cdot\n{2}{1.67}=\n{3}{500}$$
  1 arriba | lo que da deshacer el logaritmo
  2 abajo | factor que sale de los residuos
  3 arriba | el promedio de verdad
  lee | trescientos por uno punto sesenta y siete da quinientos soles.
figura: volver-logaritmo
confunde:
  - [log, "Ahí se lee el coeficiente como porcentaje. Aquí se predice un monto."]
  - [cambio, "Es la razón de fondo: el promedio de una curva no es la curva del promedio."]
---
## La idea
El ingreso suele ir en logaritmos. El modelo predice el **promedio del logaritmo**, y para el informe se necesitan soles. Lo natural es deshacer el logaritmo con $e$. **Sale siempre menos que el promedio.**

Dos hogares ganan 100 y 900 soles. El promedio es 500. Con logaritmos:
:::anota
$$e^{(\ln100+\ln900)/2}=\n{1}{300}$$
1 arriba | la media geométrica, no el promedio
:::

El 300 no está mal: es un valor típico, que con ingresos se parece a la mediana. Pero si se multiplica por el número de hogares para sacar un total, falta mucho dinero.

**Cómo se corrige.** Se multiplica por el promedio de $e$ elevado a los residuos. Es el factor de Duan:
:::anota
$$\n{1}{\text{factor}}=\frac{\n{2}{e^{u_1}+e^{u_2}+\dots}}{n}$$
1 arriba | siempre mayor o igual que 1
2 arriba | los residuos, sin logaritmo
:::

Si los residuos son normales, el factor es $e^{s^2/2}$, con $s$ su desviación. El de Duan no pide que lo sean.

**La otra salida es no tomar logaritmos.** Un modelo gamma con enlace logarítmico da los mismos porcentajes en los coeficientes y predice soles directamente.

## Un ejemplo resuelto
Con los dos hogares, los residuos son $\ln100-\ln300=-1.10$ y $\ln900-\ln300=1.10$.
:::anota
$$\text{factor}=\frac{\n{1}{e^{-1.10}}+\n{2}{e^{1.10}}}{2}=\frac{0.33+3}{2}=1.67$$
1 arriba | el hogar de 100 es un tercio de 300
2 abajo | el de 900 es el triple
:::
Y $300\cdot1.67=500$, el promedio exacto.

**En un estudio real** los residuos del logaritmo del ingreso pueden tener desviación de 0.8. Con residuos normales, el factor es $e^{0.32}=1.38$. Quien se olvida de él informa ingresos 27 % más bajos que el promedio.

## Problemas
### Factor normal
Los residuos de un modelo del logaritmo del gasto son normales con desviación 0.6. Deshacer el logaritmo da 1000 soles. ¿Cuánto es el gasto promedio, en soles?
:::respuesta 1197 6 soles
Correcto.
:::
:::si 1000
Ese es el gasto típico. Falta el factor.
:::
:::si 1433
Usaste $e^{0.36}$. Es $e^{0.36/2}$.
:::
:::pista
$1000\cdot e^{0.6^2/2}$.
:::
:::solución
$e^{0.18}=1.197$, y $1000\cdot1.197=1197$ soles.
:::
### Factor con tres residuos
Tres residuos, ya sin logaritmo, son 0.5, 1 y 2. ¿Cuánto es el factor?
:::respuesta 1.17 0.01
Correcto.
:::
:::si 3.5
Falta dividir entre tres.
:::
:::si 1
Esa es la media geométrica de los tres, que siempre da 1. Se usa el promedio.
:::
:::pista
$(0.5+1+2)/3$.
:::
:::solución
$3.5/3=1.17$.
:::
### Un total que no cuadra
Un estudio predice el ingreso de cada distrito con un modelo en logaritmos y suma las predicciones. El total sale 30 % menor que el de las cuentas nacionales. ¿Qué revisas primero?
:::opciones
- Si se multiplicó por el factor al volver a soles :: Correcto. Sin él, el total siempre se queda corto, y con ingresos la diferencia suele ser de ese tamaño.
- Si faltan variables en el modelo :: Puede faltar alguna, pero eso no empuja siempre hacia abajo.
- Nada, las encuestas siempre dan menos :: A veces dan menos, y es otro problema. Primero se descarta el que se puede corregir.
:::
:::pista
¿Qué da deshacer el logaritmo de un promedio?
:::
:::solución
Se compara el promedio de las predicciones con el promedio de los datos en la misma muestra. Si no coinciden, falta el factor.
:::

## Cuándo no vale
- **Si la dispersión cambia entre grupos,** un solo factor corrige de más en unos y de menos en otros. Se calcula uno por grupo, o se usa el modelo gamma.
- **Con ceros,** el logaritmo no existe. Sumar 1 antes de tomarlo da resultados que dependen de la unidad: cambian si se mide en soles o en miles. Mejor [[muchos-ceros]].
- **Si se busca el hogar típico,** no hace falta factor. Se dice que es la mediana aproximada.
- **Para el coeficiente en porcentaje,** el factor no se usa.

## En R
```r
y <- c(100, 900); m <- lm(log(y) ~ 1)
exp(coef(m))                                         # 300
mean(exp(resid(m)))                                  # 1.667
exp(coef(m)) * mean(exp(resid(m)))                   # 500
c(exp(0.8^2 / 2), 1 - 1 / exp(0.8^2 / 2))            # 1.377 y 0.274
# directo: glm(y ~ x, family = Gamma(link = "log"))
```

## Para el informe
"El modelo se estimó en logaritmos. Las predicciones se llevaron a soles con el factor de Duan, calculado por región, para que su promedio coincida con el de la encuesta."

## Dónde leerlo
Un <a href="https://ageconsearch.umn.edu/record/340477/files/Norton.pdf" target="_blank" rel="noreferrer">artículo de Edward Norton</a> trata una transformación parecida al logaritmo, la que se usa cuando hay ceros. Explica cómo volver a la escala original y por qué la unidad cambia el resultado. En inglés.
