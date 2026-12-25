---
en: brand awareness, aided and unaided recall
simbolos: [p, f]
alias: [conocimiento de marca, recordación de marca, notoriedad, primera mención, top of mind, conocimiento espontáneo, conocimiento asistido, marca inventada, brand awareness, recall]
preguntas: ["¿Cuánta gente conoce mi marca?", "¿Pregunto con lista o sin lista?", "¿Y si dicen que conocen una marca que no existe?"]
respuesta: "Es la parte de la gente que conoce una marca o un programa. Sin lista se mide lo que recuerda, y con lista, lo que reconoce. Son cifras muy distintas."
formula: |
  $$\text{la conoce}=\frac{\n{1}{p}-\n{2}{f}}{\n{3}{1-f}}$$
  1 arriba | dice conocerla, con la lista delante
  2 arriba | dice conocer una que no existe
  3 abajo | los que no dicen que sí a todo
  lee | se quita a los que dicen que sí por decir, y se compara con los que no lo hacen.
figura: conocimiento-marca
confunde:
  - [aquiescencia, "**\"El 40 % la reconoció, así que el 40 % la conoce.\"** Es falso si nadie midió cuántos dicen que sí a cualquier nombre. La otra ficha explica por qué la gente tiende a decir que sí. Aquí se mide con un nombre inventado y se descuenta."]
---
## La idea
Hay tres maneras de preguntar, de la más difícil a la más fácil:

| Pregunta | Mide |
|:--|:--|
| "¿Qué marcas de galletas conoce?" La primera que dice | La primera mención |
| Todas las que dice, sin ayuda | Conocimiento espontáneo |
| "¿Conoce la marca X?" o una lista | Conocimiento asistido |

**Pueden diferir muchísimo.** En una encuesta de Estados Unidos, el 4 % nombró una marca de cereal sin ayuda, y con la lista delante, el 80 % dijo conocerla.

**El orden es fijo:** primero sin lista, después con lista. Al revés, la lista le sopla la respuesta.

**Un nombre inventado dentro de la lista** dice cuánta gente marca por marcar. Si el 10 % "conoce" una marca que no existe, se supone que esa misma parte de los que no conocen la tuya también dijo que sí. Se descuenta.

Vale igual para programas del Estado, leyes o personajes.

## Un ejemplo resuelto
Son datos inventados. En una lista, el 40 % dice conocer un programa de becas. El 10 % dice conocer uno que no existe.
:::anota
$$\frac{0.40-\n{1}{0.10}}{\n{2}{0.90}}=0.33$$
1 arriba | dicen que sí a cualquiera
2 abajo | los que no lo hacen
:::
**Lo conoce cerca del 33 %.** Se comprueba: de cada 100, 33 lo conocen, y de los otros 67, el 10 %, que son 7, dice que sí igual. Suman 40.

Restar a secas daría 30. Quita de más, porque los que sí conocen el programa no están adivinando.

## Problemas
### Conocimiento corregido
En una lista, el 52 % dice conocer una marca, y el 20 %, una inventada. ¿Qué porcentaje la conoce?
:::respuesta 40
Correcto.
:::
:::si 32
Restaste a secas. Eso descuenta también a los que de verdad la conocen.
:::
:::si 65
Dividiste entre 0.8 sin restar antes.
:::
:::pista
Se resta 20 y se divide entre 80.
:::
:::solución
$$\frac{0.52-0.20}{0.80}=0.40$$
De los otros 60, el 20 % son 12. Y $40+12=52$.
:::
### Dos años distintos
En 2024 el 15 % nombró la marca sin ayuda. En 2025 se usó una lista y salió 60 %. ¿Creció?
:::opciones
- No se puede saber, porque son dos preguntas distintas :: Correcto. Con lista siempre sale más.
- Sí, se cuadruplicó :: La diferencia puede ser toda de la pregunta.
- Sí, pero hay que restar la marca inventada :: Eso corrige la lista. Sigue sin ser comparable con la pregunta sin ayuda.
:::
:::pista
¿Qué habría salido en 2024 con la lista?
:::
:::solución
La primera. Para medir un cambio se repite la misma pregunta, con las mismas palabras y en el mismo lugar del cuestionario.
:::

## Cuándo no vale
- **El nombre inventado se parece a uno real.** La gente se confunde de buena fe y se descuenta de más. Se prueba antes.
- **Quien conoce muchas marcas también dice conocer la falsa.** Entonces el descuento no es parejo.
- **La muestra es de clientes.** Ellos la conocen. La pregunta es para el público al que se quiere llegar.
- **Conocer no es comprar.** Se sigue con uso, y con [[penetracion-marca|penetración]].
- **La encuesta se presenta con el nombre de la marca.** El saludo ya dio la respuesta.

## En R
```r
corrige <- function(p, f) (p - f) / (1 - f)
round(c(becas = corrige(.40, .10), marca = corrige(.52, .20)), 2)      # 0.33 0.40
```

## Para el informe
:::anota
"El 12 % menciona el programa {1:sin ayuda}, y el 40 % lo reconoce en una lista. {2:Un 10 % dijo conocer un programa inexistente}, por lo que el conocimiento real se estima en {3:33 %}."
1 arriba | las dos medidas, por separado
2 abajo | el control
3 abajo | la cifra corregida
:::

## Dónde leerlo
- <a href="https://www.inta.org/wp-content/uploads/public-files/resources/the-trademark-reporter/TMR-Vol-111-No-03-Isaacson_Botner.pdf" target="_blank" rel="noreferrer">Isaacson y Botner, The Trademark Reporter</a>, abierto y en inglés. Las dos preguntas, con sus palabras exactas, y las cifras de la marca de cereal.
