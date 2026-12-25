---
en: telephone survey, random digit dialing, CATI
simbolos: [M, a, c, r]
alias: [encuesta telefónica, números al azar, marcación aleatoria, CATI, call center, random digit dialing, RDD, líneas por persona, llamadas]
preguntas: ["¿Qué cantidad de números hay que marcar?", "¿Quién queda fuera si se llama a celulares?", "¿Cómo pondero a quien tiene dos celulares?"]
respuesta: "Es una encuesta que sortea números en lugar de viviendas. Es rápida y barata por llamada, pero hay que marcar muchos números y contestan más unos que otros."
formula: |
  $$M=\frac{\n{1}{n}}{\n{2}{a}\,\n{3}{c}\,\n{4}{r}}$$
  1 arriba | las entrevistas que necesitas
  2 abajo | números que existen y son de alguien elegible
  3 abajo | de esos, cuántos contestan
  4 abajo | de los que contestan, cuántos aceptan
  lee | las entrevistas que necesitas, entre las tres partes multiplicadas.
figura: encuesta-telefonica
confunde:
  - [tasas, "**\"Marqué 8000 números y completé 1000: la tasa de respuesta es 12.5 %.\"** Es falso. Muchos de esos números no existen. La tasa de respuesta se calcula sobre los que son de alguien elegible, y hay que decir cómo se estimaron."]
---
## La idea
**De dónde salen los números.** Se toma el comienzo de cada operador y se sortean las cifras que faltan. Así entran también los números que no están en ninguna guía. Lo malo es que muchos no existen.

**Quién puede salir.** En el Perú, en el primer trimestre de 2026, tenía al menos un celular el 96 % de los hogares: 98.8 % en Lima Metropolitana y 88.9 % en el área rural. Eso es por hogar. En una misma casa puede haber un solo celular, y no contesta cualquiera.

**Quién contesta.** Un estudio nacional en Ghana marcó más de un millón de números, una vez cada uno, para completar unas 13 000 entrevistas: **83 llamadas por entrevista**. Contestaron más hombres, jóvenes y gente de ciudad. El 67 % fueron hombres, cuando el censo indica 48 %.

**El peso de cada persona.** Quien tiene dos líneas pudo salir por cualquiera de las dos: tiene el doble de probabilidad y le toca la mitad del peso. Por eso se pregunta "¿cuántos celulares usa usted?".
:::anota
$$w\propto\frac{1}{\n{1}{\text{líneas}}}$$
1 abajo | solo las que usa y contesta esa persona
:::
Después se [[calibracion|ajusta]] por sexo, edad, zona y educación.

## Un ejemplo resuelto
Son datos inventados. Hacen falta 1000 entrevistas. De los números sorteados, el 55 % es de alguien elegible. De esos contesta el 30 %, y acepta el 70 % de los que contestan.
:::anota
$$\frac{\n{1}{1000}}{\n{2}{0.55}\cdot0.30\cdot0.70}=\n{3}{8658}$$
1 arriba | entrevistas
2 abajo | el resto son números muertos o de negocios
3 abajo | números por sortear
:::
**La tasa de respuesta** sale sin los números que no existen: $0.30\cdot0.70=21\,\%$.

**Dónde se gana más.** Volver a llamar sube los que contestan. Si pasan de 30 a 45 %, bastan 5772 números, y además se llega a gente que trabaja a la hora de la primera llamada.

| Conviene por teléfono | Conviene en persona |
|:--|:--|
| Cuestionario corto, de 10 a 15 minutos | Cuestionario largo o con tarjetas |
| Volver a llamar a gente ya visitada | Zonas rurales con poca señal |
| Resultados en días | Temas que piden privacidad en casa |

## Problemas
### Números por sortear
Necesitas 800 entrevistas. La mitad de los números es de alguien elegible, contesta el 40 % y acepta la mitad. ¿Cuántos números sorteas?
:::respuesta 8000 números
Correcto.
:::
:::si 4000
Olvidaste que la mitad de los números no sirve.
:::
:::si 1600
Contaste solo a los que aceptan. Antes tienen que existir y contestar.
:::
:::pista
$0.5\cdot0.4\cdot0.5=0.10$.
:::
:::solución
$$\frac{800}{0.5\cdot0.4\cdot0.5}=8000$$
:::
### Personas con dos líneas
Entrevistas a Rosa, que usa dos celulares, y a Luis, que usa uno. Rosa fue llamada a uno solo de los suyos. ¿Cuánto pesa Rosa comparada con Luis?
:::respuesta 0.5
Correcto. Tenía dos maneras de salir.
:::
:::si 2
Es al revés. Quien tiene más probabilidad de salir representa a menos gente.
:::
:::si 1
Así, quienes tienen varias líneas quedarían contados de más.
:::
:::pista
¿Quién tenía más posibilidades de ser llamado?
:::
:::solución
El peso es uno entre las líneas: $1/2$ para Rosa y 1 para Luis.
:::

## Cuándo no vale
- **Quien no tiene celular no puede salir,** y suele ser más pobre, mayor o rural. El ajuste por edad y zona corrige una parte.
- **Un celular no dice dónde vive su dueño.** Para resultados por región hay que preguntarlo al empezar, y se pierden llamadas.
- **La misma pregunta puede dar otra respuesta** por teléfono que en persona. Ve [[modo|modo y encuestador]] antes de comparar con años anteriores.
- **Una lista de clientes no es un sorteo de números.** Representa a esos clientes y a nadie más.
- **Pesos muy distintos agrandan el margen.** Una revisión cita efectos de diseño entre 1.8 y 11.6 en encuestas por celular de cuatro países.

## En R
```r
numeros <- function(n, a, c, r) ceiling(n / (a * c * r))
numeros(1000, .55, .30, .70); numeros(1000, .55, .45, .70)   # 8659 y 5773
lineas <- c(rosa = 2, luis = 1); 1 / lineas                  # 0.5 y 1
```

## Para el informe
:::anota
"Se sortearon {1:8700 números de celular} y se completaron 1000 entrevistas. La tasa de respuesta fue de {2:21 %, calculada sobre los números que se estima que son de personas elegibles}. No incluye a quienes no usan celular."
1 arriba | cuántos se marcaron
2 abajo | sobre qué se calcula
:::

## Dónde leerlo
- <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5774708/" target="_blank" rel="noreferrer">La encuesta por celular de Ghana (2018)</a>, abierta y en inglés. Cuenta llamadas, tasas, costo y a quién le faltó llegar.
- <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5438457/" target="_blank" rel="noreferrer">Encuestas de salud por celular en países en desarrollo</a>, abierto y en inglés. Pesos, cuotas por grupo y varias líneas.
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/boletines/boletin_tic_itrim2026.pdf" target="_blank" rel="noreferrer">INEI, tecnologías de información en los hogares</a>. De ahí salen los porcentajes de hogares con celular, que son preliminares.
- @lohr(8.1) y @lohr(8.4) tratan la falta de respuesta y sus tasas.
