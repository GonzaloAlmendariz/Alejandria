---
en: varietal identification, DNA fingerprinting versus self-report
simbolos: []
alias: [semilla mejorada, variedad del cultivo, adopción de semillas, prueba de adn de cultivos, varietal identification, DNA fingerprinting]
preguntas: ["¿El agricultor sabe qué variedad sembró?", "¿Por qué la semilla mejorada parece no rendir más?"]
respuesta: "Muchos agricultores no saben qué variedad sembraron. El porcentaje total puede salir bien y estar equivocado en uno de cada tres, y eso achica la ventaja de la semilla."
formula: |
  $$A=\frac{\n{1}{s}+\n{2}{l}}{\n{3}{t}}$$
  1 arriba | dice mejorada, y lo es
  2 arriba | dice local, y lo es
  3 abajo | todas las parcelas
  lee | el acierto son las mejoradas y las locales bien dichas, entre todas.
figura: variedad-sembrada
confunde:
  - [quienes-cumplen, "**\"La semilla mejorada solo rinde 180 kilos más: no vale la pena.\"** Es falso si muchos no saben cuál tienen. En la otra ficha no todos usan lo que les tocó. Aquí no todos saben qué usaron."]
---
## La idea
Un programa reparte semilla mejorada. Años después se pregunta: "¿esta variedad es mejorada o local?". El vecino le regaló esquejes, el nombre cambió, y contesta lo que cree.

**Se puede comprobar** con una hoja y una prueba de ADN. En el sur de Etiopía se hizo con camote, en 231 parcelas:

| Según el agricultor | Según el ADN | Parcelas |
|---|---|--:|
| Mejorada | Mejorada | 43 % |
| Mejorada | Local | 20 % |
| Local | Mejorada | 19 % |
| Local | Local | 16 % |

**Mira el total.** Los agricultores dicen que el 63 % es mejorada. El ADN dice que el 62 o 63 %. **Coincide, y cuatro de cada diez están equivocados.** Los que dicen de más y los que dicen de menos se compensan.

**Una lámina con fotos ayudó poco:** reconocieron más de las mejoradas, y también llamaron mejoradas a más locales.

**El daño grande está en la comparación.** Si en el grupo "mejorada" hay locales, y al revés, los dos grupos se parecen. La semilla parece no servir.

## Un ejemplo resuelto
Son datos inventados, de 200 parcelas. La mejorada rinde 2000 kilos y la local 1400:

| Dice | Es mejorada | Es local | Rendimiento promedio |
|---|--:|--:|--:|
| Mejorada | 90 | 30 | 1850 |
| Local | 36 | 44 | 1670 |

:::anota
$$\frac{\n{1}{90+44}}{200}=67\,\%\qquad\n{2}{1850-1670}=180$$
1 arriba | aciertos
2 abajo | la ventaja que se ve
:::
**La ventaja verdadera es de 600 kilos, y se ven 180.** Un proyecto bueno se cerraría por eso.

## Problemas
### Aciertos
De 150 parcelas, 70 dicen mejorada y lo son, y 32 dicen local y lo son. ¿Qué porcentaje de aciertos hay?
:::respuesta 68
Correcto.
:::
:::si 46.7
Faltan las locales bien dichas.
:::
:::si 32
Esos son los errores.
:::
:::pista
$(70+32)/150$.
:::
:::solución
$$\frac{102}{150}=68\,\%$$
:::
### Promedio de un grupo mezclado
Dicen tener mejorada 100 agricultores. En 80 es cierto y rinden 2000 kilos. En 20 es local y rinden 1500. ¿Cuál es el promedio del grupo?
:::respuesta 1900
Correcto.
:::
:::si 1750
Promediaste sin contar cuántos hay de cada una.
:::
:::si 2000
Ese es solo el de los que aciertan.
:::
:::pista
$0.8\cdot2000+0.2\cdot1500$.
:::
:::solución
$$1600+300=1900$$
:::
### Evaluar la adopción
Un instituto quiere saber cuánta gente usa su papa mejorada en tres regiones. ¿Qué diseño conviene?
:::opciones
- Preguntar a todos y tomar una hoja en una submuestra sorteada :: Correcto. Con la submuestra se sabe cuánto se equivocan y se corrige el total.
- Preguntar con una lámina de fotos :: En el estudio subieron los falsos positivos.
- Contar la semilla que se repartió :: Una parte no se sembró, y otra pasó de vecino a vecino.
:::
:::pista
¿Hace falta la prueba en todas las parcelas?
:::
:::solución
La primera. Es un diseño en [[dos-fases|dos fases]].
:::

## Cuándo no vale
- **Cultivos fáciles de reconocer.** Un maíz morado no se confunde.
- **Semilla comprada cada año, con etiqueta.** Ahí se sabe más, si la etiqueta es cierta.
- **Biblioteca incompleta.** La prueba compara con muestras conocidas. Lo que no está, sale como "otra".

## En R
```r
t <- matrix(c(90, 36, 30, 44), 2, dimnames = list(dice = c("mejorada", "local"), es = c("mejorada", "local")))
100 * sum(diag(t)) / sum(t)                     # 67
rinde <- t %*% c(2000, 1400) / rowSums(t); rinde[1] - rinde[2]   # 180
```

## Para el informe
:::anota
"{1:El 60 % de las parcelas tiene camote mejorado, según los agricultores}. {2:En las 80 con prueba de ADN fue el 63 %, y acertó el 67 %}. {3:La ventaja en rendimiento se calculó solo con esas 80}."
1 arriba | lo que dicen
2 abajo | la comprobación
3 abajo | dónde no se usó lo declarado
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7680950" target="_blank" rel="noreferrer">Identificación de variedades de camote en Etiopía</a>, abierto, en inglés. Tres maneras de preguntar contra el ADN.
