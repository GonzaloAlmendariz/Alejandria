---
en: gridded population sampling
simbolos: [P_c, L_c, m]
alias: [muestreo con cuadrículas, mapa de población, imágenes satelitales, WorldPop, celdas, censo viejo, asentamientos nuevos, sin cartografía, gridded population sampling]
preguntas: ["¿Qué hago si el censo es viejo?", "¿Puedo sortear con un mapa satelital?", "¿Cómo encuentro barrios que no están en el censo?"]
respuesta: "Es sortear cuadrados de un mapa que estima cuánta gente vive en cada uno. Sirve cuando el censo es viejo, siempre que en campo se listen las viviendas."
formula: |
  $$w=\n{1}{\frac{P}{m\,P_c}}\cdot\n{2}{\frac{L_c}{n_c}}$$
  1 abajo | uno entre la probabilidad de la celda
  2 arriba | viviendas halladas entre visitadas
  lee | el peso de una vivienda: cuántas celdas representa la suya, por cuántas viviendas representa ella dentro de la celda.
figura: mapa-celdas
confunde:
  - [marco, "**\"Si el mapa se equivoca, la encuesta sale mal.\"** Es falso mientras listes las viviendas de cada celda y uses lo que encontraste. El mapa solo decide la probabilidad, y esa se conoce. Lo que no tiene arreglo es una celda que el mapa da por vacía: nunca puede salir."]
---
## La idea
El [[marco]] habitual son las zonas del último censo. Si pasaron diez años, faltan barrios enteros y sobran otros. Los mapas de población reparten a la gente en cuadrados, desde 30 metros hasta 1 kilómetro de lado. Los modelos usan el censo, imágenes de satélite, caminos y luces.

**Los pasos:**

1. Elegir el mapa y juntar los cuadrados chicos hasta formar celdas de tamaño parecido.
1. Sortear celdas con probabilidad según su población, como en [[dos-etapas|dos etapas]].
1. Ir al campo con la foto de satélite, marcar los bordes y **listar todas las viviendas**.
1. Sortear viviendas de esa lista.

**Cuánto se equivoca el mapa.** En un solo cuadrado puede ser mucho, y casi nunca se sabe cuánto. Suelen poner gente en aeropuertos, universidades y fábricas. Una revisión encontró 43 encuestas hechas así en 29 países, y concluye que esa precisión sigue sin medirse bien.

**Por qué igual funciona.** La población del mapa aparece en el peso de la celda, y la de verdad, en el listado. Si el mapa dijo 400 y había 600, la celda salió con menos probabilidad de la justa. El listado encuentra más viviendas y su peso sube en la misma medida.

## Un ejemplo resuelto
Son datos inventados. El mapa da 60 000 personas a una ciudad. Se sortean 30 celdas. Una tiene 400 personas según el mapa, unas 100 viviendas. En el campo se encuentran 150, porque hay un asentamiento nuevo. Se visitan 10.
:::anota
$$\n{1}{\frac{60\,000}{30\cdot400}}\cdot\n{2}{\frac{150}{10}}=5\cdot15=75$$
1 abajo | la probabilidad fue 0.2
2 abajo | las que hay, no las del mapa
:::
**Cada vivienda representa a 75.** Con las 100 del mapa el peso sería 50, y el asentamiento nuevo quedaría contado como dos tercios de lo que es.

## Problemas
### Peso de una vivienda
El mapa da 40 000 personas a un distrito y 500 a una celda. Se sortean 20 celdas. En esa encuentras 90 viviendas y visitas 10. ¿Cuánto pesa cada una?
:::respuesta 36
Correcto.
:::
:::si 4
Ese es el peso de la celda. Falta el de la vivienda dentro de ella.
:::
:::si 9
Ese es el peso dentro de la celda. Falta que la celda también se sorteó.
:::
:::pista
La probabilidad de la celda es $20\cdot500/40\,000$.
:::
:::solución
La celda sale con probabilidad 0.25 y pesa 4. Dentro, cada vivienda pesa $90/10=9$.
$$4\cdot9=36$$
:::
### Celdas vacías en el mapa
El mapa marca cero habitantes en una zona de cerro. La municipalidad dice que hay casas desde hace dos años. ¿Qué haces antes de sortear?
:::opciones
- Revisar la foto reciente y darle una población mínima a las celdas con techos :: Correcto. Así tienen alguna probabilidad de salir, y el listado corrige el tamaño.
- Nada, el listado lo corrige :: El listado corrige las celdas que salen. Una con cero no sale nunca.
- Quitar esa zona, porque el mapa no es confiable :: Quedarían fuera justo quienes el censo tampoco tiene.
:::
:::pista
¿Con qué probabilidad sale una celda de población cero?
:::
:::solución
La primera. Si se cambia el mapa, se cambia antes del sorteo y se anota.
:::

## Cuándo no vale
- **En el campo cuesta ubicar los bordes.** Un cuadrado corta casas y calles. Conviene moverlos a calles o ríos, o fijar una regla: la casa pertenece a donde está su puerta.
- **Con muchos pisos,** un cuadrado de 100 metros puede tener miles de personas. Se divide en [[segmentos|segmentos]] antes de listar.
- **La foto también envejece,** y en selva o con nubes puede no verse nada.
- **El mapa dice cuántos y no quiénes.** No trae sexo, edad ni pobreza confiables para cada celda.
- **Pueden pedirte el marco oficial.** Si el resultado se comparará con una encuesta del Estado, se pregunta antes.

## En R
```r
set.seed(3)
mapa <- round(runif(150, 100, 700))                    # población según el mapa
real <- round(mapa / 4 * runif(150, .5, 1.8))          # viviendas que hay de verdad
m <- 30; p <- m * mapa / sum(mapa)                     # probabilidad de cada celda
r <- replicate(4000, {                                 # una celda por vez, m veces
  s <- sample(150, m, replace = TRUE, prob = mapa)
  c(listado = sum(real[s] / p[s]), mapa = sum(mapa[s] / 4 / p[s])) })
round(c(real = sum(real), rowMeans(r)))                # el listado acierta; el mapa, no
```

## Para el informe
:::anota
"Las zonas se sortearon con {1:un mapa de población de 2025, porque el censo disponible es anterior a los asentamientos nuevos}. {2:En cada zona se listaron todas las viviendas}, y los pesos usan ese listado."
1 arriba | qué mapa y por qué
2 abajo | lo que hace válida la muestra
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7488014" target="_blank" rel="noreferrer">Una revisión de las encuestas con cuadrículas (2020)</a>, abierta y en inglés. Compara los mapas, los programas para sortear y lo que falta estudiar.
- @lohr(6.2) trata el sorteo con probabilidad según el tamaño.
