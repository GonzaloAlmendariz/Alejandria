---
en: consistency, efficiency, properties of estimators
simbolos: ["ECM(θ̂)"]
alias: [consistencia, consistente, eficiencia, eficiente, estimador consistente, estimador eficiente, propiedades de los estimadores, consistency, efficiency, media o mediana, desigualdad de chebyshev]
preguntas: ["¿Qué hace bueno a un estimador?", "¿Es mejor la media o la mediana?"]
respuesta: "Que apunte bien, que tiemble poco y que mejore con más datos. Son cosas distintas: un estimador puede tener una y no las otras."
formula: 'P\bigl(|\hat\theta-\theta|>\varepsilon\bigr)\le\frac{\text{ECM}(\hat\theta)}{\varepsilon^2}'
figura: buen-estimador
confunde:
  - [sesgo-varianza, "Allá se mide un estimador con una muestra fija. Aquí también se mira qué pasa cuando la muestra crece."]
---
## La idea
Cuatro preguntas para cualquier receta que saque un número de una muestra:

| Pregunta | Nombre | Qué se mira |
|---|---|---|
| ¿Apunta al valor real? | Insesgado | $E(\hat\theta)=\theta$ |
| ¿Cuánto falla en total? | Error cuadrático medio | sesgo² + varianza |
| ¿Mejora con más datos? | Consistente | Falla de más de $\varepsilon$ cada vez menos |
| ¿Tiembla menos que otros? | Eficiente | La menor varianza |

**No van juntas.** Para el promedio de una población:
- **La primera persona que contesta** es insesgada, y no es consistente: entrevistar a mil más no la cambia.
- **$\dfrac{k+1}{n+2}$** en vez de $\dfrac kn$ tiene sesgo, y es consistente. Con pocos datos suele fallar menos.
- **La mediana** en datos normales es insesgada y consistente, pero tiembla más que el promedio: para el mismo error necesita 57 % más encuestas.

Con datos de colas muy largas pasa al revés, y la mediana gana.

## Demostración
### Si el error cuadrático medio se va a cero, es consistente
Llama $D=(\hat\theta-\theta)^2$. Cada vez que fallas en más de $\varepsilon$, $D$ es mayor que $\varepsilon^2$. En las demás, $D$ no es negativo. Entonces el promedio de $D$ no puede bajar de
$$E(D)\ge\varepsilon^2\cdot P(|\hat\theta-\theta|>\varepsilon)$$
Divide entre $\varepsilon^2$. Es la desigualdad de Chebyshev. Si $E(D)\to0$, la probabilidad también. **Queda probado.**
:::usa sesgo-varianza
El error cuadrático medio es sesgo al cuadrado más varianza.
:::
:::cuenta Con el promedio
Con desviación 9 y 900 casos, el ECM es $81/900=0.09$. La probabilidad de fallar por más de 1 no pasa de 9 %. La normal, que usa más información, dice 0.09 %.
:::

## Un ejemplo resuelto
Estimas una proporción real de 0.10 con 10 encuestas.
1. **$k/n$:** sesgo 0, varianza $0.09/10=0.009$. ECM de 0.009.
1. **$(k+1)/(n+2)$:** su promedio es $2/12=0.167$, un sesgo de 0.067. La varianza es $0.9/144=0.00625$. ECM: $0.0044+0.0063=0.0107$.
1. **Aquí gana el primero.** Si la proporción real fuera 0.30, sería al revés: 0.0210 contra 0.0157.

Ninguno gana siempre. Depende de dónde esté el valor real.

## Problemas
### La mediana
En datos normales, la varianza de la mediana es 1.571 veces la del promedio. Tu promedio usó 400 encuestas. ¿Cuántas necesita la mediana para el mismo error?
:::respuesta 628 1
Correcto.
:::
:::si 400
Tiembla más: necesita más.
:::
:::pista
$400\cdot1.571$.
:::
:::solución
628.
:::
### Chebyshev
Un estimador insesgado tiene error estándar de 2. ¿Cuál es la cota de la probabilidad de fallar por más de 10?
:::respuesta 0.04
Correcto. Vale para cualquier forma de la distribución.
:::
:::si 0.2
Los dos se elevan al cuadrado.
:::
:::pista
$4/100$.
:::
:::solución
0.04.
:::
### ¿Consistente?
Una encuesta por redes sociales estima el voto. Su sesgo es de 6 puntos con cualquier tamaño. ¿Es consistente?
:::opciones
- No :: Correcto. La varianza se va a cero y el sesgo se queda. Con un millón de respuestas falla por 6 puntos, con mucha seguridad.
- Sí, porque la muestra es enorme :: El tamaño solo quita la varianza.
- Sí, si se informa el margen de error :: El margen no incluye el sesgo.
:::
:::pista
¿Qué queda del ECM cuando $n$ crece?
:::
:::solución
No.
:::

## Cuándo no vale
- **"Eficiente" siempre es respecto de un modelo.** El promedio gana con datos normales, no con cualquier dato.
- **Consistente no quiere decir bueno con tu muestra.** Habla de muestras que crecen sin parar.

## En R
```r
s <- replicate(1e4, { y <- rnorm(100); c(mean(y), median(y)) })
apply(s, 1, var)                                   # 0.010 y 0.0155

s <- replicate(1e4, { y <- rt(100, 2); c(mean(y), median(y)) })
apply(s, 1, IQR)                                   # gana la mediana
```

## Dónde leerlo
@lohr(2.2) define sesgo, varianza y error cuadrático medio en encuestas.
