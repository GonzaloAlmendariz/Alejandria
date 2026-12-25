---
en: bivariate normal distribution
simbolos: ["μ_x", "σ_y"]
alias: [normal bivariada, bivariate normal, distribución conjunta normal, distribución condicional, conditional distribution, predecir una variable con otra]
preguntas: ["Sé la nota de entrada. ¿Qué nota final puedo esperar, y con cuánta duda?", "¿Por qué la recta de regresión sale plana?"]
respuesta: "Si dos variables forman una nube en campana, conocer una mueve el centro de la otra y reduce su dispersión. Cuánto, lo dice la correlación."
formula: |
  $$\n{1}{69.6}\;\pm\;\n{2}{6.4}$$
  1 arriba | la nota final esperada para quien entró con 70
  2 abajo | su desviación: sin saber la entrada era 8
  lee | sesenta y nueve punto seis, con una desviación de seis punto cuatro.
figura: normal-dos
calculadora: normal-dos
apuesta:
  p: "Un alumno sacó 2 desviaciones más que el promedio al entrar. La correlación con la nota final es 0.6. ¿Dónde se lo espera al final?"
  o: ["A 1.2 desviaciones del promedio", "A 2 desviaciones", "En el promedio"]
  x: "Se multiplica por la correlación. Parte de su ventaja fue suerte."
confunde:
  - [recta, "La recta de regresión existe con cualquier nube. Aquí, además, se sabe la forma de lo que queda alrededor de ella."]
  - [correlacion, "**\"Correlación cero es que no tienen nada que ver.\"** Solo es cierto si las dos forman juntas una campana."]
---
## Notación
La nota de entrada tiene un promedio de 50 y una desviación de 10. La final, un promedio de 60 y una desviación de 8. La correlación es 0.6. Son datos inventados.
- $\mu_x,\;\sigma_x$ | **Promedio y desviación de la entrada.** | $50$ y $10$
- $\mu_y,\;\sigma_y$ | **Los de la nota final.** | $60$ y $8$
- $z_x,\;z_y$ | **Las dos notas estandarizadas.** | $z_x=2$ para un 70
- $w$ | **Una campana estándar que no tiene relación con $z_x$:** lo que la entrada no explica. |

### Símbolos de fichas anteriores
- $\rho$ | **La correlación.** | $0.6$
- $E(\,),\;V(\,)$ | **El promedio esperado y la varianza.** |
- $\Phi$ | **La parte de la campana a la izquierda** de un valor. |

## Definición y supuestos
Dos variables forman una **normal conjunta** si la segunda se arma con la primera y una campana aparte:
:::anota
$$z_y=\n{1}{\rho\,z_x}+\n{2}{\sqrt{1-\rho^2}\;w}$$
1 arriba | lo que comparten
2 abajo | lo propio de la segunda
:::

Se supone que $z_x$ y $w$ son campanas estándar, sin relación entre sí. En el dibujo sale una nube ovalada, sin curvas.

## Teorema
### a. Cada una sigue siendo una campana
$z_y$ tiene promedio 0, varianza 1 y correlación $\rho$ con $z_x$.
### b. Al conocer una
Para quienes tienen el mismo $x$, la otra es una campana con
$$\text{promedio }\mu_y+\rho\,\sigma_y\,z_x\qquad\text{desviación }\sigma_y\sqrt{1-\rho^2}$$
### c. Correlación cero
Si $\rho=0$, conocer una no dice nada de la otra.

## Demostración
**El plan.** Todo sale de la definición. Al fijar $x$, la primera parte se vuelve un número y solo varía la segunda.

### 1. La segunda es una campana estándar
La suma de campanas independientes es una campana. Su promedio es 0 y su varianza, $\rho^2+(1-\rho^2)=1$. La covarianza con $z_x$ es $\rho V(z_x)=\rho$. **Queda probado (a).**
:::usa var-combinacion
Si no tienen relación, las varianzas se suman, cada una por el cuadrado de su peso.
:::
:::cuenta Las notas
$0.6^2+0.8^2=0.36+0.64=1$.
:::
### 2. Fijar la primera
Con $z_x$ conocido, $\rho z_x$ es un número. Queda $\sqrt{1-\rho^2}\,w$, una campana con desviación $\sqrt{1-\rho^2}$, porque $w$ no depende de $z_x$. En las unidades de $y$ se multiplica por $\sigma_y$ y se suma $\mu_y$. **Queda probado (b).**
:::cuenta Quien entró con 70
$60+0.6\cdot8\cdot2=69.6$. La desviación es $8\cdot0.8=6.4$.
:::
### 3. Sin correlación
Con $\rho=0$, $z_y=w$. Fijar $z_x$ no cambia ni el promedio ni la desviación. **Queda probado (c).**

## Un ejemplo resuelto
¿Qué tan probable es terminar con más de 70?

| Lo que se sabe | Promedio | Desviación | Más de 70 |
|:--|--:|--:|--:|
| Nada | 60 | 8 | 10.6 % |
| Entró con 50 | 60 | 6.4 | 5.9 % |
| Entró con 70 | 69.6 | 6.4 | 47.5 % |

:::anota
$$\frac{\n{1}{70-69.6}}{\n{2}{6.4}}=0.06$$
1 arriba | lo que falta para 70
2 abajo | la dispersión que queda
:::

**Dos sorpresas.** Quien entró con 70, el mejor 2 %, tiene menos de la mitad de probabilidad de terminar con más de 70. Y conocer la entrada, con una correlación de 0.6, solo bajó la dispersión de 8 a 6.4: una quinta parte.

**La correlación tiene que ser muy alta para predecir a una persona.** Con 0.9, la dispersión todavía es el 44 % de la original.

## Problemas
### Estatura de una hija
La estatura de las mujeres tiene un promedio de 156 cm y una desviación de 6. Entre madre e hija la correlación es 0.5. La madre está 1.5 desviaciones por encima. ¿Qué estatura se espera en la hija?
:::respuesta 160.5 0.1
Correcto.
:::
:::si 165
Le diste toda la ventaja de la madre. Se multiplica por la correlación.
:::
:::si 156.75
Falta pasar a centímetros: 0.75 son desviaciones.
:::
:::pista
$156+0.5\cdot1.5\cdot6$.
:::
:::solución
$156+4.5=160.5$. En promedio, las hijas de madres altas son altas, y menos que ellas.
:::
### Dispersión que queda
Una variable tiene una desviación de 10. Otra tiene una correlación de 0.8 con ella. Al conocer la segunda, ¿qué desviación queda en la primera?
:::respuesta 6 0.05
Correcto. La correlación es alta y todavía queda más de la mitad.
:::
:::si 2
La desviación no baja en la misma proporción que la correlación.
:::
:::si 3.6
Falta sacar la raíz de 0.36.
:::
:::pista
$10\sqrt{1-0.64}$.
:::
:::solución
$10\cdot0.6=6$.
:::
### Una nube en forma de U
Las dos variables son campanas. La relación entre ellas tiene forma de U y la correlación sale 0. ¿Son independientes?
:::opciones
- No, y tampoco forman juntas una normal :: Correcto. Que cada una sea una campana no obliga a que la nube sea un óvalo.
- Sí, porque la correlación es 0 :: Eso vale solo cuando la nube es ovalada.
- Sí, porque las dos son campanas :: Cada una por separado puede serlo y depender de la otra.
:::
:::pista
¿Conocer una ayuda a saber algo de la otra?
:::
:::solución
Se mira el dibujo antes de concluir. La correlación solo ve la parte recta.
:::
### Todo cuadra
Demuestra que la varianza de las predicciones más la que queda alrededor da la varianza total.
:::pista
Las predicciones son $\mu_y+\rho\sigma_yz_x$.
:::
:::solución
La varianza de las predicciones es $\rho^2\sigma_y^2$, porque $V(z_x)=1$. Alrededor de cada una queda $(1-\rho^2)\sigma_y^2$. La suma es $\sigma_y^2$. Por eso $\rho^2$ se llama "varianza explicada".
:::

## Cuándo no vale
- **Si la dispersión cambia con $x$,** como el gasto según el ingreso, el margen no es el mismo para todos: [[varianza-desigual]].
- **En los extremos** la nube real suele apartarse del óvalo, justo donde se quiere predecir.
- **No es una relación de causa.** Subir la nota de entrada con un curso corto no sube la final en esa medida.
- **Con más variables** la misma idea lleva a la regresión múltiple.

## En R
```r
m <- 60 + 0.6 * 8 * (70 - 50) / 10; s <- 8 * sqrt(1 - 0.6^2)
c(m, s)                                        # 69.6 y 6.4
round(100 * (1 - pnorm(70, c(60, 60, m), c(8, s, s))), 1)   # 10.6 5.9 47.5
```

## Para el informe
"Quienes ingresaron con 70 puntos terminarán, en promedio, con 69.6. La nota individual puede variar unos 13 puntos hacia arriba o hacia abajo."

## Dónde leerlo
La lección 21 de STAT 414 de Penn State llega <a href="https://online.stat.psu.edu/stat414/Lesson21.html" target="_blank" rel="noreferrer">a las mismas fórmulas con puntajes de matemática y lenguaje</a>. En inglés.

## Explícalo sin mirar
1. Qué cambia al conocer una de las dos variables.
1. Por qué se espera menos de quien empezó muy arriba.
1. Cuándo correlación cero sí quiere decir independencia.
:::modelo Por qué se espera menos de quien empezó muy arriba.
La nota de entrada tiene una parte que se repite y otra que fue de ese día. La correlación mide cuánto se repite. Con 0.6, quien estaba dos desviaciones arriba se espera a 1.2. No empeoró: una parte de su ventaja no era suya. Entre los que entraron muy arriba hay más con suerte que sin ella.
- Solo una parte de la ventaja se repite.
- Esa parte la da la correlación.
- No es que la persona empeore.
falta | Decir que las notas altas causan una caída.
:::
