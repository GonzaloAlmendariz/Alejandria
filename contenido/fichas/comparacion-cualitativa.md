---
en: qualitative comparative analysis
simbolos: [C]
alias: [análisis cualitativo comparado, comparación cualitativa, QCA, csQCA, tabla de verdad, condiciones necesarias y suficientes, qualitative comparative analysis, truth table, Ragin]
preguntas: ["Tengo veinte municipios, ¿qué combinación explica dónde funcionó?", "Son muy pocos casos para una regresión, ¿qué hago?", "¿Hay más de un camino para llegar al mismo resultado?"]
respuesta: "Compara entre 10 y 50 casos y busca qué combinaciones de condiciones aparecen siempre que hay éxito. Admite varios caminos hacia el mismo resultado."
formula: |
  $$\text{consistencia}=\frac{\n{1}{\text{casos con C y con éxito}}}{\n{2}{\text{casos con C}}}$$
  1 arriba | los que cumplen la combinación y lo lograron
  2 abajo | todos los que cumplen la combinación
  lee | la consistencia es la parte de los casos con la combinación ce que tuvieron éxito.
figura: comparacion-cualitativa
confunde:
  - [interaccion, "**\"Es una regresión para muestras chicas.\"** Es falso. Una regresión estima cuánto cambia el promedio. Aquí se buscan combinaciones que basten para el éxito, y no sale ningún efecto ni un margen de error."]
  - [seleccion-casos, "Elegir casos es el paso previo. Aquí hacen falta casos con éxito y sin él, porque con uno solo de los dos no hay qué comparar."]
---
## La idea
Doce municipios aplicaron el mismo programa de residuos. En siete funcionó. ¿Qué tenían en común?

Son pocos para una regresión y demasiados para contarlos uno por uno. El análisis cualitativo comparado los ordena así:

1. **Se eligen pocas condiciones,** con una razón para cada una. Aquí, tres: alcalde comprometido, equipo técnico propio y vecinos organizados.
1. **Se marca cada municipio** con 1 o 0 en cada condición y en el resultado. La regla para poner un 1 se escribe antes.
1. **Se agrupan los iguales.** Esa lista de combinaciones se llama **tabla de verdad**.
1. **Se simplifica.** Si dos combinaciones con éxito difieren en una sola condición, esa condición sobra.

Dos palabras tienen aquí un sentido exacto:

- **Necesaria:** siempre que hay éxito, está. Sin ella no se llega.
- **Suficiente:** siempre que está, hay éxito. Con ella basta.

Y dos números dicen qué tan firme es una combinación. La **consistencia** es la parte de sus casos que tuvo éxito. La **cobertura** es la parte de todos los éxitos que ella explica.

## Un ejemplo resuelto
Doce municipios, datos inventados:

| Alcalde | Equipo | Vecinos | Casos | Con éxito |
|:-:|:-:|:-:|--:|--:|
| 1 | 1 | 1 | 2 | 2 |
| 1 | 1 | 0 | 3 | 3 |
| 1 | 0 | 1 | 1 | 0 |
| 0 | 1 | 1 | 1 | 0 |
| 0 | 0 | 1 | 3 | 2 |
| 0 | 0 | 0 | 2 | 0 |

- **Primer camino: alcalde y equipo.** Con vecinos o sin ellos hubo éxito, así que los vecinos sobran. Consistencia: 5 de 5. Cobertura: $5/7=0.71$.
- **Segundo camino: vecinos solos,** sin alcalde ni equipo. Consistencia: $2/3=0.67$. Es una fila **contradictoria**: el mismo perfil dio dos resultados.
- **Ninguna condición es necesaria.** El alcalde estaba en 5 de los 7 éxitos.

La fila contradictoria no se promedia. Se vuelve a los tres municipios y se busca qué los distingue. En el que falló, los vecinos se organizaron contra el programa. La condición estaba mal definida.

Faltan dos filas: solo alcalde y solo equipo. No hubo ningún caso así, y el informe lo dice.

## Problemas
### Consistencia de un camino
De 8 escuelas con director estable y tutoría, 6 mejoraron. En total mejoraron 10 escuelas. ¿Cuál es la consistencia de esa combinación?
:::respuesta 0.75
Correcto. En 2 de las 8 no alcanzó.
:::
:::si 0.6
Esa es la cobertura: la parte de las 10 mejoras que explica.
:::
:::si 0.8
Dividiste las 8 con la combinación entre las 10 que mejoraron. No son los mismos casos.
:::
:::pista
De las que tenían la combinación, ¿cuántas mejoraron?
:::
:::solución
$6/8=0.75$.
:::
### Combinaciones posibles
Con 5 condiciones de sí o no, ¿cuántas combinaciones distintas puede haber?
:::respuesta 32
Correcto. Con 20 casos, al menos 12 combinaciones quedarían vacías.
:::
:::si 10
Son dos opciones en cada una, y las opciones se multiplican.
:::
:::si 25
Es 2 multiplicado por sí mismo cinco veces, no 5 por 5.
:::
:::pista
$2\cdot2\cdot2\cdot2\cdot2$.
:::
:::solución
$2^5=32$. Por eso se usan pocas condiciones.
:::
### Necesaria o suficiente
En los 9 distritos donde bajó la anemia había personal de salud completo. También lo había en 6 donde no bajó. ¿Qué se puede decir del personal completo?
:::opciones
- Es necesario en estos casos, y no suficiente :: Correcto. Estuvo en todos los éxitos, y en 6 casos estuvo y no alcanzó.
- Es suficiente, y no necesario :: Si bastara, la anemia habría bajado en los 15.
- Es necesario y suficiente :: Los 6 distritos donde no bajó lo contradicen.
:::
:::pista
Lee los datos en las dos direcciones: de éxito a condición y de condición a éxito.
:::
:::solución
La primera. Conviene revisar además si casi todos los distritos lo tienen: una condición que siempre está parece necesaria para cualquier cosa.
:::

## Cuándo no vale
- **Sin casos fallidos no hay análisis.** Si solo se visitan los exitosos, cualquier cosa que compartan parece la causa.
- **Cambia con las decisiones.** Mover la regla para poner un 1, o quitar un caso, puede cambiar el resultado. Se repite con otras reglas y se muestra.
- **No da un margen de error** ni dice cuánto cambia el resultado.
- **No prueba una causa por sí solo.** Muestra qué va junto. El porqué se busca volviendo a los casos.

## Para el informe
:::anota
"En los doce municipios, {1:alcalde comprometido y equipo propio bastaron: funcionó en los 5 que tenían ambos}. Eso explica 5 de los 7 éxitos. {2:No hubo municipios con solo alcalde o solo equipo y sin vecinos}, así que no se sabe qué pasaría."
1 arriba | la combinación y su consistencia, en palabras
2 abajo | lo que no se observó
:::

## Dónde leerlo
- TASO, <a href="https://cdn.taso.org.uk/wp-content/uploads/TASO_Qualitative-Comparative-Analysis-briefing.pdf" target="_blank" rel="noreferrer">Qualitative comparative analysis</a>, en inglés. Presenta los pasos, el número de casos y cuánto demora.
- Barbara Befani, 2016, <a href="https://eba.se/wp-content/uploads/2016/07/QCA_BarbaraBefani-201605.pdf" target="_blank" rel="noreferrer">Pathways to change</a>, en inglés. Es una guía larga para evaluaciones. Para esta ficha se leyó la mayor parte, no el final.
