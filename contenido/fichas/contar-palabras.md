---
en: word frequency, bag of words, stop words, stemming
simbolos: []
alias: [frecuencia de palabras, nube de palabras, bolsa de palabras, palabras vacías, lematizar, limpieza de texto, bag of words, word cloud, stop words]
preguntas: ["¿Sirve una nube de palabras?", "¿Qué palabras quito antes de contar?", "¿Cuento palabras o personas?"]
respuesta: "Se quitan mayúsculas y palabras como \"de\" o \"la\", se juntan las variantes y se cuenta cuántas personas usan cada una. Sirve para empezar, no para concluir."
figura: contar-palabras
confunde:
  - [codificacion-temas, "Un código recoge una idea, se diga como se diga. Una palabra es solo una forma de decirla: \"no hay cupo\" y \"me mandaron de vuelta\" hablan de lo mismo sin compartir ninguna."]
---
## La idea
Contar palabras es la manera más rápida de dar un primer vistazo a miles de respuestas. El programa olvida el orden y se queda con cuántas veces aparece cada una. A eso se le llama **bolsa de palabras**.

**La limpieza cambia el resultado,** así que se escribe qué se hizo:

| Paso | Qué junta o quita | Qué se puede perder |
|:--|:--|:--|
| Minúsculas | "Agua" y "agua" | "SIS" y "sis" |
| Quitar tildes | "tuberia" y "tubería" | "papá" y "papa" |
| Quitar palabras vacías | "de", "la", "que" | El "no" de "no hay agua" |
| Juntar variantes | "robo", "robos", "robaron" | "poste" y "posta", si el recorte es muy corto |
| Corregir ortografía | "awa" y "agua" | Nombres de lugares y palabras de otra lengua |

En un estudio alemán con 5000 respuestas, el corrector automático cambió el sentido en 6 de cada 100 correcciones revisadas. Quitar palabras vacías y juntar variantes empeoró la clasificación posterior.

**Se cuentan personas.** Alguien que repite "agua" cuatro veces no vale por cuatro.

**La nube de palabras** muestra tamaños que nadie puede comparar, y una palabra larga parece más importante. Una lista de barras dice lo mismo y se lee.

## Un ejemplo resuelto
Son tres respuestas inventadas:
1. "No hay agua en la mañana."
1. "El agua llega sucia, agua marrón."
1. "Roban y nadie hace nada."

"Agua" aparece 3 veces y la dicen 2 personas de 3. "Hay" aparece una vez y no dice nada sin el "no". Por eso conviene contar también **parejas de palabras seguidas**: "no hay", "agua sucia".

Y la tercera respuesta habla de seguridad sin usar esa palabra. Ningún conteo lo va a mostrar.

## Problemas
### Personas que lo dicen
En 400 respuestas, la palabra "agua" aparece 210 veces. La usaron 140 personas. ¿Qué porcentaje de las personas la usó?
:::respuesta 35 % 0.1
Correcto.
:::
:::si 52.5
Contaste las veces que aparece. Varias personas la repitieron.
:::
:::pista
$140/400$.
:::
:::solución
$140/400=35\,\%$. Cada una de esas personas la dijo 1.5 veces en promedio.
:::
### Palabra que se quitó
El programa quitó las palabras vacías, entre ellas "no". La palabra más frecuente es "confío". ¿Qué se informa?
:::opciones
- Nada todavía: hay que ver cuántas respuestas decían "no confío" :: Correcto. Se vuelve a contar con parejas de palabras.
- Que predomina la confianza :: Puede ser lo contrario. El "no" se borró al limpiar.
- Que "confío" es la palabra más usada, sin interpretar :: El dato es cierto y quien lo lea entenderá que la gente confía.
:::
:::pista
¿Qué palabra podía ir antes?
:::
:::solución
Las listas de palabras vacías se revisan antes de usarlas. En español casi todas incluyen "no", "sin", "poco" y "nada".
:::
### Pedido del cliente
El cliente pide una nube de palabras para la portada del informe. ¿Qué conviene?
:::opciones
- Hacerla si es adorno, y poner los resultados en una tabla de códigos :: Correcto. Como imagen no hace daño. Como resultado, se lee mal.
- Usarla como resultado principal :: No muestra ideas, solo palabras sueltas, y el tamaño no se puede comparar.
- Negarse :: Se puede atender el pedido sin apoyar conclusiones en ella.
:::
:::pista
¿Va a sacar alguien una conclusión de esa imagen?
:::
:::solución
Si va, se quitan las palabras de la propia pregunta. En "¿qué mejoraría de la posta?", la palabra más grande suele ser "posta".
:::

## Cuándo no vale
- **Para decir qué porcentaje opina algo.** Eso pide códigos: [[codificacion-temas]].
- **Con ironía o jerga,** la palabra dice una cosa y la persona, otra.
- **Con respuestas en quechua, aimara u otra lengua,** las listas y los correctores del español no sirven.
- **Con menos de unas cien respuestas** es más rápido y mejor leerlas.

## En R
```r
x <- c("No hay agua en la mañana.", "El agua llega sucia, agua marrón.", "Roban y nadie hace nada.")
p <- strsplit(tolower(gsub("[[:punct:]]", "", x)), " +")
c(veces = sum(unlist(p) == "agua"), personas = sum(sapply(p, function(v) "agua" %in% v)))   # 3 y 2
```

## Para el informe
"Se pasó todo a minúsculas y se quitaron 180 palabras sin contenido, sin incluir las negaciones. La lista está en el anexo. Se cuenta cuántas personas usaron cada palabra."

## Dónde leerlo
<a href="https://www.tidytextmining.com/preface" target="_blank" rel="noreferrer">Text Mining with R</a>, de Silge y Robinson, en inglés y de lectura libre: cómo pasar de un texto a una tabla de palabras. El estudio alemán está en <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9403118" target="_blank" rel="noreferrer">Frontiers in Big Data</a>.
