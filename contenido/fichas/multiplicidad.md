---
en: multiplicity sampling, network sampling
simbolos: ["s"]
alias: [multiplicidad, muestra por parientes, preguntar por los hermanos, multiplicity sampling, network sampling, informante de otros, contar migrantes por su familia, casos reportados por familiares]
preguntas: ["¿Puedo preguntar por los hermanos para hallar más casos?", "¿Y si dos personas cuentan el mismo caso?"]
respuesta: "Cada entrevistado informa también de sus parientes, y así se hallan más casos. Cada caso se divide entre las personas que podían informar de él."
formula: |
  $$\hat N=\sum\n{1}{w}\cdot\frac1{\n{2}{s}}$$
  1 abajo | peso de quien informa
  2 arriba | cuántos podían informar de ese caso
  lee | por cada caso que se menciona, el peso del entrevistado dividido entre los que podían mencionarlo.
figura: multiplicidad
confunde:
  - [peso-compartido, "**\"Si dos hermanos mencionan al mismo migrante, hay que borrar uno.\"** Es falso. La división ya cuenta con eso. En la otra ficha se reparte el peso entre los que viven en un hogar. Aquí, entre los que podían contar el caso."]
---
## La idea
Buscas a personas que emigraron en el último año. Son pocas y ya no están. En una encuesta de 2000 hogares quizá aparecen 10.

**Se pregunta por los hermanos.** "¿Algún hermano o hermana suya se fue del país este año?" Cada entrevistado responde por varias personas, y los casos se multiplican sin hacer más entrevistas.

**El problema: unos casos tienen más puertas de entrada que otros.** Un migrante con cuatro hermanos en el país puede ser mencionado por cualquiera de los cuatro. Uno con un solo hermano, solo por él. El primero aparece cuatro veces más.

**Se arregla con una pregunta más.** Por cada caso: "¿Cuántos hermanos adultos de esa persona viven en el país, contándose usted?" Si son 4, cada mención vale un cuarto.

**La regla se escribe antes.** "Hermanos de la misma madre, de 18 años o más, que viven en el país." Si se deja abierta, unos cuentan medio hermanos y otros no, y ya no se sabe entre cuánto dividir.

## Un ejemplo resuelto
Son datos inventados. Cada entrevistado representa a 500 adultos. Se mencionan tres migrantes:

| Migrante | Hermanos en el país | Cuenta como |
|:--|--:|--:|
| Primero | 1 | 1 |
| Segundo | 2 | 0.5 |
| Tercero | 4 | 0.25 |

:::anota
$$\hat N=500\cdot(1+\n{1}{\tfrac12}+\n{2}{\tfrac14})=875$$
1 arriba | dos podían informar
2 abajo | cuatro podían informar
:::
Sin dividir saldrían 1500. **Se contaría de más a las familias grandes.**

**Lo que falta.** Quien emigró y no dejó hermanos en el país no puede aparecer. El resultado es de los que dejaron al menos uno.

## Problemas
### Casos con varios informantes
Cada entrevistado representa a 200 adultos. Se mencionan tres casos, con 2, 2 y 5 personas que podían informar. ¿Cuántos casos se estiman?
:::respuesta 240
Correcto.
:::
:::si 600
Contaste cada mención como un caso completo.
:::
:::si 200
Dividiste entre el promedio de informantes. Cada caso se divide entre los suyos.
:::
:::pista
$\frac12+\frac12+\frac15$.
:::
:::solución
$$200\cdot1.2=240$$
:::
### Dos hermanos en la muestra
Salieron en la muestra dos hermanos, y los dos mencionan al mismo migrante, que tiene 3 hermanos en el país. ¿Cómo se cuenta?
:::opciones
- Dos veces, cada una con un tercio :: Correcto. En promedio, sobre todas las muestras posibles, los tres tercios suman uno.
- Una vez, con un tercio :: Se quitaría parte de lo que le toca. La cifra saldría baja.
- Una vez, completo :: Los casos con más hermanos volverían a pesar de más.
:::
:::pista
¿Qué pasaría en promedio si se repitiera el sorteo muchas veces?
:::
:::solución
La primera.
:::
### Tema de la pregunta
¿Para cuál de estos temas sirve mejor preguntar por los hermanos?
:::opciones
- Haber emigrado en el último año :: Correcto. Los hermanos lo saben y se acuerdan.
- Haber pedido un préstamo este mes :: Muchos hermanos no se enteran, y faltarían casos.
- Estar satisfecho con su trabajo :: Solo la propia persona lo sabe.
:::
:::pista
¿Qué sabe con seguridad un hermano?
:::
:::solución
La primera. Con temas delicados, además, no está bien pedir a alguien que cuente la vida de otro.
:::

## Cuándo no vale
- **Hay casos sin informantes.** Se suma otra puerta, como padres o hijos, y se cuenta de nuevo entre cuántos se divide.
- **El informante no sabe.** Faltan casos y ningún peso los devuelve.
- **Los pesos se vuelven muy distintos.** Dividir entre 1 y entre 8 en la misma base sube el error. Parte de lo ganado con más casos se pierde.
- **Se pregunta por muertes.** Si muere una familia entera, nadie informa. Y el que contesta está vivo, lo que obliga a decidir si se lo cuenta en el grupo.

## En R
```r
casos <- function(w, s) sum(w / s)
c(ejemplo = casos(500, c(1, 2, 4)), problema = casos(200, c(2, 2, 5)))     # 875 240
```

## Para el informe
:::anota
"Se estiman {1:875 personas que emigraron en el último año y dejaron al menos un hermano adulto en el país}. Cada caso se dividió entre {2:los hermanos que podían informar de él}."
1 arriba | a quiénes incluye la cifra
2 abajo | la regla del cuestionario
:::

## Dónde leerlo
- <a href="https://arxiv.org/pdf/1906.12000" target="_blank" rel="noreferrer">Las historias de hermanos vistas como una red</a>, abierto y en inglés. Dos maneras de dividir y qué error tiene cada una.
- <a href="https://deepblue.lib.umich.edu/bitstream/handle/2027.42/147111/rssa00397.pdf;sequence=1" target="_blank" rel="noreferrer">Kalton y Anderson (1986)</a>, abierto y en inglés. Este y otros métodos para poblaciones raras.
