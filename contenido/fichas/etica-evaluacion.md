---
en: research ethics, informed consent
alias: [ética, consentimiento informado, comité de ética, protección de datos, confidencialidad, anonimización, datos personales, informed consent, IRB, Belmont]
preguntas: ["¿Es ético dejar a un grupo sin el programa?", "¿Puedo entregar la base si le quité los nombres?"]
respuesta: "Reúne tres cuidados: que la gente decida participar, que el beneficio supere el riesgo y que la carga se reparta con justicia. Incluye proteger sus datos."
figura: etica-evaluacion
confunde:
  - [se-puede-sortear, "**\"Sin nombres, la base ya es anónima.\"** Es falso. Con el distrito, la edad y el cargo se puede reconocer a alguien. Esta ficha trata el cuidado de la gente en cualquier estudio. La otra, cuándo se puede sortear un programa."]
---
## La idea
Hay tres principios que se usan en casi todos los comités de ética. Vienen del **informe Belmont**, de Estados Unidos. Cada uno se convierte en preguntas concretas:

- **Respeto por las personas.** ¿Saben a qué dicen que sí? ¿Pueden negarse sin perder nada?
- **Beneficencia.** ¿Lo que se aprenderá vale el tiempo y el riesgo que se les pide? Un estudio demasiado chico para responder su pregunta no pasa esta prueba.
- **Justicia.** ¿Se estudia a quienes tienen el problema y se beneficiarían, o a quienes son más fáciles de encuestar?

**Dejar a un grupo sin programa** se puede defender cuando no alcanza para todos, o cuando de verdad no se sabe si el programa ayuda. No se puede defender si a esa gente le corresponde el servicio por derecho.

**El riesgo más común no viene del programa.** Es que se conozca lo que alguien respondió. Quitar los nombres no basta.

## Un ejemplo resuelto
Una encuesta anónima a 400 docentes pregunta si vieron casos de acoso. La base se entrega sin nombres, pero con distrito, sexo, edad y cargo. Datos inventados:

| Lo que se sabe | Docentes que coinciden |
|---|---|
| Nada | 400 |
| Trabaja en San Juan | 80 |
| Y es hombre | 20 |
| Y tiene más de 60 años | 4 |
| Y es director | 1 |

Con cuatro datos que cualquiera en el distrito conoce queda **una sola persona**. Quien abra la base sabe qué respondió el director.

Se arregla antes de entregarla: se agrupan edades, se quita el cargo o se reemplaza el distrito por la región. Después se cuenta otra vez cuántas personas comparten cada combinación, y se fija un mínimo. Los pasos están en [[anonimizar|anonimización de una base]].

## Problemas
### Personas que comparten los mismos datos
Un distrito tiene 40 enfermeros. El 10 % son hombres, y la mitad de ellos tiene más de 50 años. La base publica distrito, sexo y grupo de edad. ¿Cuántas personas comparten los datos de un hombre mayor de 50?
:::respuesta 2
Correcto. Cada uno de ellos sabría qué respondió el otro.
:::
:::si 4
Esos son todos los hombres. Falta el grupo de edad.
:::
:::si 20
Aplicaste la mitad a los 40, no a los hombres.
:::
:::pista
$40\cdot0.10\cdot0.5$.
:::
:::solución
$40\cdot0.10=4$ hombres, y la mitad son $2$. Con tan pocos, conviene agrupar edades o unir distritos.
:::
### Servicio que ya es un derecho
Una región quiere medir el efecto de su vacunación gratuita dejando sin vacuna, por sorteo, a la mitad de los distritos. ¿Qué se responde?
:::opciones
- No se puede: a esa gente le corresponde la vacuna y se sabe que protege :: Correcto. Se puede evaluar otra cosa, como dos formas de avisar a las familias.
- Se puede si firman un consentimiento :: Una firma no autoriza a quitar un servicio que ya les corresponde.
- Se puede si el sorteo es público :: El sorteo reparte con justicia algo que no alcanza. Aquí sí alcanza.
:::
:::pista
¿Falta el servicio, o se está quitando?
:::
:::solución
La primera. Comparar dos maneras de entregar lo mismo suele responder una pregunta útil sin dejar a nadie sin atención.
:::
### Consentimiento en una capacitación
El jefe reparte la encuesta, espera a que cada trabajador la llene y la recoge. La hoja dice que es voluntaria. ¿Qué falla?
:::opciones
- Nadie puede negarse con el jefe al frente :: Correcto. Lo escrito dice que es voluntaria, y la situación dice lo contrario.
- Nada, la hoja lo aclara :: El consentimiento depende de poder decir que no, no de un texto.
- Falta que firmen :: Una firma delante del jefe agrega otro riesgo: ahora su nombre está en la hoja.
:::
:::pista
¿Qué le pasa a quien devuelve la hoja en blanco?
:::
:::solución
La primera. La aplica alguien de fuera, sin el jefe presente, y devolver una hoja en blanco no se nota.
:::

## Cuándo no vale
- **Esta ficha no es asesoría legal.** En el Perú rige la Ley 29733 de protección de datos personales. Su reglamento, aprobado por el Decreto Supremo 016-2024-JUS, pide consentimiento por escrito para los datos sensibles, como los de salud, y permiso de los padres para menores de 14 años. Si hay una filtración, da 48 horas para avisar a la autoridad. Cada caso se confirma con un abogado.
- **La aprobación de un comité no lo resuelve todo.** Un protocolo aprobado puede aplicarse mal en el campo.
- **Los encuestadores también corren riesgos,** por la zona o por lo que escuchan. Entran en el mismo análisis.

## Para el informe
:::anota
"La participación fue voluntaria y {1:nadie de la institución estuvo presente}. La base se entrega sin nombres, y {2:cada combinación de datos corresponde al menos a 10 personas}."
1 arriba | por qué pudieron negarse
2 abajo | el mínimo que se fijó, después de contarlo
:::

## Dónde leerlo
- J-PAL, <a href="https://www.povertyactionlab.org/resource/ethical-conduct-randomized-evaluations" target="_blank" rel="noreferrer">conducta ética en evaluaciones con sorteo</a>, en inglés. Explica los tres principios y cuándo se puede dejar a alguien sin programa.
- <a href="https://www.congreso.gob.pe/Docs/DGP/DIDP/files/ds_016-2024-jus.pdf" target="_blank" rel="noreferrer">Decreto Supremo 016-2024-JUS</a>, reglamento de la Ley 29733. Aquí se consultaron los artículos sobre consentimiento, menores e incidentes, no el texto completo.
