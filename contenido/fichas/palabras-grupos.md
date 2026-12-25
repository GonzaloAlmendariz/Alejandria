---
en: keyness, log-likelihood, log ratio
simbolos: []
alias: [palabras que distinguen, comparar palabras, keyness, log-likelihood, log ratio, palabras de hombres y mujeres]
preguntas: ["¿Qué palabras usan más las mujeres que los hombres?", "¿Cómo comparo dos grupos que escribieron distinto?"]
respuesta: "Se compara cuántas veces por cada mil palabras aparece en cada grupo. Una prueba dice si puede ser azar, y el cociente, cuánto más se usa."
formula: |
  $$\frac{\n{1}{60/8000}}{\n{2}{15/6000}}=\n{3}{3}$$
  1 arriba | 7.5 por cada mil, mujeres
  2 abajo | 2.5 por cada mil, hombres
  3 arriba | la usan tres veces más
  lee | sesenta entre ocho mil, dividido entre quince entre seis mil, da tres.
confunde:
  - [tf-idf, "El tf-idf ordena palabras propias entre varios textos y anula las que están en todos. Aquí una palabra puede estar en los dos grupos y ser mucho más común en uno."]
---
## La idea
Las mujeres escribieron 8000 palabras y los hombres, 6000. "Cuidado" aparece 60 veces entre ellas y 15 entre ellos. No se compara 60 con 15: un grupo escribió más. Se compara **la tasa por cada mil palabras**.

Hacen falta dos números, porque responden preguntas distintas:
- **¿Cuánto más?** El cociente entre las dos tasas. Aquí, 3.
- **¿Puede ser azar?** La prueba $G^2$, que compara lo que hubo con lo que se esperaría si los dos grupos hablaran igual. Pasa el 5 % desde 3.84.

Con muchos textos, casi cualquier palabra pasa la prueba. Por eso se ordena por el cociente, y la prueba y un mínimo de personas sirven para descartar.

## Un ejemplo resuelto
Si los dos grupos usaran "cuidado" igual, las 75 veces se repartirían según cuánto escribió cada uno.
:::anota
$$E_1=75\cdot\frac{\n{1}{8000}}{14000}=42.9\qquad E_2=75\cdot\frac{\n{2}{6000}}{14000}=32.1$$
1 arriba | lo que escribieron ellas
2 arriba | lo que escribieron ellos
:::
:::anota
$$G^2=2\Bigl(\n{1}{60}\ln\frac{60}{42.9}+15\ln\frac{15}{\n{2}{32.1}}\Bigr)=\n{3}{17.5}$$
1 arriba | las que hubo
2 abajo | las que se esperaban
3 arriba | muy por encima de 3.84
:::

**Falta ver quién lo dijo.** Si fueron 48 de 400 mujeres y 12 de 300 hombres, son 12 % y 4 %. Eso es lo que se informa: personas, con su [[dos-proporciones|intervalo para la diferencia]].

## Problemas
### Cuántas veces más
"Miedo" aparece 30 veces en las 5000 palabras de los jóvenes y 12 veces en las 6000 de los mayores. ¿Cuántas veces más la usan los jóvenes?
:::respuesta 3 0.01
Correcto.
:::
:::si 2.5
Dividiste los conteos. Los mayores escribieron más palabras.
:::
:::pista
Son 6 y 2 por cada mil.
:::
:::solución
$\frac{30/5000}{12/6000}=\frac{0.006}{0.002}=3$.
:::
### Veces esperadas
Una palabra aparece 40 veces en total. El grupo A escribió 3000 de las 10\,000 palabras. Si los dos la usaran igual, ¿cuántas veces saldría en el grupo A?
:::respuesta 12 0.05
Correcto.
:::
:::si 20
Eso sería si los dos hubieran escrito lo mismo.
:::
:::pista
El grupo A escribió el 30 %.
:::
:::solución
$40\cdot3000/10\,000=12$.
:::
### Una persona insistente
"Injusticia" sale 20 veces en el grupo A y 2 en el B, y la prueba da significativa. De las 20, 18 son de la misma persona. ¿Qué se concluye?
:::opciones
- Que una persona habló mucho de eso: en el grupo A la usaron pocas :: Correcto. La prueba supone que cada palabra es independiente, y las de una persona no lo son.
- Que el grupo A está más preocupado por la injusticia :: Se apoya en una sola persona.
- Que hay que quitar a esa persona :: Su respuesta vale. Lo que cambia es la cuenta: cada persona cuenta una vez.
:::
:::pista
¿Cuántas personas la usaron?
:::
:::solución
Contando personas serían, como mucho, 3 contra 2. Por eso se fija antes un mínimo, por ejemplo cinco personas por palabra.
:::

## Cuándo no vale
- **Se prueban cientos de palabras a la vez.** Con 1000 palabras y sin ninguna diferencia real, unas 50 pasarían el corte de 5 %: [[muchas]].
- **Las palabras de una misma persona no son independientes,** así que el $G^2$ exagera. Lo firme es contar personas.
- **Si la palabra no aparece en un grupo,** el cociente no existe. Algunos programas suman medio caso a cada lado y hay que decirlo.

## En R
```r
a <- 60; b <- 15; A <- 8000; B <- 6000; E <- (a + b) * c(A, B) / (A + B)
c((a / A) / (b / B), 2 * sum(c(a, b) * log(c(a, b) / E)))                # 3 y 17.5
prop.test(c(48, 12), c(400, 300), correct = FALSE)$conf.int              # 0.041 a 0.119
```

## Para el informe
"El 12 % de las mujeres y el 4 % de los hombres mencionaron la palabra 'cuidado' o una variante. Se compararon 640 palabras y se muestran las que usaron al menos 10 personas."

## Dónde leerlo
<a href="https://ucrel.lancs.ac.uk/llwizard.html" target="_blank" rel="noreferrer">La calculadora de la Universidad de Lancaster</a>, en inglés, trae la fórmula del $G^2$, los cortes y varias medidas de cuánto difieren.
