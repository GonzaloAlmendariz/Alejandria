---
en: farm labour recall, recall bias in family labour
simbolos: []
alias: [jornales, mano de obra familiar, horas de trabajo en la chacra, trabajo agrícola, farm labour, días de trabajo en la cosecha]
preguntas: ["¿Puedo preguntar al final de la campaña cuánto trabajó cada uno?", "¿Cómo se mide el trabajo de la familia en la chacra?"]
respuesta: "Al final de la campaña se olvidan parcelas y personas, y se exageran las horas de las que quedan. El total se salva por casualidad, y lo demás sale mal."
formula: |
  $$H=\n{1}{p}\cdot\n{2}{c}\cdot\n{3}{h}$$
  1 abajo | personas que trabajaron
  2 arriba | parcelas
  3 abajo | horas de cada una en cada parcela
  lee | las horas del hogar son las personas por las parcelas por las horas de cada una en cada parcela.
figura: jornales-recuerdo
confunde:
  - [uso-tiempo, "**\"El total de horas coincide: la pregunta es buena.\"** Es falso: coincide porque dos errores se tapan. En la otra ficha se reconstruye un día, que está fresco. Aquí, una campaña de seis meses."]
---
## La idea
Para saber cuánto gana una familia por hora en su chacra hace falta contar horas. Nadie las anota. Se pregunta después de la cosecha: "¿quiénes trabajaron, en qué parcela, cuántas semanas y cuántas horas al día?".

**En Tanzania se comparó** ese modo con visitas cada semana durante toda la campaña:

| | Cada semana | Al final |
|---|--:|--:|
| Personas que trabajaron | 4.2 | 2.6 |
| Parcelas | 4.6 | 2.4 |
| Horas de cada persona en cada parcela | 39.5 | 121.3 |
| **Horas de todo el hogar** | **849** | **865** |

**El total casi coincide, y todo lo de dentro está mal.**

- **Se olvida a quien ayudó poco:** los hijos en vacaciones, la abuela, la vecina.
- **Se olvidan las parcelas chicas o lejanas.**
- **Se exagera a los que se recuerdan.** Se piensa en una semana de mucho trabajo y se multiplica por toda la campaña.

**Qué decisiones daña.** "Las mujeres casi no trabajan la tierra", "cada hora rinde muy poco", "hay mano de obra de sobra". Las tres pueden salir de esos olvidos.

## Un ejemplo resuelto
Son datos inventados. Una familia, contada de las dos maneras:

:::anota
$$\n{1}{4\cdot5\cdot40}=800\qquad\n{2}{3\cdot2\cdot130}=780$$
1 abajo | cada semana
2 abajo | al final
:::
**Produjo 2400 kilos.** Por hora de la familia son 3.0 o 3.1, casi igual. Pero en **una** parcela de 600 kilos:
$$\frac{600}{4\cdot40}=3.75\qquad\frac{600}{3\cdot130}=1.54$$
**La hora de trabajo en esa parcela parece rendir menos de la mitad.** Si con eso se compara la chacra con un empleo en la ciudad, la chacra pierde injustamente.

## Problemas
### Horas del hogar
Trabajaron 5 personas en 3 parcelas, 30 horas cada una en cada parcela. ¿Cuántas horas puso el hogar?
:::respuesta 450
Correcto.
:::
:::si 150
Faltan las parcelas.
:::
:::si 90
Faltan las personas.
:::
:::pista
$5\cdot3\cdot30$.
:::
:::solución
$$5\cdot3\cdot30=450$$
:::
### Personas olvidadas
Con visitas semanales se contaron 4.2 personas por hogar y al final de la campaña, 2.6. ¿Qué porcentaje se olvidó?
:::respuesta 38.1 0.2
Correcto.
:::
:::si 61.9
Esas son las que se recordaron.
:::
:::si 1.6
Esa es la diferencia en personas.
:::
:::pista
$1-2.6/4.2$.
:::
:::solución
$$1-\frac{2.6}{4.2}=38.1\,\%$$
:::
### Presupuesto limitado
No alcanza para visitar cada semana. ¿Qué se hace?
:::opciones
- Llamar por teléfono cada semana o cada dos, y hacer la lista de personas y parcelas al inicio :: Correcto. La lista evita los olvidos y la llamada, las semanas inventadas.
- Preguntar al final, con más detalle por parcela :: Más detalle sobre lo que no se recuerda no lo trae de vuelta.
- Preguntar solo el total de horas del hogar :: Sale cerca por suerte, y no dice quién trabajó.
:::
:::pista
¿Qué se olvida, y cuándo se podría anotar?
:::
:::solución
La primera. Otra salida es repartir las visitas: a cada hogar unas pocas semanas al azar.
:::

## Cuándo no vale
- **Trabajo pagado.** El jornal se paga por día y se recuerda mejor.
- **Tareas cortas y únicas.** La cosecha de tres días tiene fecha.
- **Otros lugares.** En ese estudio el total coincidió. En otro puede no pasar.

## En R
```r
horas <- function(personas, parcelas, h) personas * parcelas * h
c(horas(4, 5, 40), horas(3, 2, 130))            # 800 780
round(600 / c(4 * 40, 3 * 130), 2)              # 3.75 1.54
round(100 * (1 - 2.6 / 4.2), 1)                 # 38.1
```

## Para el informe
:::anota
"Los hogares pusieron {1:800 horas de trabajo familiar en la campaña}, {2:medidas con una llamada por semana}. {3:Las mujeres pusieron el 46 %}."
1 arriba | la cifra
2 abajo | cómo se midió
3 abajo | lo que se pierde al preguntar al final
:::

## Dónde leerlo
- <a href="https://documents1.worldbank.org/curated/en/685941469741403223/pdf/WPS7773.pdf" target="_blank" rel="noreferrer">Arthi y otros, el trabajo agrícola en Tanzania</a>, abierto, en inglés. El experimento con visitas semanales y con preguntas al final.
