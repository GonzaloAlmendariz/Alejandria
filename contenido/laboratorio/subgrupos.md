---
orden: 18
titulo: Búsqueda de un subgrupo con efecto
capitulo: 4
fichas: [muchas, efectos-grupo]
linea: "Un programa no funciona. El informe revisa diez subgrupos, por si en alguno sí."
apuesta:
  p: "De cada 100 informes así, ¿en cuántos habrá al menos un subgrupo con un efecto significativo?"
  unidad: de cada 100
  min: 0
  max: 100
  rangos:
    - [5, 5, "Ese es el riesgo de una sola prueba. Aquí se hacen varias, y basta que una falle.", ["k=10 cinco", "k=20 cinco"]]
    - [50, 50, "Sumaste 5 por cada subgrupo. Está cerca, pero cuenta dos veces los informes donde fallan dos.", "k=10 cinco"]
    - [100, 100, "Sumaste 5 por cada subgrupo. Algunos informes tienen varios y otros, ninguno.", "k=20 cinco"]
segunda:
  - [[3, null], "Ahora el informe revisa veinte subgrupos."]
---
Se evaluó un programa y el efecto general es cero. El cliente pide buscar mejor: mujeres, hombres, jóvenes, mayores, costa, sierra, selva y otros. Son diez subgrupos distintos, sin personas en común.

En la realidad, el programa no funciona en ninguno. Cada subgrupo se prueba con el corte habitual de 5 %.

## Después
Cada prueba da una falsa alarma 5 de cada 100 veces. Que las diez salgan bien ocurre 60 de cada 100 veces, y en las otras 40 hay algo que mostrar. Con veinte subgrupos son 64 de cada 100.

Ese hallazgo se ve igual que uno verdadero: tiene su valor p, su gráfico y casi siempre una explicación razonable. Por eso los subgrupos se escriben en el [[plan-analisis|plan de análisis]] antes de ver los datos. Si se revisan muchos, se exige más a cada uno: con el corte de 5 % repartido entre todos, la falsa alarma vuelve a ser de unos 5 informes de cada 100. Es el tema de las [[muchas|comparaciones múltiples]].

## Señal de aprendizaje
Ante un efecto en un solo subgrupo, preguntas cuántos subgrupos se revisaron.

## Gemelo
### Tres resultados
Un estudio sin efecto real prueba tres resultados distintos, con 10 % de falsa alarma en cada uno. De cada 100 estudios así, ¿en cuántos sale al menos uno? Supón que son independientes.
:::respuesta 27.1 0.6
Sí. Que ninguno falle ocurre 72.9 de cada 100 veces.
:::
:::si 30
Sumaste los tres. Así se cuentan dos veces los estudios donde fallan dos.
:::
:::si 10
Ese es el riesgo de una sola prueba.
:::
:::pista
Calcula primero en cuántos no falla ninguno.
:::
:::solución
$1-0.9^3=0.271$, unos 27 de cada 100.
:::
