---
en: topic model, latent Dirichlet allocation, clustering
simbolos: []
alias: [modelo de temas, temas automáticos, LDA, agrupar textos, topic model, clustering de textos]
preguntas: ["¿Puede el programa decirme de qué habla la gente?", "¿Cuántos temas le pido?"]
respuesta: "El programa junta palabras que suelen ir juntas y las llama temas. Tú decides cuántos y les pones nombre. Ayuda a explorar y no reemplaza la lectura."
figura: temas-automaticos
confunde:
  - [clasificar-texto, "Ahí el equipo define los códigos y el programa los aplica. Aquí el programa propone grupos sin saber qué te interesa."]
  - [codificacion-temas, "Un tema de análisis temático es una idea que responde tu pregunta. Uno automático es una lista de palabras que aparecen juntas. Puede no significar nada."]
---
## La idea
Un **modelo de temas** imagina que cada texto es una mezcla. Un reclamo puede ser 70 % "agua" y 30 % "cobros". Cada tema es una lista de palabras con su probabilidad. El programa solo ve los textos y busca las listas y las mezclas que mejor los explican.

Lo que entrega son listas como estas, inventadas:

| Tema | Palabras más probables | Nombre que puso el equipo |
|--:|:--|:--|
| 1 | agua, horas, tubería, corte, cisterna | Cortes de agua |
| 2 | recibo, cobro, medidor, soles, reclamo | Cobros |
| 3 | señor, buenos, días, gracias, favor | Saludos: se descarta |

**El nombre lo pone una persona,** después de leer varios textos de cada tema. El programa no sabe qué significa ninguno.

**El número de temas lo eliges tú.** Con pocos, se mezclan asuntos distintos. Con muchos, uno se parte en tres. Las medidas de ajuste no lo resuelven: en un experimento con lectores, los modelos con mejor ajuste no eran los que se entendían mejor, y a veces eran peores.

**Prueba de la palabra intrusa.** Se muestran las cinco palabras principales de un tema y una de otro, mezcladas. Si la gente encuentra la que sobra, el tema se entiende.

## Un ejemplo resuelto
En el tema "Cortes de agua", la palabra "horas" tiene una probabilidad de 0.06. En "Cobros", 0.01. Un reclamo es 70 % del primero y 30 % del segundo.
:::anota
$$\n{1}{0.70}\cdot0.06+\n{2}{0.30}\cdot0.01=\n{3}{0.045}$$
1 arriba | parte que habla de cortes
2 abajo | parte que habla de cobros
3 arriba | de cada 1000 palabras, 45 "horas"
:::

El programa hace este cálculo al revés: ve cuántas veces sale cada palabra y busca la mezcla que mejor lo explica.

## Problemas
### Probabilidad de una palabra
"Agua" tiene probabilidad 0.10 en el tema A y 0.01 en el tema B. Un texto es 60 % A y 40 % B. ¿Qué probabilidad tiene "agua" en ese texto?
:::respuesta 0.064 0.0005
Correcto.
:::
:::si 0.055
Promediaste como si los dos temas pesaran lo mismo.
:::
:::pista
$0.60\cdot0.10+0.40\cdot0.01$.
:::
:::solución
$0.060+0.004=0.064$.
:::
### Palabra intrusa
En la prueba se muestran 6 palabras y una es intrusa. ¿Qué porcentaje acertaría alguien que elige al azar?
:::respuesta 16.7 % 0.1
Correcto. Un tema que se entiende tiene que pasar de largo ese número.
:::
:::si 50
Eso sería con dos opciones.
:::
:::pista
Una de seis.
:::
:::solución
$1/6=16.7\,\%$. Si 20 personas ven un tema y aciertan 4, ese tema no se entiende.
:::
### Porcentaje de un tema
El programa dice que el tema "Cobros" ocupa el 22 % de los textos. ¿Se puede escribir "el 22 % de los usuarios reclama por cobros"?
:::opciones
- No: es una parte de las palabras, y depende de cuántos temas se pidieron :: Correcto. Para contar usuarios se define el código y se clasifica cada reclamo.
- Sí, si el nombre del tema está bien puesto :: El nombre no cambia lo que se midió.
- Sí, con su margen de error :: El margen no arregla que la unidad sea otra.
:::
:::pista
¿Qué pasa con el 22 % si pides el doble de temas?
:::
:::solución
El tema sirve para descubrir el asunto. Después se cuenta con [[clasificar-texto|clasificación]] o a mano.
:::

## Cuándo no vale
- **Con respuestas de una línea** hay muy pocas palabras por texto para ver cuáles van juntas.
- **Si se corre otra vez** pueden salir otros temas. Se repite varias veces y se conserva lo que vuelve a salir.
- **Para confirmar una hipótesis.** Quien ya sabe qué busca escribe sus códigos.

## En R
```r
.7 * .06 + .3 * .01                                                      # 0.045
.6 * .10 + .4 * .01                                                      # 0.064
```

## Para el informe
"Para explorar los 12 mil reclamos se usó un modelo de temas con 15 grupos. Dos personas leyeron 20 reclamos de cada uno, descartaron 4 y nombraron los demás. Los porcentajes de este informe salen de la codificación posterior."

## Dónde leerlo
<a href="https://www.tidytextmining.com/topicmodeling" target="_blank" rel="noreferrer">Text Mining with R, capítulo 6</a>, en inglés: cómo se ajusta uno y cómo se leen sus dos tablas. El experimento con lectores es <a href="https://papers.nips.cc/paper/2009/hash/f92586a25bb3145facd64ab20fd554ff-Abstract.html" target="_blank" rel="noreferrer">Reading Tea Leaves</a>.
