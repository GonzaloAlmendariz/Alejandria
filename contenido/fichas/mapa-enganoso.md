---
en: misreading t-SNE and UMAP
simbolos: []
alias: [t-SNE, UMAP, reducción de dimensiones no lineal, nonlinear dimensionality reduction, mapa de embeddings, perplejidad, perplexity]
preguntas: ["Me mostraron un mapa de puntos hecho con UMAP. ¿Cómo lo leo?", "En el mapa se ven cinco islas. ¿Son cinco grupos?"]
respuesta: "Esos mapas cuidan qué casos están juntos y sacrifican lo demás. El tamaño de una isla, la distancia entre islas y hasta su existencia pueden ser efecto del método."
formula: |
  $$\n{1}{\text{vecinos: sí}}\qquad\n{2}{\text{distancias: no}}$$
  1 arriba | quién está al lado de quién
  2 abajo | qué tan lejos están dos islas
  lee | los vecinos sí se leen, las distancias entre islas no.
figura: mapa-enganoso
confunde:
  - [mapa-distancias, "Ese mapa trata de respetar todas las distancias, también las grandes. Este solo cuida a los vecinos cercanos."]
  - [cuantos-grupos, "**\"Se ven islas, luego hay grupos.\"** Con ciertos ajustes, puntos al azar también forman islas."]
---
## La idea
Mil respuestas abiertas, cada una con 300 números que resumen su sentido. Para verlas se usan t-SNE o UMAP, que las ponen en un plano. Salen islas de colores, muy convincentes.

**El método tiene una sola meta:** que los vecinos de cada punto en los datos sigan siendo sus vecinos en el dibujo. Para lograrlo estira, encoge y separa lo que haga falta.

| Se ve en el mapa | ¿Se puede creer? |
|:--|:--|
| Dos puntos pegados | Casi siempre: se parecen |
| Una isla más grande que otra | No: el método infla lo denso y encoge lo disperso |
| Dos islas más lejos que otras dos | No en general |
| Que haya islas | Hay que comprobarlo: el azar también las forma |
| La posición arriba, abajo, a la izquierda | No: no hay ejes |

**Los ajustes cambian el dibujo.** El principal es cuántos vecinos se miran. Con pocos, todo se rompe en grumos. Con muchos, se juntan. Con otra semilla, las islas cambian de lugar.

**Para qué sí sirve:** para explorar, encontrar casos mal clasificados y dar una vista general de los temas. **No para medir.**

## Un ejemplo resuelto
Un equipo muestra un mapa de 1000 comentarios con cinco islas y anuncia cinco temas. Antes de creerlo, cuatro comprobaciones:

1. **Repetir con otra semilla y con 5, 15 y 50 vecinos.** Si las islas se rehacen con otra gente, eran del dibujo.
2. **Agrupar con los datos originales,** los 300 números, y no con las dos coordenadas del mapa.
3. **Leer 20 comentarios de cada isla.** Si no se distinguen, no es un tema.
4. **Mezclar los datos al azar y hacer el mapa otra vez.** Muestra cuántas islas salen de la nada.

:::anota
$$\n{1}{5\text{ islas}}\;\to\;\n{2}{3\text{ temas}}$$
1 arriba | en el dibujo
2 abajo | que resisten las cuatro comprobaciones
:::

En este caso inventado, dos islas eran el mismo reclamo con distinta ortografía, y otra juntaba respuestas de una sola palabra.

## Problemas
### Dos islas lejanas
En un mapa de UMAP, la isla de "quejas por agua" está muy lejos de "quejas por luz" y cerca de "felicitaciones". ¿Qué se concluye?
:::opciones
- Nada sobre qué temas se parecen más entre sí :: Correcto. La distancia entre islas no es confiable.
- Que quejarse del agua se parece a felicitar :: Es la lectura que el mapa invita a hacer, y no tiene sustento.
- Que hay un error en los datos :: Es lo que hace el método con lo que está lejos.
:::
:::pista
¿Qué cuida el método?
:::
:::solución
Para comparar temas se calculan las distancias en los datos originales, entre los promedios de cada tema.
:::
### Una isla enorme
Una isla ocupa la mitad del dibujo. ¿Qué dice eso de su tamaño?
:::opciones
- Hay que contar sus puntos, el área no informa :: Correcto. Una isla ancha puede tener poca gente.
- Es la opinión de la mitad de la gente :: Eso lo dice el conteo, con sus pesos, y no el área.
- Es el tema más variado :: El método iguala la dispersión, así que tampoco se sabe.
:::
:::pista
Dos grupos con distinta dispersión salen de tamaño parecido.
:::
:::solución
Al lado del mapa va una tabla con cuántos comentarios hay en cada tema.
:::
### Agrupar sobre el mapa
Alguien aplica k medias a las dos coordenadas del mapa. ¿Cuál es el problema?
:::opciones
- Agrupa el dibujo, con todas sus deformaciones :: Correcto. Se agrupa con los datos, o con unos 10 a 50 componentes principales.
- K medias no funciona con dos variables :: Funciona, y el problema es de dónde salieron.
- Ninguno, el mapa ya resumió todo :: Con dos números por caso no se conserva todo lo de 300.
:::
:::pista
¿Qué distancias está usando k medias?
:::
:::solución
Algunos sistemas de temas automáticos agrupan sobre una reducción hecha a propósito, con más dimensiones y otros ajustes. Aun así, se comprueba leyendo.
:::

## Cuándo no vale
- **En un informe para tomar decisiones** conviene una barra por tema. El mapa va, si acaso, en un anexo.
- **Con pocas variables** no hace falta: un gráfico común o [[componentes]] deforma menos.
- **No sirve para ubicar casos nuevos** sin cuidado. t-SNE no lo permite, y UMAP los pone de manera aproximada.
- **Con pesos de encuesta** el mapa los ignora: cada punto es una respuesta, no la gente que representa.

## En R
```r
# mapa <- uwot::umap(numeros, n_neighbors = 15, seed = 1)
# for (v in c(5, 15, 50)) plot(uwot::umap(numeros, n_neighbors = v), main = v)
azar <- matrix(rnorm(300 * 20), 300)            # sin ningún grupo
round(summary(prcomp(azar))$importance[3, 2], 2)   # dos ejes muestran cerca de 0.15
```

## Para el informe
"El mapa ayuda a explorar los comentarios. La distancia entre grupos y su tamaño en el dibujo no deben interpretarse. Los porcentajes por tema están en la tabla."

## Dónde leerlo
Wattenberg, Viégas y Johnson muestran, con figuras que se pueden mover, <a href="https://distill.pub/2016/misread-tsne/" target="_blank" rel="noreferrer">seis maneras de leer mal un mapa de t-SNE</a>. En inglés.
