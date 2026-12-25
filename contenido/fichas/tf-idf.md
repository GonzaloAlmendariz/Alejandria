---
en: term frequency, inverse document frequency, tf-idf
simbolos: ["N", "n"]
alias: [tf-idf, tfidf, palabras características, palabras propias, frecuencia inversa, inverse document frequency]
preguntas: ["¿Qué palabras son propias de cada grupo focal?", "¿Cómo dejo de ver siempre las mismas palabras?"]
respuesta: "Multiplica cuánto se usa una palabra en un texto por cuán rara es en los demás. Una palabra que está en todos vale cero. Quedan arriba las propias."
formula: |
  $$\n{1}{\text{tf}}\times\n{2}{\ln\frac{N}{n}}$$
  1 arriba | parte del texto que es esa palabra
  2 abajo | cero si está en todos
  lee | la frecuencia de la palabra en el texto por el logaritmo del número de textos entre los que la contienen.
figura: tf-idf
confunde:
  - [contar-palabras, "El conteo dice qué se repite. El tf-idf dice qué distingue a un texto de los demás. \"Agua\" puede ser lo más dicho en todos y no distinguir a ninguno."]
  - [palabras-grupos, "Con dos grupos, ahí se compara la tasa de cada palabra y se ve si la diferencia puede ser azar. El tf-idf solo ordena, no prueba nada."]
---
## La idea
Hiciste grupos focales en varias regiones. En todas, las palabras más repetidas son "agua", "gente" y "autoridades". Es cierto y no ayuda a ver qué tiene de propio cada una.

El **tf-idf** junta dos cosas:
- **La frecuencia en el texto** (tf): de cada 100 palabras, cuántas son esa.
- **Lo rara que es entre los textos** (idf): el logaritmo de $N/n$. $N$ es el número de textos y $n$, en cuántos aparece.

Si está en todos los textos, $N/n=1$ y su logaritmo es cero. La palabra desaparece sola, sin una lista de palabras vacías.

**Es una regla práctica.** Sirve para decidir qué leer primero. No tiene margen de error ni un valor a partir del cual algo sea importante.

## Un ejemplo resuelto
Son cuatro grupos focales inventados, uno por región. El de la selva tiene 300 palabras.

| Palabra | Veces | tf | Grupos con ella | $\ln(N/n)$ | tf-idf |
|:--|--:|--:|--:|--:|--:|
| agua | 24 | 0.080 | 4 | 0 | 0 |
| posta | 12 | 0.040 | 2 | 0.693 | 0.028 |
| creciente | 6 | 0.020 | 1 | 1.386 | 0.028 |

:::anota
$$\n{1}{\frac{6}{300}}\times\n{2}{\ln\frac41}=0.02\times1.386=\n{3}{0.028}$$
1 abajo | poco usada
2 arriba | pero solo aquí
3 abajo | igual que "posta", dicha el doble de veces
:::

"Agua" era la más dicha y quedó última. "Creciente" sube, y al leer esas seis frases se entiende que el río se lleva las tuberías cada año.

## Problemas
### Palabra de un solo texto
Una palabra aparece 5 veces en un texto de 250. De los 8 textos, solo ese la contiene. ¿Cuánto vale su tf-idf, con logaritmo natural?
:::respuesta 0.0416 0.0003
Correcto.
:::
:::si 0.02
Esa es solo la frecuencia. Falta multiplicar por la rareza.
:::
:::si 0.0181
Usaste el logaritmo de base 10. Se puede, pero todos los textos tienen que ir con el mismo.
:::
:::pista
$\frac{5}{250}\ln 8$.
:::
:::solución
$0.02\times2.079=0.0416$.
:::
### Palabra de todos
"Gente" es el 5 % de las palabras de un texto y aparece en los diez textos. ¿Cuánto vale su tf-idf?
:::respuesta 0 0.0001
Correcto. Por muy repetida que sea, no distingue a ninguno.
:::
:::si 0.05
Esa es la frecuencia. El logaritmo de $10/10$ es cero.
:::
:::pista
$\ln 1$.
:::
:::solución
$0.05\times\ln(10/10)=0.05\times0=0$.
:::
### Lo que quedó arriba
En cinco entrevistas, las palabras con tf-idf más alto son "Rosmery", "ajá" y "Tarapoto". ¿Qué se hace?
:::opciones
- Quitar nombres y muletillas, y volver a calcular :: Correcto. Son propias de cada entrevista y no dicen nada del tema.
- Informarlas como hallazgo :: Solo dicen quién habló y dónde.
- Descartar el método :: Hizo lo que tenía que hacer: encontrar lo que distingue a cada texto. Falta limpiar.
:::
:::pista
¿Qué tienen en común esas palabras?
:::
:::solución
Los nombres propios casi siempre quedan arriba. Además, publicarlos puede identificar a una persona: [[anonimizar]].
:::

## Cuándo no vale
- **Con pocos textos,** una palabra dicha una vez en uno solo sube mucho. Se pide un mínimo de veces.
- **Con respuestas de una línea** no hay frecuencia que medir. Se juntan por grupo: todas las de la selva forman un texto.
- **Si cambia el conjunto de textos,** cambian todos los valores. No se comparan entre estudios.

## En R
```r
tfidf <- function(veces, total, con, N) veces / total * log(N / con)
round(c(tfidf(24, 300, 4, 4), tfidf(12, 300, 2, 4), tfidf(6, 300, 1, 4), tfidf(5, 250, 1, 8)), 4)   # 0, 0.0277, 0.0277 y 0.0416
```

## Para el informe
"Para elegir qué fragmentos leer, se ordenaron las palabras por cuánto distinguen a cada región (tf-idf). Las conclusiones salen de la lectura."

## Dónde leerlo
<a href="https://tidytextmining.com/tfidf" target="_blank" rel="noreferrer">Text Mining with R, capítulo 3</a>, en inglés: el cálculo con novelas y textos de física, y por qué hay que limpiar después.
