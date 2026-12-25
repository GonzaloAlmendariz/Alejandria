---
en: dictionary methods, sentiment analysis
simbolos: []
alias: [análisis de sentimiento, tono, polaridad, comentarios positivos y negativos, diccionario de palabras, sentiment analysis, dictionary method]
preguntas: ["¿Puedo saber si los comentarios son positivos?", "¿Confío en el análisis de sentimiento?"]
respuesta: "Un diccionario suma palabras buenas y resta malas. Es rápido y transparente, y falla con negaciones, ironía y palabras que cambian de sentido según el tema. Se comprueba leyendo."
confunde:
  - [clasificar-texto, "El diccionario usa una lista escrita por alguien. La clasificación automática aprende de respuestas que tu equipo ya codificó, así que se adapta a tu tema."]
  - [diccionario-base, "Ese es el documento que explica las columnas de una base. Este es una lista de palabras con un signo."]
---
## La idea
Llegaron 8000 comentarios sobre un servicio. Un diccionario de tono tiene una lista de palabras positivas y otra de negativas. Cada comentario recibe una nota según cuántas tenga de cada una.
:::anota
$$\text{tono}=\frac{\n{1}{\text{positivas}}-\n{2}{\text{negativas}}}{\n{3}{\text{positivas}+\text{negativas}}}$$
1 arriba | palabras de la primera lista
2 arriba | palabras de la segunda
3 abajo | de $-1$ a $1$
:::

**Su ventaja** es que se puede abrir y ver por qué dio esa nota. **Su problema** es que la lista se hizo para otro tema:

| Comentario inventado | Diccionario | Lectura |
|:--|:--|:--|
| "El trato no fue nada malo" | negativo | positivo |
| "Bonita la cola de tres horas" | positivo | negativo |
| "Tengo cáncer y me operaron" | negativo | neutro o positivo |
| "Pagué impuestos y aranceles" | negativo | neutro |

Con informes de empresas pasó lo mismo: palabras como "impuesto", "costo" o "cáncer" cuentan como negativas en un diccionario general y ahí solo describen el negocio.

**Un diccionario ajeno se prueba siempre.** Se lee una muestra al azar, sin mirar la nota, y se compara.

## Un ejemplo resuelto
Se leyeron 100 comentarios elegidos al azar. A mano, 35 eran negativos. El diccionario marcó 40 como negativos, y en 26 coincidió.
:::anota
$$\frac{\n{1}{26}}{\n{2}{40}}=65\,\%\qquad\frac{26}{\n{3}{35}}=74\,\%$$
1 arriba | negativos que sí lo eran
2 abajo | marcados por el diccionario
3 abajo | negativos de verdad
:::

De cada tres que marcó, uno no era una queja. Y se le escapó una de cada cuatro. Alcanza para decidir qué comentarios leer primero. No alcanza para escribir "el 40 % está descontento". Con esos mismos números se puede corregir el porcentaje: [[corregir-clasificacion]].

## Problemas
### Tono de un comentario
Un comentario largo tiene 6 palabras positivas y 2 negativas. ¿Cuánto vale su tono, de $-1$ a $1$?
:::respuesta 0.5
Correcto.
:::
:::si 4
Esa es la resta. Falta dividir entre las palabras con signo.
:::
:::si 0.75
Esa es la parte positiva. Falta restar la negativa.
:::
:::pista
$(6-2)/(6+2)$.
:::
:::solución
$4/8=0.5$.
:::
### Aciertos entre los marcados
De 150 comentarios leídos, 45 eran quejas. El diccionario marcó 50 y acertó en 30. De los que marcó, ¿qué porcentaje era queja?
:::respuesta 60 % 0.1
Correcto.
:::
:::si 66.7
Dividiste entre las quejas reales. Eso dice cuántas quejas encontró.
:::
:::pista
Se pregunta por los marcados.
:::
:::solución
$30/50=60\,\%$. De los otros 20 comentarios, ninguno era una queja.
:::
### Tono por distrito
El tono promedio de un distrito con mucha población quechuahablante es el más bajo. ¿Qué se revisa primero?
:::opciones
- Si el diccionario acierta igual en ese distrito :: Correcto. Si ahí se escribe distinto, el error puede ser mayor y crear una diferencia que no existe.
- Qué servicio está fallando ahí :: Puede ser. Antes hay que saber si la nota mide lo mismo.
- Si la muestra del distrito es grande :: Ayuda con el azar. No corrige un diccionario que ahí falla más.
:::
:::pista
¿Para quién se escribió la lista de palabras?
:::
:::solución
Se leen a mano unos 50 comentarios de cada distrito y se compara el acierto por separado.
:::

## Cuándo no vale
- **Con ironía, negaciones y jerga,** la suma de palabras no entiende la frase.
- **En una respuesta con dos temas,** el tono se promedia: "la doctora excelente, la espera horrible" da cero.
- **Sin una comprobación a mano,** no se sabe si mide tono o el vocabulario de cada lugar.

## En R
```r
pos <- c("buena", "excelente", "amable"); neg <- c("horrible", "malo", "sucio")
tono <- function(x) { p <- strsplit(tolower(gsub("[[:punct:]]", "", x)), " +")[[1]]; a <- sum(p %in% pos); b <- sum(p %in% neg); (a - b) / (a + b) }
c(tono("La doctora excelente, la espera horrible"), tono("El trato no fue nada malo"))   # 0 y -1
```

## Para el informe
"El tono se midió con un diccionario adaptado al tema. En 200 comentarios leídos a mano, acertó en 78 de cada 100. El resultado se usa para comparar meses, no como porcentaje de quejas."

## Dónde leerlo
Grimmer y Stewart, <a href="https://www.cambridge.org/core/journals/political-analysis/article/text-as-data-the-promise-and-pitfalls-of-automatic-content-analysis-methods-for-political-texts/F7AAC8B2909441603FEB25C156448F20" target="_blank" rel="noreferrer">Text as Data</a>, en inglés: qué puede y qué no puede hacer cada método con textos, y por qué ninguno se usa sin validar.
