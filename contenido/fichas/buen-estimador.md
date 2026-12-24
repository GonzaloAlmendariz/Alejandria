---
en: consistency, efficiency, properties of estimators
simbolos: ["ECM(θ̂)"]
alias: [consistencia, consistente, eficiencia, eficiente, estimador consistente, estimador eficiente, propiedades de los estimadores, consistency, efficiency, media o mediana, desigualdad de chebyshev]
preguntas: ["¿Qué hace bueno a un estimador?", "¿Es mejor la media o la mediana?"]
respuesta: "Un buen estimador no tiene sesgo, varía poco entre muestras y se acerca al valor real con más datos."
formula: |
  $$P\bigl(\n{1}{|\hat\theta-\theta|}>\n{2}{\varepsilon}\bigr)\le\frac{\n{3}{\text{ECM}(\hat\theta)}}{\varepsilon^2}$$
  1 arriba | cuánto fallas, hacia cualquier lado
  2 abajo | lo que estás dispuesto a tolerar; se lee "épsilon"
  3 arriba | cuánto falla en promedio, al cuadrado
  lee | la probabilidad de fallar por más de épsilon no pasa del error cuadrático medio dividido entre épsilon al cuadrado.
figura: buen-estimador
confunde:
  - [sesgo-varianza, "**\"Si es insesgado, es el mejor.\"** Es falso. Puede variar tanto que falle más que otro con un poco de sesgo. En la otra ficha la muestra es fija. Aquí también se mira qué pasa cuando crece."]
---
## La idea
Cuatro preguntas para cualquier estimador:

| Pregunta | Nombre | Qué se mira |
|---|---|---|
| ¿Acierta en promedio? | Insesgado | $E(\hat\theta)=\theta$ |
| ¿Cuánto falla en total? | Error cuadrático medio | sesgo² + varianza |
| ¿Mejora con más datos? | Consistente | Falla de más de $\varepsilon$ cada vez menos |
| ¿Varía menos que otros? | Eficiente | La menor varianza |

:::anota
$$\text{ECM}(\hat\theta)=\n{1}{\text{sesgo}^2}+\n{2}{V(\hat\theta)}$$
1 arriba | el sesgo: más gente no lo quita
2 abajo | la varianza: baja al entrevistar a más gente
:::

**Son propiedades distintas,** y un estimador puede tener una sin las otras. Para el promedio de una población:
- **La primera persona que contesta** es insesgada, y no es consistente: entrevistar a mil más no la cambia.
- **$\dfrac{k+1}{n+2}$** en vez de $\dfrac kn$ tiene sesgo, y es consistente. Con pocos datos suele fallar menos.
- **La mediana** en datos normales es insesgada y consistente, pero varía más que el promedio: para el mismo error necesita 57 % más entrevistas.

Con datos de colas muy largas pasa al revés: la mediana varía menos.

## Demostración
**El plan.** Hay que acotar cada cuánto se falla por más de $\varepsilon$ sin conocer la distribución. Cada falla grande aporta al menos $\varepsilon^2$ al error cuadrático medio. Si ese promedio es chico, las fallas grandes tienen que ser pocas.

### Error cuadrático medio y consistencia
Llama $D=(\hat\theta-\theta)^2$. Cada vez que fallas en más de $\varepsilon$, $D$ es mayor que $\varepsilon^2$. En las demás, $D$ no es negativo. Entonces el promedio de $D$ no puede bajar de
:::anota
$$\n{1}{E(D)}\ge\n{2}{\varepsilon^2}\cdot\n{3}{P(|\hat\theta-\theta|>\varepsilon)}$$
1 arriba | el promedio de todas las fallas al cuadrado
2 abajo | lo menos que suma cada falla grande
3 arriba | cada cuánto pasa una falla grande
:::
Divide entre $\varepsilon^2$. Es la desigualdad de Chebyshev. Si $E(D)\to0$, la probabilidad también. **Queda probado.**
:::usa sesgo-varianza a
El error cuadrático medio es sesgo al cuadrado más varianza.
:::
:::cuenta Con el promedio
Con desviación 9 y 900 casos, la probabilidad de fallar por más de 1 no pasa de 9 %:
:::anota
$$\frac{\n{1}{81/900}}{\n{2}{1^2}}=0.09$$
1 arriba | el ECM: varianza entre casos, sin sesgo
2 abajo | la falla que toleras
:::
La normal, que usa más información, dice 0.09 %.
:::

## Un ejemplo resuelto
Estimas una proporción real de 0.10 con 10 entrevistas.
1. **$k/n$:** sesgo 0, varianza $0.09/10=0.009$. ECM de 0.009.
1. **$(k+1)/(n+2)$:** su promedio es $2/12=0.167$, un sesgo de 0.067. La varianza es $0.9/144=0.00625$.

:::anota
$$\text{ECM}=\n{1}{0.0044}+\n{2}{0.0063}=0.0107$$
1 arriba | el sesgo, 0.067, al cuadrado
2 abajo | la varianza: menor que la de $k/n$
:::
Aquí gana el primero. Si la proporción real fuera 0.30, sería al revés: 0.0210 contra 0.0157. Depende de dónde esté el valor real.

## Problemas
### Encuestas para la mediana
En datos normales, la varianza de la mediana es 1.571 veces la del promedio. Tu promedio usó 400 entrevistas. ¿Cuántas necesita la mediana para el mismo error?
:::respuesta 628 1
Correcto.
:::
:::si 400
Varía más: necesita más.
:::
:::pista
La varianza se divide entre el número de entrevistas. Si una es mayor, hacen falta más entrevistas en esa misma proporción.
:::
:::pista
$400\cdot1.571$.
:::
:::solución
La varianza se divide entre $n$. Para compensar una varianza 1.571 veces mayor, $n$ crece igual: $400\cdot1.571=628.4$, unas 628.
:::
### Cota de Chebyshev
Un estimador insesgado tiene error estándar de 2. ¿Cuál es la cota de la probabilidad de fallar por más de 10?
:::respuesta 0.04
Correcto. Vale para cualquier forma de la distribución.
:::
:::si 0.2
Los dos se elevan al cuadrado.
:::
:::pista
Error estándar y tolerancia, los dos al cuadrado.
:::
:::solución
:::anota
$$\frac{\n{1}{2^2}}{\n{2}{10^2}}=0.04$$
1 arriba | la varianza; sin sesgo, es todo el ECM
2 abajo | la falla que preguntan
:::
:::
### Encuesta por redes sociales
Una encuesta por redes sociales estima el voto. Su sesgo es de 6 puntos con cualquier tamaño. ¿Es consistente?
:::opciones
- No :: Correcto. La varianza se va a cero y el sesgo se queda. Con un millón de respuestas sigue fallando por unos 6 puntos.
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
- **"Eficiente" siempre es respecto de un modelo.** El promedio es el más eficiente con datos normales. Con otros datos puede no serlo.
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
