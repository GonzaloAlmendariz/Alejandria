---
en: coefficient of determination, R-squared
simbolos: ["R²", "R²ₐ"]
alias: [R cuadrado, coeficiente de determinación, R2, R cuadrado ajustado, varianza explicada, bondad de ajuste]
preguntas: ["¿Un R cuadrado de 0.15 es malo?", "¿Por qué el R cuadrado sube con cada variable que agrego?"]
respuesta: "El R cuadrado es la parte de la variación que la regresión reproduce. Uno bajo no invalida un efecto, ni uno alto prueba que el modelo es correcto."
formula: |
  $$R^2=1-\frac{\n{1}{\text{SCR}}}{\n{2}{\text{SCT}}}$$
  1 arriba | lo que varía alrededor de la recta
  2 abajo | lo que varía alrededor del promedio
  lee | R cuadrado es uno menos la suma de cuadrados de los residuos, entre la suma de cuadrados total.
figura: r-cuadrado
confunde:
  - [recta, "**\"El modelo explica solo el 15 %, así que el efecto no es confiable.\"** Es falso. La confianza en un coeficiente se lee en su error estándar. Un programa puede subir los puntajes 5 puntos en una población donde los alumnos varían mucho por otras razones."]
  - [correlacion, "Con una sola variable, el R cuadrado es la correlación al cuadrado."]
---
## La idea
Sin ninguna variable, la mejor predicción para todos es el promedio. Con la regresión, cada persona tiene su propia predicción. El $R^2$ dice cuánto se achicó el error al cuadrado con el cambio.

Va de 0, cuando la recta no ayuda en nada, a 1, cuando todos los puntos están sobre ella.

**Siempre sube.** Al agregar una variable, el $R^2$ nunca baja, aunque la variable sea un número al azar. La regresión encuentra alguna coincidencia que aprovechar. El $R^2$ ajustado descuenta eso:
:::anota
$$R^2_a=1-(1-R^2)\frac{\n{1}{n-1}}{\n{2}{n-k-1}}$$
1 arriba | casos, menos uno
2 abajo | menos uno más por cada variable
:::

**Qué valor es bueno.** Depende de lo que se mide. En datos de personas u hogares son normales valores de 0.1 a 0.4: la gente difiere por muchas razones que la encuesta no pregunta. Con promedios de distritos el $R^2$ sale mucho mayor, porque al promediar desaparece la variación entre personas.

| Para qué es el modelo | Importa el $R^2$ |
|:--|:--|
| Medir el efecto de un programa | poco: solo si reduce el error estándar |
| Predecir el valor de cada persona | sí, y más el tamaño del error en unidades |
| Comparar dos modelos | sí, ajustado o en datos nuevos |

## Un ejemplo resuelto
Las cuatro casas tienen 1, 3, 2 y 6 personas y gastan 2, 4, 6 y 8 soles. La recta es $2+x$. Predice 3, 5, 4 y 8, y sus errores son −1, −1, 2 y 0.
:::anota
$$R^2=1-\frac{\n{1}{1+1+4+0}}{\n{2}{9+1+1+9}}=1-\frac6{20}=0.70$$
1 arriba | errores de la recta, al cuadrado
2 abajo | distancias al promedio, al cuadrado
:::

El ajustado es $1-0.30\cdot3/2=0.55$. Con cuatro casos, buena parte del 0.70 es coincidencia.

En unidades, el error típico es $\sqrt{6/2}=1.7$ soles. Ese número suele servir más que el $R^2$ para decidir si la predicción alcanza.

## Problemas
### Desde las sumas de cuadrados
La suma de cuadrados total es 400 y la de los residuos, 300. ¿Cuánto vale $R^2$?
:::respuesta 0.25
Correcto.
:::
:::si 0.75
Esa es la parte que queda sin explicar.
:::
:::si 0.33
Dividiste lo explicado entre los residuos. Va entre el total.
:::
:::pista
Uno menos los residuos entre el total.
:::
:::solución
$1-300/400=0.25$.
:::
### Muchas variables y pocos casos
Un modelo con 10 variables y 61 distritos tiene $R^2=0.20$. ¿Cuánto vale el ajustado?
:::respuesta 0.04
Correcto. Casi todo era coincidencia.
:::
:::si 0.2
Ese es el que hay que corregir.
:::
:::si 0.06
Dividiste entre 51. Falta restar uno más, por el intercepto.
:::
:::pista
$1-0.80\cdot60/50$.
:::
:::solución
$n-k-1=61-10-1=50$. Entonces $1-0.80\cdot1.2=0.04$.
:::
### Experimento con poco ajuste
En un experimento con 2000 hogares, el programa sube el ahorro 30 soles, con error estándar 8. El $R^2$ es 0.01. ¿Qué se informa?
:::opciones
- El efecto de 30 soles con su intervalo :: Correcto. El 0.01 dice que el ahorro depende de muchas otras cosas, no que el efecto sea dudoso.
- Que el modelo no sirve, por el $R^2$ :: Para medir un efecto importan la asignación y el error estándar.
- Que falta agregar variables hasta que suba :: Agregar variables previas puede achicar un poco el error. No es un requisito para creer el resultado.
:::
:::pista
¿Dónde se lee la precisión de un efecto?
:::
:::solución
El intervalo va de 14 a 46 soles y no incluye el cero. El $R^2$ responde otra pregunta: qué tan bien se adivina el ahorro de un hogar.
:::

## Cuándo no vale
- **Un $R^2$ alto no dice que la forma sea correcta.** Una curva suave da 0.95 con una recta mal puesta. Hay que mirar los [[diagnostico|residuos]].
- **No se compara entre resultados distintos.** El de un modelo del gasto y el del logaritmo del gasto miden variaciones diferentes.
- **Tampoco dice que haya causa,** por alto que sea.
- **En una regresión logística** hay varias versiones que imitan al $R^2$ y no coinciden entre sí. No se leen como "parte explicada".
- **Repartirlo entre las variables** tiene sus reglas y sus trampas: [[importancia-variables]].
- **Los datos vienen en grupos.** Hay un valor por nivel: [[varianza-explicada]].

## En R
```r
x <- c(1, 3, 2, 6); y <- c(2, 4, 6, 8)
m <- summary(lm(y ~ x))
c(m$r.squared, m$adj.r.squared, m$sigma)     # 0.70 0.55 1.73
1 - 0.80 * 60 / 50                           # 0.04
```

## Para el informe
"El modelo reproduce el 24 % de la variación del gasto entre hogares ($R^2$ ajustado). El error típico al predecir un hogar es de 310 soles."

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/model-mlr" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 8, en inglés: el $R^2$, el ajustado y la comparación de modelos.
