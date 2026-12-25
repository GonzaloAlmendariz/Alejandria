---
en: accessible survey, disability-inclusive survey
simbolos: []
alias: [encuesta accesible, lengua de señas, lectura fácil, encuestar a personas sordas, encuestar a personas ciegas, ajustes razonables, accessible survey, easy read]
preguntas: ["¿Cómo se encuesta a una persona sorda?", "¿Qué gente queda fuera de una encuesta telefónica?"]
respuesta: "Es una encuesta que puede contestar quien no oye, no ve o necesita más tiempo. La fórmula suma qué parte de la población queda fuera según el modo de preguntar."
formula: |
  $$F=\n{1}{d_1}\,\n{2}{q_1}+d_2\,q_2+\dots$$
  1 abajo | parte de la población en ese grupo
  2 arriba | de ellos, los que no pueden contestar así
  lee | la parte que queda fuera suma, para cada grupo, su tamaño por los que no pueden contestar con ese modo.
figura: encuesta-accesible
confunde:
  - [discapacidad, "**\"Ya pregunté por discapacidad, así que la encuesta es inclusiva.\"** Es falso. Esas preguntas cuentan a quienes pudieron contestar. Aquí se mira quién no llegó a contestarlas."]
---
## La idea
Cada modo de encuesta deja fuera a alguien. El teléfono, a quien no oye. Una página mal hecha, a quien usa un lector de pantalla. Una frase enredada, a quien le cuesta comprender. **La discapacidad depende tanto de la persona como de la pregunta.**

**Es un problema común.** Un estudio revisó 30 encuestas nacionales de Estados Unidos. Ninguna tenía un protocolo de accesibilidad para recoger los datos.

**Lo que recomienda la guía de Naciones Unidas:**

| Situación | Ajuste |
|:--|:--|
| No oye | Intérprete de la lengua de señas del país. Si dura más de una hora, dos que se turnen |
| No ve | Lectura en voz alta, o página que funcione con lector de pantalla |
| Ve poco | Letra de 18 píxeles o más |
| Le cuesta comprender | Frases de 15 palabras o menos, con apoyo visual |
| Se cansa | Pausas, o dos visitas |

**Tres reglas para quien encuesta:**
1. **Hablarle a la persona,** y no a quien la acompaña ni al intérprete.
1. **No decidir por ella que no puede.** Se pregunta: "¿Qué necesita para contestar cómodamente?".
1. **Decir que no se entendió** y pedir que lo repita, en vez de adivinar.

## Un ejemplo resuelto
Son datos inventados. En una población, el 2 % no oye, el 3 % ve muy poco y al 2 % le cuesta comprender. Se supone que nadie está en dos grupos. De cada grupo queda fuera:

| Modo | No oye | Ve poco | Comprender | Fuera del total |
|:--|--:|--:|--:|--:|
| Solo teléfono | 90 % | 0 % | 50 % | 2.8 % |
| Solo página web | 20 % | 60 % | 60 % | 3.4 % |
| Cada quien elige | 20 % | 0 % | 50 % | 1.4 % |

:::anota
$$\n{1}{0.02\cdot90}+0.03\cdot0+\n{2}{0.02\cdot50}=2.8\,\%$$
1 abajo | 1.8 puntos, los que no oyen
2 arriba | 1 punto
:::
**Dejar elegir el modo reduce a la mitad a los excluidos.** Lo que falta se resuelve con el cuestionario: frases cortas y apoyo visual.

**Parece poco sobre el total.** Entre quienes no oyen, el teléfono pierde a nueve de cada diez. Un cuadro sobre personas sordas hecho así no describe a nadie.

## Problemas
### Población que queda fuera
En una región, el 4 % no puede usar una página web por la vista y, de ellos, el 75 % no tiene ayuda. Otro 2 % tiene dificultad para comprender y la mitad queda fuera. ¿Qué porcentaje de la población queda excluido?
:::respuesta 4
Correcto.
:::
:::si 6
Sumaste los grupos completos. Una parte sí logra contestar.
:::
:::si 62.5
Promediaste 75 y 50. Cada uno se multiplica por el tamaño de su grupo.
:::
:::pista
$0.04\cdot75+0.02\cdot50$.
:::
:::solución
$$3+1=4\,\%$$
:::
### Presupuesto de intérpretes
Se entrevistará a 150 personas sordas. Cada entrevista dura hora y media, y la hacen dos intérpretes que se turnan. Cada uno cobra 60 soles la hora. ¿Cuántos soles cuestan los intérpretes?
:::respuesta 27000
Correcto.
:::
:::si 13500
Contaste un solo intérprete.
:::
:::si 18000
Contaste una hora, y dura hora y media.
:::
:::pista
$150\cdot1.5\cdot2\cdot60$.
:::
:::solución
$$150\cdot180=27\,000\text{ soles}$$
:::
### "Él no entiende"
La persona elegida es un joven con síndrome de Down. Su madre dice: "Él no entiende, pregúnteme a mí". ¿Qué hace quien encuesta?
:::opciones
- Le explica al joven de qué trata, con frases cortas, y prueba con las primeras preguntas :: Correcto. Si puede con unas y no con otras, se anota cuáles contestó cada quien.
- Entrevista a la madre, que lo conoce bien :: Se pierde la opinión de quien podía darla, y se confirma que no lo intentaron.
- Lo registra como "no apto" y pasa a otra vivienda :: Así desaparecen de la encuesta quienes tienen una discapacidad.
:::
:::pista
¿Alguien le preguntó a él?
:::
:::solución
La primera. Si la ley o el tema piden autorización de un apoyo, se consigue además de preguntarle a él.
:::

## Cuándo no vale
- **Una persona puede estar en dos grupos.** Sumar los porcentajes la cuenta dos veces. Con grupos chicos casi no se nota.
- **La lengua de señas no es una sola.** La peruana es distinta de otras, y el gesto internacional no la reemplaza.
- **Leer no siempre sirve a quien no oye.** Para muchas personas sordas, el castellano escrito es una segunda lengua.
- **Asilos y otras instituciones.** Ningún ajuste al cuestionario incluye a quien no está en el marco.

## En R
```r
grupo <- c(oye = 0.02, ve = 0.03, comprende = 0.02)
fuera <- rbind(telefono = c(90, 0, 50), web = c(20, 60, 60), elige = c(20, 0, 50))
drop(fuera %*% grupo)                         # 2.8 3.4 1.4
c(0.04 * 75 + 0.02 * 50, 150 * 1.5 * 2 * 60)  # 4 27000
```

## Para el informe
:::anota
"{1:Se ofreció intérprete de lengua de señas, lectura en voz alta y una versión de lectura fácil}. {2:Las usaron 41 personas}. {3:Otras 7 no pudieron contestar, y se indica el motivo}."
1 arriba | lo que se ofreció
2 abajo | cuánto se usó
3 abajo | a quién no se llegó
:::

## Dónde leerlo
- <a href="https://unstats.un.org/iswghs/documents/Accessibility-Guidelines.pdf" target="_blank" rel="noreferrer">Naciones Unidas, guía de encuestas de hogares accesibles</a>, abierto. Los ajustes del cuadro.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11426164" target="_blank" rel="noreferrer">Cerilli y otros, discapacidad en encuestas nacionales</a>, abierto. La revisión de las 30 encuestas.
- <a href="https://humanity-inclusion.org.uk/sn_uploads/document/2018-How-to-ask-the-WGQs-leaflet-Final.pdf" target="_blank" rel="noreferrer">Humanity and Inclusion, cómo hacer las preguntas</a>, abierto. Hablarle a la persona y no a quien la acompaña.
