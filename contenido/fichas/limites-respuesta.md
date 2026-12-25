---
en: worst-case bounds for nonresponse, Manski bounds
simbolos: [r]
alias: [límites por falta de respuesta, peor caso, manski bounds, worst-case bounds, qué pasaría si los que no contestaron, intervalo sin supuestos, identificación parcial]
preguntas: ["¿Cuánto podrían cambiar el resultado los que no contestaron?", "¿Qué puedo afirmar sin suponer nada?"]
respuesta: "Se calcula el resultado como si todos los que faltan dijeran que no, y como si todos dijeran que sí. El valor de la muestra completa está entre los dos."
formula: |
  $$\n{1}{r\,p}\;\le\;\text{real}\;\le\;r\,p+\n{2}{(1-r)}$$
  1 abajo | los que faltan dicen que no
  2 arriba | los que faltan dicen que sí
  lee | el valor real está entre la parte que contestó y dijo sí, y esa misma más todos los que no contestaron.
figura: limites-respuesta
confunde:
  - [cotas-lee, "**\"El margen de error ya cubre a los que no contestaron.\"** Es falso. El margen habla del azar del sorteo. En la otra ficha se ponen límites al efecto de un programa cuando se pierde gente. Aquí, a un porcentaje de una encuesta."]
---
## La idea
Contestó el 70 % y de ellos el 40 % aprueba. ¿Qué piensa el otro 30 %?

**No se sabe. Pero hay dos extremos.** Si ninguno aprueba, el total es 28 %. Si todos aprueban, 58 %. **Lo real está ahí dentro, sin suponer nada.**

**El ancho es la parte que no contestó.** 30 % sin respuesta, 30 puntos de ancho. No depende de cuántas entrevistas se hicieron.

**Es demasiado ancho para un titular, y sirve para tres cosas:**
- Ver cuánto del resultado depende de suposiciones.
- Saber si la conclusión resiste. Si el límite bajo ya pasa de 50 %, es mayoría aunque todos los que faltan estén en contra.
- Probar un supuesto intermedio: "¿y si los que faltan aprueban la mitad de lo que aprueban los demás?"

**Una tasa alta no asegura un sesgo chico.** Al reunir 59 estudios, la tasa de no respuesta explicaba apenas el 4 % de las diferencias en el sesgo. Los límites dicen lo peor que puede pasar, y no lo que suele pasar.

## Un ejemplo resuelto
Son datos inventados. Contestó el 80 % y el 65 % de ellos está a favor:
:::anota
$$\n{1}{0.8\cdot65}=52\,\%\qquad52+\n{2}{20}=72\,\%$$
1 abajo | si ningún ausente está a favor
2 abajo | si todos lo están
:::
**Aun en el peor caso hay mayoría.** Esa frase no depende de ningún supuesto sobre los que faltan. Solo falta el margen del sorteo.

**Con un supuesto razonable.** Si entre los que faltan está a favor entre el 45 % y el 65 %, el total va de $52+0.2\cdot45=61$ a $65$ %.

## Problemas
### Límite de abajo
Contestó el 60 % y de ellos el 50 % usa el servicio. ¿Cuál es el porcentaje más bajo posible para toda la muestra?
:::respuesta 30 %
Correcto.
:::
:::si 50
Ese es el de los que contestaron.
:::
:::si 10
Restaste los que faltan. Los que faltan no pueden quitar a los que dijeron que sí.
:::
:::pista
Si ninguno de los que faltan lo usa, solo cuentan los que contestaron y dijeron que sí.
:::
:::solución
$$0.60\cdot50=30$$
:::
### Límite de arriba
Contestó el 60 % y de ellos el 50 % usa el servicio. ¿Cuál es el porcentaje más alto posible?
:::respuesta 70 %
Correcto.
:::
:::si 90
Sumaste los 40 puntos a 50. El 50 % es solo de los que contestaron.
:::
:::si 100
Los que contestaron que no siguen siendo no.
:::
:::pista
Al 30 % se le suman todos los que faltan.
:::
:::solución
$$30+40=70$$
:::
### Conclusión que resiste
Contestó el 75 % y de ellos el 60 % aprueba la norma. ¿Se puede afirmar que la mayoría de la muestra la aprueba, sin suponer nada?
:::opciones
- No, porque el límite bajo es 45 % :: Correcto. Para afirmarlo hace falta suponer algo sobre los que faltan, y se dice qué.
- Sí, porque 60 % es mayoría :: Lo es entre los que contestaron.
- No, porque nunca se puede afirmar nada :: Con 85 % de respuesta, el límite bajo sería 51 %.
:::
:::pista
Calcula $0.75\cdot60$.
:::
:::solución
La primera. Alcanza con que apruebe el 20 % de los que faltan: $45+0.25\cdot20=50$.
:::

## Cuándo no vale
- **Es un promedio de algo sin tope.** Con ingresos no hay un máximo posible. Se fija uno razonable y se dice.
- **Se presentan como un intervalo de confianza.** No tienen una probabilidad. Al margen del sorteo se le suma aparte.
- **Falta gente que nunca estuvo en la lista.** Los límites hablan de los sorteados que no contestaron.
- **Se usan para descartar toda encuesta.** El peor caso casi nunca pasa. Sirven para saber cuánto se está suponiendo.

## En R
```r
lim <- function(r, p) round(c(bajo = r * p, alto = r * p + 100 * (1 - r)), 1)
lim(.80, 65); lim(.60, 50); lim(.75, 60)      # 52 72, 30 70, 45 70
.8 * 65 + .2 * c(45, 65)                      # 61 65
```

## Para el informe
:::anota
"Contestó {1:el 80 %} de los sorteados y el 65 % está a favor. {2:Aunque todos los que no contestaron estuvieran en contra, serían el 52 % de la muestra}. {3:A eso se agrega el margen de error del sorteo}."
1 arriba | siempre con la tasa
2 abajo | la frase que no supone nada
3 abajo | son dos cosas distintas
:::

## Dónde leerlo
- <a href="https://econwpa.ub.uni-muenchen.de/econ-wp/em/papers/9602/9602007.pdf" target="_blank" rel="noreferrer">Un trabajo de Horowitz y Manski sobre límites con datos que faltan</a>, abierto y en inglés, para quien quiera la teoría.
- <a href="https://www.rti.org/publication/impact-nonresponse-rates-nonresponse-bias-meta-analysis" target="_blank" rel="noreferrer">Groves y Peytcheva (2008)</a>, resumen abierto y en inglés. Los 59 estudios sobre tasa y sesgo.
