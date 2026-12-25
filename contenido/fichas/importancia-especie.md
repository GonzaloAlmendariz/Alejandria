---
en: importance value index
simbolos: [IVI]
alias: [índice de valor de importancia, IVI, abundancia relativa, dominancia relativa, frecuencia relativa, especies dominantes, estructura del bosque, importance value index]
preguntas: ["¿Cuál es la especie más importante de un bosque?", "¿Cómo se calcula el IVI?"]
respuesta: "Suma tres porcentajes de cada especie: cuántos árboles tiene, cuánto tronco reúne y en cuántas parcelas aparece. Entre todas las especies suman 300."
formula: |
  $$I=\n{1}{A}+\n{2}{D}+\n{3}{F}$$
  1 arriba | parte de los árboles, en %
  2 abajo | parte del área de troncos, en %
  3 arriba | parte de las apariciones, en %
  lee | la importancia es la abundancia, más la dominancia, más la frecuencia, todas relativas.
figura: importancia-especie
confunde:
  - [indice-compuesto, "**\"Si dos especies tienen el mismo IVI, ocupan el mismo lugar en el bosque.\"** Es falso: una puede ser muchos arbolitos y la otra, pocos gigantes. En la otra ficha se ve por qué todo índice esconde lo que suma."]
---
## La idea
Un estudio ambiental tiene que decir qué especies dominan un bosque. ¿Las que tienen más árboles, los más gruesos o las que están en todas partes? **El índice de valor de importancia, o IVI, junta las tres respuestas:**

- **Abundancia:** de cada 100 árboles, cuántos son de la especie.
- **Dominancia:** de cada 100 m² de [[arboles-angulo|área basal]], cuántos son suyos.
- **Frecuencia:** en cuántas parcelas aparece, **comparada con las demás especies**. Es la que más se calcula mal.

**La frecuencia relativa se divide entre la suma de todas las apariciones,** y no entre el número de parcelas. Si la especie A está en 10 parcelas, B en 4 y C en 6, hay 20 apariciones y A tiene el 50 %.

Cada parte suma 100 entre todas las especies, así que el IVI suma 300. Algunos informes lo dividen entre 3 para que sume 100. **Hay que decir cuál se usa.**

**Es una suma de cosas distintas,** como todo [[indice-compuesto|índice compuesto]]. Que las tres pesen igual es una costumbre. Por eso la tabla muestra las tres columnas y no solo el total.

## Un ejemplo resuelto
Son datos inventados, de 10 parcelas con 100 árboles y 20 m² de área basal:

| Especie | Árboles | Área basal | Parcelas | IVI |
|---|--:|--:|--:|--:|
| Cetico | 50 | 4 m² | 10 | 120 |
| Tornillo | 10 | 12 m² | 4 | 90 |
| Cumala | 40 | 4 m² | 6 | 90 |

Para el tornillo:
:::anota
$$\n{1}{\frac{10}{100}}+\n{2}{\frac{12}{20}}+\n{3}{\frac4{20}}=10+60+20=90$$
1 arriba | árboles
2 abajo | área basal
3 arriba | apariciones: $10+4+6=20$
:::
**Tornillo y cumala empatan en 90 y son lo contrario.** El tornillo es pocos árboles enormes en cuatro parcelas. La cumala, muchos delgados. Una tala selectiva se lleva el 60 % de la madera en pie cortando diez árboles, y el IVI solo no lo muestra.

## Problemas
### IVI de una especie
En un inventario hay 200 árboles, 24 m² de área basal y 25 apariciones en total. La caoba tiene 30 árboles, 6 m² y 5 apariciones. ¿Cuánto vale su IVI, sobre 300?
:::respuesta 60
Correcto: $15+25+20$.
:::
:::si 20
Lo dividiste entre 3. Es una manera válida, sobre 100. Aquí se pidió sobre 300.
:::
:::si 41
Sumaste los datos sin pasarlos a porcentaje.
:::
:::pista
$30/200$, $6/24$ y $5/25$.
:::
:::solución
$$15+25+20=60$$
:::
### Frecuencia relativa
Se miden 10 parcelas. Una especie aparece en 8. Entre todas las especies suman 40 apariciones. ¿Cuánto vale su frecuencia relativa, en porcentaje?
:::respuesta 20
Correcto.
:::
:::si 80
Esa es la frecuencia absoluta: 8 de 10 parcelas. Con ella el IVI no suma 300.
:::
:::si 400
Dividiste las apariciones entre las parcelas.
:::
:::pista
Se divide entre la suma de apariciones.
:::
:::solución
$$\frac8{40}=20\,\%$$
:::
### Dos especies empatadas
Un informe dice que la especie A y la B "tienen la misma importancia", con un IVI de 70 cada una. Se va a decidir cuál proteger de la tala. ¿Qué se pide?
:::opciones
- Las tres partes de cada una :: Correcto. Si una reúne el 50 % del área basal en pocos árboles, la tala la afecta de otra manera.
- Un IVI con más decimales :: El empate no se resuelve con decimales. Falta ver de qué está hecho.
- Nada, el empate ya lo dice todo :: El mismo total sale de partes muy distintas.
:::
:::pista
¿De cuántas maneras se puede sumar 70?
:::
:::solución
La primera. Y para decidir qué proteger se mira además si la especie está amenazada, algo que el IVI no sabe.
:::

## Cuándo no vale
- **Parcelas de otro tamaño.** La frecuencia depende del tamaño: en parcelas grandes casi todas las especies aparecen siempre.
- **Hierbas y arbustos.** No tienen área basal medible. Se usa la cobertura del suelo.
- **Valor económico o cultural.** "Importancia" aquí es presencia en el bosque. Una planta medicinal escasa sale última.
- **Comparar dos bosques.** Son porcentajes: una especie sube si las demás bajan, aunque tenga los mismos árboles.

## En R
```r
b <- data.frame(arboles = c(50, 10, 40), area = c(4, 12, 4), parcelas = c(10, 4, 6),
                row.names = c("cetico", "tornillo", "cumala"))
partes <- 100 * sweep(as.matrix(b), 2, colSums(b), "/")
cbind(partes, IVI = rowSums(partes))     # IVI: 120 90 90
```

## Para el informe
:::anota
"El cetico tiene el IVI más alto, {1:120 de 300}: {2:50 % de los árboles, 20 % del área basal y 50 % de las apariciones}. {3:El tornillo reúne el 60 % del área basal en 10 árboles}."
1 arriba | sobre cuánto se mide
2 abajo | las tres partes
3 abajo | lo que el total esconde
:::

## Dónde leerlo
- <a href="https://sinia.minam.gob.pe/documentos/guia-inventario-flora-vegetacion" target="_blank" rel="noreferrer">Guía de inventario de la flora y vegetación, MINAM</a>, abierta. Las tres partes, el IVI sobre 300 y la tabla que se entrega.
