---
en: surveying migrants
simbolos: [m, b, p, t]
alias: [encuesta a migrantes, población migrante, población venezolana, ENPOVE, refugiados, encuesta a extranjeros, migrant survey, refugee survey]
preguntas: ["¿Cómo se hace una muestra de migrantes?", "¿Cómo sortea la ENPOVE a la población venezolana?"]
respuesta: "Se parte de un registro o de zonas con más migrantes, y se visitan grupos de viviendas vecinas. La fórmula dice cuántos grupos hacen falta."
formula: |
  $$m=\frac{n}{\n{1}{b}\,\n{2}{p}\,\n{3}{t}}$$
  1 abajo | viviendas por grupo
  2 abajo | parte donde aún vive alguien del grupo
  3 abajo | parte que contesta
  lee | los grupos de viviendas que hacen falta son la muestra buscada, dividida entre las viviendas de cada grupo, la parte que sirve y la parte que contesta.
figura: encuesta-migrantes
confunde:
  - [busqueda-grupo, "**\"Basta con agregar una pregunta a una encuesta nacional.\"** Es falso cuando son pocos: saldrían muy pocas entrevistas. En la otra ficha está el costo de buscarlos puerta por puerta. Aquí se parte de una lista que ya dice dónde viven."]
---
## La idea
Los migrantes son pocos en la mayoría de los barrios y muchos en algunos. Se mudan seguido, y una parte prefiere que no la ubiquen. **La lista que existe siempre es de otro momento y no tiene a todos.**

**Tres maneras de llegar a ellos:**

| Manera | Ventaja | Quién falta |
|:--|:--|:--|
| Registro con dirección | Se conoce la probabilidad | Quien no se registró o se mudó |
| Zonas con muchos migrantes | Encuentra a los no registrados | Quien vive en zonas con pocos |
| Lugares de reunión | Cuesta menos | Quien no va a ninguno |

**Cómo lo hizo el INEI.** La encuesta a la población venezolana de 2022 juntó un listado reciente de viviendas con los datos de Migraciones y de la comisión de refugiados. Sorteó grupos de **cinco viviendas seguidas** en Lima, Callao y siete ciudades. Para 3680 viviendas usó 1228 grupos.

**Ninguna manera gana siempre.** Un estudio comparó con el censo los resultados de varias ciudades de Europa. La edad y el año de llegada salieron parecidos. La nacionalidad, muchas veces no. Lo que mejor funcionó fue **juntar un registro con lugares de reunión**.

**La confianza es parte del diseño.** Se explica quién pregunta y para qué, y que la respuesta no llega a Migraciones ni a la policía. Si eso no se puede asegurar, no se pregunta la situación legal.

## Un ejemplo resuelto
Son datos inventados. Se quieren 600 hogares. Cada grupo tiene 5 viviendas. En el 60 % todavía vive una familia migrante y contesta el 90 % de ellas.
:::anota
$$m=\frac{600}{\n{1}{5\cdot0.6}\cdot\n{2}{0.9}}=\frac{600}{2.7}=222.2$$
1 abajo | tres viviendas sirven por grupo
2 abajo | contesta casi todas
:::
**Se sortean 223 grupos.**

**Si la lista tiene un año más,** muchas familias se mudaron y el 60 % baja a 45 %. Hacen falta $600/2.025=296.3$, o sea 297 grupos: un tercio más de campo por usar una lista vieja.

## Problemas
### Grupos para la muestra
Se quieren 400 hogares migrantes. Cada grupo tiene 4 viviendas, en la mitad vive una familia migrante y contesta el 80 %. ¿Cuántos grupos se sortean?
:::respuesta 250
Correcto.
:::
:::si 200
Falta quien no contesta. Se divide también entre 0.8.
:::
:::si 100
Dividiste solo entre 4. No todas las viviendas sirven.
:::
:::pista
Cada grupo da $4\cdot0.5\cdot0.8=1.6$ entrevistas.
:::
:::solución
$$\frac{400}{1.6}=250$$
:::
### Vigencia de la lista
Se visitaron 120 grupos de 5 viviendas de una lista. En 330 viviendas todavía vivía una familia migrante. ¿Qué porcentaje de la lista sigue vigente?
:::respuesta 55
Correcto.
:::
:::si 2.75
Esas son las viviendas vigentes por grupo. Falta dividir entre 5.
:::
:::si 36.4
Dividiste los grupos entre las viviendas. La base son las 600 viviendas visitadas.
:::
:::pista
Se visitaron $120\cdot5=600$ viviendas.
:::
:::solución
$$\frac{330}{600}=55\,\%$$
:::
### Lista de personas regularizadas
Una consultora sortea de la lista de migrantes que terminaron su trámite de regularización. Encuentra que el 70 % tiene contrato de trabajo. ¿De quién habla ese resultado?
:::opciones
- De quienes se regularizaron, y no de todos los migrantes :: Correcto. Tener papeles ayuda a tener contrato, así que en el total debe ser menos.
- De todos los migrantes, porque hubo sorteo :: El sorteo protege dentro de la lista. Quien no está en ella nunca pudo salir.
- De nadie, porque la lista está incompleta :: Sirve para quienes están en ella, si se dice así.
:::
:::pista
¿Quién no está en la lista?
:::
:::solución
La primera. Se completa con una muestra en zonas o en lugares de reunión, donde se pregunta si la persona está en el registro.
:::

## Cuándo no vale
- **Personas en tránsito.** Quien pasa dos noches en una ciudad no tiene vivienda que sortear. Se trabaja en los puntos de paso.
- **Grupos de tamaño muy distinto.** Si en un edificio viven treinta familias, el cálculo por grupo no sirve y se sortea dentro.
- **El peso no es igual para todos.** Quien puede salir por la lista y por un lugar de reunión tiene más probabilidad, y pesa menos.
- **El nacimiento y la nacionalidad no son lo mismo.** Los hijos nacidos en el Perú de padres migrantes entran o no según la definición. Se fija antes.

## En R
```r
grupos <- function(n, b, p, t) ceiling(n / (b * p * t) - 1e-9)
c(grupos(600, 5, 0.6, 0.9), grupos(600, 5, 0.45, 0.9), grupos(400, 4, 0.5, 0.8))      # 223 297 250
100 * 330 / (120 * 5)                                                                 # 55
```

## Para el informe
:::anota
"La muestra se sorteó {1:del registro de 2025, que cubre a quienes iniciaron un trámite}. {2:En el 41 % de las direcciones ya no vivía la familia}. {3:Los resultados no describen a quienes nunca se registraron}."
1 arriba | qué lista y a quién tiene
2 abajo | qué tan vieja estaba
3 abajo | el límite, dicho en una frase
:::

## Dónde leerlo
- <a href="https://www.inei.gob.pe/media/encuestas/documentos/enpove/Ficha_Tecnica_2022_enpove.pdf" target="_blank" rel="noreferrer">INEI, ficha técnica de la ENPOVE 2022</a>, abierta. El marco y los grupos de cinco viviendas.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5209407" target="_blank" rel="noreferrer">Reichel y Morales, encuestas a inmigrantes sin marco</a>, abierto. La comparación con el censo en ciudades de Europa.
- <a href="https://link.springer.com/chapter/10.1007/978-3-031-01319-5_2" target="_blank" rel="noreferrer">Muestras de refugiados y personas desplazadas</a>, abierto. Nueve maneras, con lo que cuesta cada una.
