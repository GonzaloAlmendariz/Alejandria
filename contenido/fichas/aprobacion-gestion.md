---
en: job approval, net approval
simbolos: []
alias: [aprobación presidencial, popularidad, saldo de aprobación, aprobación de un alcalde, job approval, net approval, approval rating]
preguntas: ["¿Cómo se mide la aprobación de una autoridad?", "¿Es significativo que la aprobación suba dos puntos?"]
respuesta: "Es el porcentaje que aprueba cómo alguien hace su trabajo. Restarle quienes desaprueban da el saldo, que resume las dos cifras y se mueve el doble."
formula: |
  $$e=\sqrt{\frac{\n{1}{a+d}-\n{2}{(a-d)^2}}{n}}$$
  1 arriba | aprueban más desaprueban
  2 arriba | el saldo, al cuadrado
  lee | el error del saldo es la raíz de lo que suman los dos menos el saldo al cuadrado, entre los entrevistados.
figura: aprobacion-gestion
confunde:
  - [confianza-encuesta, "**\"Aprueba al alcalde, entonces votaría por él.\"** Es falso: se puede aprobar la gestión y preferir a otro. En la otra ficha se mide confianza, que cambia más lento. Aquí, la opinión sobre un trabajo."]
---
## La idea
La pregunta casi no ha cambiado en ochenta años: **"¿Aprueba o desaprueba la manera en que [nombre] hace su trabajo?"**. Gallup la usa en Estados Unidos con esa forma desde los años cuarenta. Por eso se puede comparar a un presidente con otro.

**Lo que la hace buena es que se repite igual.** Si un mes se pregunta "¿aprueba?" y otro "¿cómo califica, de muy buena a muy mala?", las cifras no se comparan. "Regular" se lleva a mucha gente que antes tenía que elegir.

**Tres cifras, y conviene dar las tres:** aprueba, desaprueba y no precisa. "Aprueba 30 %" es distinto si desaprueba 60 o si desaprueba 40.

**El saldo** es la resta: $30-60=-30$. Resume bien y tiene dos trampas:

- **Se mueve el doble.** Si 2 de cada 100 pasan de desaprobar a aprobar, la aprobación sube 2 y el saldo sube 4.
- **Su margen también es casi el doble,** así que no es más sensible: solo parece moverse más.

**De un mes a otro** casi todo es azar. Se mira la línea de varios meses.

## Un ejemplo resuelto
Son datos inventados, con 1200 entrevistas: aprueba 30 %, desaprueba 60 % y no precisa 10 %.

:::anota
$$\sqrt{\frac{\n{1}{0.90}-\n{2}{0.30^2}}{1200}}=2.6\ \text{puntos}$$
1 arriba | los que opinan
2 arriba | el saldo es $-0.30$
:::
El saldo es $-30$, con un margen de $1.96\cdot2.6=5.1$ puntos.

**Al mes siguiente** aprueba 32 % y desaprueba 60 %. El saldo pasa a $-28$. ¿Mejoró? La aprobación subió 2 puntos. El margen de esa diferencia, con dos muestras de 1200, es 3.7. **No alcanza para decirlo.**

**Para detectar un cambio de 2 puntos** con dos encuestas harían falta unas 4100 entrevistas en cada una. Más barato es juntar tres meses seguidos.

## Problemas
### Error del saldo
De 800 personas, 45 % aprueba y 45 % desaprueba. ¿Cuántos puntos es el error estándar del saldo?
:::respuesta 3.35 0.03
Correcto.
:::
:::si 1.76
Ese es el error de una de las dos cifras.
:::
:::si 6.57
Ese es el margen: ya multiplicaste por 1.96.
:::
:::pista
El saldo es cero: queda $\sqrt{0.90/800}$.
:::
:::solución
$$\sqrt{\frac{0.90-0}{800}}=3.35\ \text{puntos}$$
:::
### Saldo después de un cambio
Aprueba 38 y desaprueba 50. De cada 100 personas, 3 pasan de desaprobar a aprobar. ¿Cuál es el nuevo saldo?
:::respuesta -6
Correcto. Subió 6 puntos con 3 personas de cada 100.
:::
:::si -9
Sumaste 3. También salieron de los que desaprueban.
:::
:::si -12
Ese es el saldo de antes.
:::
:::pista
$41-47$.
:::
:::solución
$$41-47=-6$$
:::
### Cambio de pregunta
Un alcalde encargó una encuesta que pregunta "¿Cómo califica la gestión?", con muy buena, buena, regular, mala y muy mala. Sale 24 % entre las dos primeras. En la anterior aprobaba el 41 %. ¿Qué se informa?
:::opciones
- Que no se pueden comparar, porque cambió la pregunta :: Correcto. Parte de quienes aprobaban eligió "regular".
- Que cayó 17 puntos :: No se sabe cuánto es por la pregunta.
- Que sumando "regular" aprueba la mayoría :: Quien dice regular no dijo que aprueba.
:::
:::pista
¿Dónde habría marcado antes quien ahora dice "regular"?
:::
:::solución
La primera. Para no perder la serie se hacen las dos preguntas una vez, cada una a la mitad de la muestra.
:::

## Cuándo no vale
- **Orden de las preguntas.** Si antes se preguntó por la inseguridad, la aprobación baja. Va al inicio.
- **La autoridad es poco conocida.** Con 40 % que no precisa, la aprobación baja dice que no lo conocen.
- **No dice por qué.** Hace falta una pregunta abierta: "¿por qué aprueba?".

## En R
```r
saldo <- function(a, d, n) c(saldo = a - d, error = sqrt((a + d - (a - d)^2) / n))
round(100 * saldo(.30, .60, 1200), 1)                          # -30 y 2.6
round(196 * sqrt(.30 * .70 / 1200 + .32 * .68 / 1200), 1)      # 3.7
```

## Para el informe
:::anota
"{1:Aprueba 32 %, desaprueba 60 % y no precisa 8 %}. {2:El cambio de 2 puntos frente a mayo está dentro del margen}. {3:En seis meses, la línea se mantiene entre 29 y 33}."
1 arriba | las tres cifras
2 abajo | el mes contra el mes
3 abajo | lo que sí se puede decir
:::

## Dónde leerlo
- <a href="https://news.gallup.com/opinion/polling-matters/352739/measuring-presidential-job-approval-years.aspx" target="_blank" rel="noreferrer">Gallup, la aprobación presidencial a través de los años</a>, abierto, en inglés. Historia de la pregunta.
