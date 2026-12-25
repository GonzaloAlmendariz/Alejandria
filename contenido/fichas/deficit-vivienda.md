---
en: housing deficit
simbolos: []
alias: [déficit habitacional, déficit de vivienda, déficit cuantitativo, déficit cualitativo, vivienda inadecuada, hacinamiento, housing deficit, casas que faltan]
preguntas: ["¿Cuántas viviendas faltan?", "¿Qué es el déficit cualitativo?"]
respuesta: "Junta los hogares que necesitan otra vivienda y los que necesitan mejorar la que tienen. Cada hogar se cuenta una sola vez, aunque tenga varios problemas."
formula: |
  $$\text{déficit}=\frac{\n{1}{N}+\n{2}{M}}{\n{3}{H}}$$
  1 arriba | necesitan otra vivienda
  2 arriba | solo mejorar la que tienen
  3 abajo | todos los hogares
  lee | los hogares que necesitan otra vivienda, más los que solo necesitan mejorarla, entre todos los hogares.
figura: deficit-vivienda
confunde:
  - [agua-saneamiento, "**\"Un déficit de 11 % quiere decir que hay que construir casas para el 11 %.\"** Es falso: la mayor parte necesita arreglos. En la otra ficha se mide un servicio, el agua. Aquí se juntan varios problemas de la casa sin contar dos veces a nadie."]
---
## La idea
Son dos problemas con soluciones distintas:

- **Déficit cuantitativo: hace falta otra vivienda.** Dos hogares comparten una casa, o el hogar vive en un local, una choza improvisada o un lugar que no se hizo para vivir.
- **Déficit cualitativo: hace falta mejorarla.** Las paredes son de un material que no se recupera, hay más de tres personas por habitación, o faltan agua, desagüe o luz.

**Un hogar puede tener los tres problemas del segundo grupo.** Si se suman los problemas, se lo cuenta tres veces. Se cuenta el hogar.

**Y puede estar en los dos grupos.** Se lo pone en el primero: si necesita otra vivienda, arreglar la actual no resuelve nada.

En el Perú, en 2021, según el INEI:

| | Necesita otra | Solo mejorar | Déficit |
|:--|--:|--:|--:|
| País | 2.3 % | 8.9 % | 11.2 % |
| Ciudad | 2.8 % | 7.2 % | 10.0 % |
| Campo | 0.3 % | 15.3 % | 15.6 % |

**En la ciudad faltan casas. En el campo casi todo es mejorar.** Un solo porcentaje no lo dice.

## Un ejemplo resuelto
Son datos inventados. En un distrito hay 1000 hogares:

- 30 comparten la casa con otro hogar y 20 viven en un local. **Necesitan otra: 50.**
- 40 tienen paredes de estera, 70 están hacinados y a 90 les falta un servicio. Son 200 problemas en **150 hogares distintos.**
- De esos 150, 10 ya estaban entre los 50.

:::anota
$$\frac{50+(150-\n{1}{10})}{1000}=19\,\%$$
1 abajo | ya están contados
:::
**Sumando problemas saldría 25 %.** El programa de arreglos necesita saber las dos cosas: 140 hogares por visitar y los problemas que hay en ellos.

## Problemas
### Hogares con algún problema
A 80 hogares les falta un servicio y 60 tienen paredes precarias. Hay 25 con los dos problemas. ¿Cuántos hogares tienen al menos uno?
:::respuesta 115
Correcto.
:::
:::si 140
Contaste dos veces a los 25.
:::
:::si 90
Restaste dos veces a los 25. Son hogares con problemas: se cuentan una vez.
:::
:::pista
Al sumar 80 y 60, los 25 entran dos veces.
:::
:::solución
$$80+60-25=115$$
:::
### Déficit total
De 1500 hogares, 45 necesitan otra vivienda. Otros 120 tienen problemas en la suya, pero 15 de ellos ya están entre los 45. ¿Cuál es el déficit, en porcentaje?
:::respuesta 10 %
Correcto.
:::
:::si 11
Contaste dos veces a los 15.
:::
:::si 7
Son solo los que necesitan mejorarla.
:::
:::pista
Quedan $120-15$ que solo necesitan mejorarla.
:::
:::solución
$$\frac{45+105}{1500}=0.10$$
:::
### Presupuesto para construir
Un municipio tiene un déficit de 15.6 %, casi todo cualitativo. Pide dinero para construir casas nuevas para el 15.6 %. ¿Qué le dices?
:::opciones
- Que mire las dos partes por separado :: Correcto. Con agua, techo y una habitación más se resuelve la mayoría. Construir para todos cuesta mucho más y saca a la gente de su terreno.
- Que está bien, son las que faltan :: Son hogares con algún problema. Pocos necesitan otra vivienda.
- Que pida para el doble, por si acaso :: Agranda el mismo error.
:::
:::pista
¿Qué necesita un hogar con casa propia y sin desagüe?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Se compara con otro país.** Cambian los límites. En Colombia hay hacinamiento grave con más de cuatro personas por dormitorio y en el Perú se usan más de tres por habitación.
- **Se cuentan viviendas.** El déficit cuenta hogares. En una casa puede haber dos.
- **Se quiere saber cuántas se venderían.** Hace falta saber cuánto puede pagar cada hogar y si quiere mudarse.
- **Una encuesta de hogares para un distrito.** Pocas alcanzan para eso. Se usa el censo.

## En R
```r
otra <- 30 + 20; arreglar <- 150
c(ejemplo = 100 * (otra + arreglar - 10) / 1000, sumando = 100 * (otra + 40 + 70 + 90) / 1000)     # 19 25
c(80 + 60 - 25, 100 * (45 + 120 - 15) / 1500)                                                      # 115 10
# En la base: base$otra <- secundario | improvisada; base$mejorar <- !base$otra & (pared | hacinado | servicio)
```

## Para el informe
:::anota
"{1:El 19 % de los hogares tiene déficit de vivienda}. {2:El 5 % necesita otra y el 14 %, mejorar la que tiene}. {3:El problema más común es la falta de un servicio}."
1 arriba | cada hogar, una vez
2 abajo | las dos partes, que piden cosas distintas
3 abajo | por dónde empezar
:::

## Dónde leerlo
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1855/cap13.pdf" target="_blank" rel="noreferrer">Déficit habitacional, INEI</a>, abierto y en español. Las definiciones y las cifras de 2021. Ese año parte de la encuesta se hizo por teléfono.
- <a href="https://www.dane.gov.co/files/investigaciones/deficit-habitacional/deficit-hab-2020-nota-metodologica.pdf" target="_blank" rel="noreferrer">Nota metodológica del DANE, Colombia</a>, abierta y en español. Cómo se evita contar dos veces a un hogar.
