---
en: emigration undercount, whole-household migration
simbolos: [h, r]
alias: [emigrantes, migración internacional, encuesta de migración, familiares en el extranjero, remesas, emigration, migrantes que no aparecen]
preguntas: ["¿Cuántos se fueron del país?", "¿Se puede medir la emigración con una encuesta de hogares?"]
respuesta: "La encuesta pregunta a los que se quedaron por los que se fueron. Cuando se fue el hogar entero, no queda nadie que lo cuente, y el número sale bajo."
formula: |
  $$\text{se fueron}=\frac{\n{1}{\text{contados}}}{(1-\n{2}{h})(1-\n{3}{r})}$$
  1 arriba | los que mencionó su familia
  2 abajo | parte que se fue con todo el hogar
  3 arriba | de los demás, parte que nadie mencionó
  lee | los emigrantes contados, divididos entre la parte que tenía quien la contara y sí fue contada.
figura: emigracion-hogar
confunde:
  - [marco, "**\"Con una muestra más grande aparecen los que faltan.\"** Es falso: en su casa ya no hay nadie, o viven otros. En la otra ficha falta gente que vive aquí y no está en la lista. Aquí falta gente que ya no vive aquí."]
---
## La idea
Se toca una puerta y se pregunta: "¿Alguien que vivía aquí hace cinco años vive ahora en otro país?". Es la manera más común de contar emigrantes desde donde salieron. Se pierden dos grupos.

**Los que se fueron todos juntos.** Si la familia completa cruzó la frontera, en su casa no hay a quién preguntar.

**Los que nadie menciona.** Porque se fueron hace mucho, porque ya no se los cuenta como de la casa, o porque viajaron sin papeles.

**¿Cuánto se pierde?** Una encuesta mexicana siguió a las mismas personas de 2002 a 2005, también si cruzaban la frontera. Así se supo quiénes estaban de verdad en Estados Unidos: el 14.5 % se había ido con todo el hogar y al 36.2 % su familia no lo había reportado. **La encuesta de hogares habría visto a la mitad.**

**Y los que faltan son distintos.** En ese estudio faltaban más mujeres y niños. Quien se va solo suele ser hombre y deja a alguien que lo cuente.

**Por eso se acorta el período.** Preguntar por quienes salieron en los últimos cinco años trae respuestas más exactas que preguntar por cualquiera que haya vivido ahí.

## Un ejemplo resuelto
Son datos inventados. En una región la encuesta estima 1200 emigrantes en cinco años. Un estudio que siguió a las familias encontró que el 20 % salió con todo el hogar. De los demás, al 25 % nadie lo mencionó.
:::anota
$$\frac{1200}{\n{1}{0.80}\cdot\n{2}{0.75}}=\frac{1200}{0.60}=2000$$
1 abajo | dejaron a alguien en casa
2 abajo | y ese alguien los mencionó
:::
**Se fueron cerca de 2000. La encuesta vio al 60 %.**

**El 20 % y el 25 % vienen de otro estudio, y eso se dice.** Si en vez de 20 % fuera 30 %, serían 2290.

## Problemas
### Hogares completos
Una encuesta estima 900 emigrantes. Se sabe que el 10 % salió con todo su hogar, y las familias que quedaron mencionan a todos. ¿Cuántos se fueron?
:::respuesta 1000
Correcto.
:::
:::si 990
Sumaste el 10 % de 900. El 10 % es de todos los que se fueron, y 900 son el 90 %.
:::
:::si 810
Le quitaste el 10 %. Los contados ya son menos que los reales.
:::
:::pista
900 es el 90 % de un número.
:::
:::solución
$$\frac{900}{1-0.10}=1000$$
:::
### Las dos pérdidas
Se cuentan 540 emigrantes. El 10 % salió con todo el hogar. De los demás, al 40 % nadie lo mencionó. ¿Cuántos se fueron?
:::respuesta 1000
Correcto.
:::
:::si 1080
Sumaste los dos porcentajes. El 40 % se calcula sobre los que dejaron a alguien.
:::
:::si 900
Falta corregir por los hogares que se fueron completos.
:::
:::pista
De cada 100, 90 dejaron a alguien. De esos 90, mencionaron al 60 %.
:::
:::solución
$$\frac{540}{0.90\cdot0.60}=\frac{540}{0.54}=1000$$
:::
### Mujeres emigrantes
La encuesta de hogares dice que el 35 % de los emigrantes son mujeres. ¿Cómo se lee?
:::opciones
- Puede ser más: las que viajan con toda la familia no aparecen :: Correcto. Pasó en la encuesta mexicana. Se compara con las encuestas del país de llegada, donde sí están.
- Es 35 %, la muestra es grande :: El tamaño no trae a los hogares que ya no están.
- Puede ser menos, porque se las recuerda más :: No es lo que se encontró donde se pudo comprobar.
:::
:::pista
¿Quién contesta por una familia que se fue entera?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Se usan los porcentajes de otro país.** Donde casi todos viajan solos, la corrección es chica. Donde huyen familias enteras, es enorme.
- **Interesa el dinero que envían.** Las remesas tienen su propio error: se olvidan los envíos chicos y se calla el monto. Se comparan con los registros de las empresas de envío.
- **Hay pocos emigrantes en la zona.** Se eligen más hogares donde hay más, y se corrige con pesos.
- **Regresaron.** A quien volvió se le pregunta directamente.

## En R
```r
fueron <- function(contados, h, r) contados / ((1 - h) * (1 - r))
c(fueron(1200, .20, .25), fueron(1200, .30, .25))          # 2000.000 2285.714
c(fueron(900, .10, 0), fueron(540, .10, .40))              # 1000 1000
round(100 * (1 - .145 - .362), 1)                          # 49.3
```

## Para el informe
:::anota
"Los hogares mencionan a {1:1200 emigrantes en cinco años}. {2:No se cuentan los hogares que salieron completos}. {3:Con las pérdidas de otro estudio serían cerca de 2000}."
1 arriba | lo que vio la encuesta
2 abajo | lo que no puede ver
3 abajo | la corrección, aparte y con su origen
:::

## Dónde leerlo
- <a href="https://globalmigration.ucdavis.edu/node/1356" target="_blank" rel="noreferrer">Hamilton y Savinar (2015)</a>, resumen y artículo abiertos, en inglés. De ahí salen los datos de México.
- <a href="https://documents1.worldbank.org/curated/en/469411587035709456/pdf/Improving-the-Measurement-and-Policy-Relevance-of-Migration-Information-in-Multi-Topic-Household-Surveys.pdf" target="_blank" rel="noreferrer">Guía del Banco Mundial (2012)</a>, abierta y en inglés. Qué preguntar, a quién y cómo encontrar suficientes hogares.
