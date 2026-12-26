---
en: anonymising qualitative data
simbolos: []
alias: [anonimizar entrevistas, anonimizar transcripciones, citas textuales, seudónimos, identificación por piezas, jigsaw identification, confidencialidad en entrevistas]
preguntas: ["¿Alcanza con cambiar el nombre en una cita?", "¿Cómo guardo las transcripciones?"]
respuesta: "Cambiar el nombre no alcanza. Se reemplaza cada detalle que, junto con los demás, señala a la persona, y se anota qué se cambió."
confunde:
  - [anonimizar, "Allí se agrupan columnas de una base. En un texto los detalles están sueltos y hay que leerlo."]
  - [observacion, "Las notas de campo tienen el mismo problema: describen lugares y personas reales."]
---
## La idea
"Como directora del único colegio de Santa Rosa, yo denuncié al alcalde en 2019." No hay ningún nombre y cualquiera de la zona sabe quién habla.

**La gente se reconoce por piezas:** cargo, lugar, fecha, un hecho conocido, una manera de hablar. Cada una es inofensiva. Se puede calcular cuánta gente queda al juntarlas:
:::anota
$$\n{1}{N}\cdot\n{2}{p_1}\cdot\n{3}{p_2}\cdots$$
1 abajo | personas del lugar
2 arriba | parte que cumple la primera pieza
3 abajo | de esas, parte que cumple la siguiente
:::
Cada parte se calcula entre quienes ya cumplen las anteriores. Si quedan menos de cinco, hay que cambiar algo.

**Qué se hace con cada pieza:**

| En la entrevista | En la cita |
|:--|:--|
| Rosa Quispe | Una directora |
| Santa Rosa | [distrito rural de la sierra] |
| 2019 | hace unos años |
| "mi esposo, el juez" | "mi esposo, que trabaja en el Estado" |

**Se generaliza en vez de borrar.** "[Nombre borrado] trabaja en [borrado]" no se puede analizar. Los cambios van entre corchetes, son los mismos en todo el estudio y se anotan en un registro aparte, bajo llave.

## Un ejemplo resuelto
Un estudio inventado sobre postas de salud cita así: "Enfermero, 52 años, posta de Los Olivos Altos". En esa red trabajan 200 personas de enfermería. El 10 % son hombres y, de ellos, 15 % tiene más de 50 años:
:::anota
$$\n{1}{200}\cdot\n{2}{0.10}\cdot\n{3}{0.15}=3$$
1 abajo | personal de enfermería
2 arriba | hombres
3 abajo | de los hombres, mayores de 50
:::
Quedan 3 en toda la red, y uno solo en esa posta. **Con "personal de enfermería, red del norte" quedan 200.** La edad y el sexo no aportaban nada a lo que la cita quería mostrar.

## Problemas
### Personas que quedan
En una ciudad hay 40 fiscales. El 30 % son mujeres y una de cada seis de ellas trabaja en casos ambientales. Una cita dice "fiscal ambiental, mujer". ¿Cuántas personas pueden ser?
:::respuesta 2 0.001 personas
Correcto. Es casi como dar el nombre.
:::
:::si 12
Son todas las fiscales mujeres. Falta la especialidad.
:::
:::pista
$40\cdot0.3$ y luego un sexto.
:::
:::solución
$12/6=2$.
:::
### Una cita del personal
En una empresa de 25 personas, una cita dice: "Mi jefe me grita desde que volví de la licencia de maternidad." ¿Qué conviene?
:::opciones
- Contar el hecho sin la licencia: "Mi jefe me grita" :: Correcto. La licencia reciente señala a una o dos personas.
- Dejarla, porque no tiene nombre :: En 25 personas, todos saben quién volvió de una licencia.
- Atribuirla a "una trabajadora de otra área" :: Eso inventa un dato y puede perjudicar a alguien más.
:::
:::pista
¿Qué pieza la señala?
:::
:::solución
Si la licencia es justo el tema, se cuenta en un párrafo que junte varios casos, sin cita.
:::
### Transcripción con una herramienta en línea
El equipo quiere subir 40 entrevistas a una página gratuita que borra nombres. ¿Qué revisa primero?
:::opciones
- Adónde van los archivos y si alguien los guarda :: Correcto. Subirlas ya es entregar los datos a un tercero.
- Si reconoce nombres en quechua :: Importa, pero después de saber qué pasa con los archivos.
- Si acepta archivos de Word :: Es lo que menos daño puede hacer.
:::
:::pista
¿Quién más podría leer las entrevistas?
:::
:::solución
Se usan programas que trabajan en la propia computadora, y una persona lee todo después. Ninguno detecta "la señora que perdió la elección".
:::

## Cuándo no vale
- **La persona quiere aparecer con su nombre.** Un dirigente puede pedirlo. Se deja por escrito y se piensa en quienes menciona.
- **Se entrevistó a una autoridad por su cargo.** Es imposible ocultarla. Se le muestra la cita antes de publicar.
- **Quien puede reconocerla es quien le puede hacer daño.** Un extraño no la ubica, pero su jefe sí. La revisión se hace pensando en esa persona.

## En R
```r
texto <- "Rosa Quispe dirige el colegio de Santa Rosa desde 2019."
cambios <- c("Rosa Quispe" = "[una directora]", "Santa Rosa" = "[un distrito rural]", "desde 2019" = "[hace unos años]")
for (i in names(cambios)) texto <- gsub(i, cambios[i], texto, fixed = TRUE)
texto                                          # hay que leerlo igual después
200 * 0.10 * 0.15                              # 3 personas
```

## Para el informe
"Las citas llevan solo el tipo de actor y la zona. Los detalles que podían señalar a alguien se reemplazaron por una descripción entre corchetes. El registro de cambios lo guarda el equipo y no se entrega."

## Dónde leerlo
La <a href="https://ukdataservice.ac.uk/learning-hub/data-producer-support/preparing-data-for-sharing-and-reuse/anonymising-data-and-protecting-participants/anonymisationfortextdata/" target="_blank" rel="noreferrer">guía del UK Data Service para textos</a> trae ejemplos de antes y después, y herramientas que funcionan sin subir los archivos. En inglés.
