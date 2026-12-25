---
en: rating scales for children, faces scale
simbolos: []
alias: [escala de caritas, caritas, escala para niños, preguntas a niños, escala visual, faces scale, visual analogue scale, pictograma]
preguntas: ["¿Desde qué edad entiende un niño una escala?", "¿Cómo pregunto a un niño qué tanto le gusta algo?"]
respuesta: "Son escalas que un niño puede usar. Desde los 4 años se usan caritas o dibujos, y cerca de los 8, cinco opciones con palabras o números. Antes se practica."
formula: |
  $$p=100\,\frac{\n{1}{c}-1}{\n{2}{k}-1}$$
  1 arriba | carita que eligió, contando desde la primera
  2 abajo | número de caritas
  lee | el puntaje es cien por la carita elegida menos una, entre el número de caritas menos una.
figura: escalas-ninos
confunde:
  - [entrevista-menores, "**\"Si contestó, entendió.\"** Es falso: un niño chico contesta aunque no entienda. En la otra ficha están los permisos y el trato. Aquí, qué escala puede usar según su edad."]
---
## La idea
A una niña de 5 años le preguntan "del 0 al 10, ¿cuánto te gusta el colegio?" y dice "diez". A "¿cuánto te duele?", "diez". **No está exagerando: todavía no usa los números para graduar.**

Una revisión de estudios con niños encontró, más o menos:

| Edad | Lo que suele funcionar |
|---|---|
| 3 a 4 | Objetos: "¿cuántas fichas de dolor tienes?" |
| 4 a 7 | Caritas o dibujos, pocas opciones |
| 8 en adelante | Cinco opciones con palabras, o números |

**Las edades son una guía.** Los autores advierten que faltan estudios para dar cortes firmes. Pesan la escuela, la lengua y la costumbre.

**Tres cuidados con las caritas:**
- La carita triste tiene que decir lo que se pregunta. Una cara con lágrimas hace pensar en pena y no en dolor.
- Empezar con una de práctica: "¿cuánto te gusta el helado?, ¿y la sopa fría?". Si ordena bien las dos, entendió.
- Preguntar "¿por qué esa?". Ahí se nota si eligió la más bonita.

**No se mezclan escalas.** En niños de 6 a 8 años, caritas, números y líneas dieron puntajes distintos para el mismo dolor.

## Un ejemplo resuelto
Son datos inventados. Con cinco caritas, una niña elige la cuarta:
:::anota
$$100\cdot\frac{\n{1}{4}-1}{\n{2}{5}-1}=75$$
1 arriba | la cuarta carita
2 abajo | hay cinco
:::
**Dividir 4 entre 5 daría 80,** y la primera carita valdría 20 en lugar de 0.

**La práctica filtra.** De 80 niños, 60 ordenaron bien el helado y la sopa. Entre ellos, el gusto por el colegio promedia 62. Entre los otros 20, promedia 91: marcaron la carita más feliz en todo. Se reporta el 62, y se dice que el 25 % no pasó la práctica.

## Problemas
### Puntaje de una carita
Con siete caritas, un niño elige la tercera. ¿Cuánto vale de 0 a 100?
:::respuesta 33.3 0.2
Correcto.
:::
:::si 42.9
Dividiste 3 entre 7. La primera carita tiene que valer 0.
:::
:::si 50
Dividiste entre 4. De la primera a la última hay 6 pasos.
:::
:::pista
$2/6$.
:::
:::solución
$$100\cdot\frac{3-1}{7-1}=33.3$$
:::
### Práctica
De 120 niños, 90 ordenan bien los dos ejemplos. ¿Qué porcentaje no pasó la práctica?
:::respuesta 25
Correcto. Este dato va en el informe.
:::
:::si 75
Esos la pasaron.
:::
:::si 30
Esos son los niños, y no el porcentaje.
:::
:::pista
$30/120$.
:::
:::solución
$$\frac{120-90}{120}=25\,\%$$
:::
### Comida del colegio
Se evalúa la comida escolar con niños de 5 y 6 años. El cuestionario usa "muy de acuerdo" a "muy en desacuerdo" con frases. ¿Qué se cambia?
:::opciones
- Se usan tres caritas, con práctica, y además se pesa lo que dejan en el plato :: Correcto. Lo que hacen confirma lo que dicen.
- Se leen las frases más despacio :: El problema es graduar el acuerdo con una frase, y no la velocidad.
- Se pregunta a los padres :: No comieron ahí. Sirve para otras preguntas.
:::
:::pista
¿Qué escala pueden usar a esa edad, y qué se puede observar?
:::
:::solución
La primera. Con niños chicos, observar suele decir más que preguntar.
:::

## Cuándo no vale
- **Comparar edades con escalas distintas.** Si los de 6 usan caritas y los de 10, números, la diferencia puede ser de la escala.
- **Promediar a quien no entendió.** Se separa a los que no pasan la práctica.
- **Temas delicados.** Una carita triste puede ser una señal. Antes de empezar se sabe [[aviso-riesgo|a quién avisar]].

## En R
```r
puntaje <- function(c, k) 100 * (c - 1) / (k - 1)
c(puntaje(1:5, 5))                       # 0 25 50 75 100
round(puntaje(3, 7), 1)                  # 33.3
(60 * 62 + 20 * 91) / 80                 # 69.25: lo que saldría con todos
```

## Para el informe
:::anota
"Se usaron {1:cinco caritas, con dos preguntas de práctica}. {2:El 25 % de los niños no las ordenó y no entra en los promedios}. {3:El gusto por el colegio fue 62 de 100}."
1 arriba | la escala y la práctica
2 abajo | quién quedó fuera
3 abajo | el resultado, con su máximo
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6127069/" target="_blank" rel="noreferrer">Revisión de escalas de respuesta en niños, 2018</a>, abierto, en inglés. Qué usaron los estudios a cada edad, y dónde falta evidencia.
