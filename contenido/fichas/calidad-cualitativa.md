---
en: trustworthiness, COREQ
simbolos: [N, f, k]
alias: [calidad cualitativa, rigor cualitativo, confiabilidad cualitativa, credibilidad, transferibilidad, trazabilidad, coreq, caso negativo, trustworthiness]
preguntas: ["¿Cómo sé si un estudio cualitativo es serio?", "¿Qué debe decir un informe de entrevistas?", "¿Cómo elijo las citas?"]
respuesta: "Es que otra persona pueda seguir el camino desde lo que se dijo hasta la conclusión, y ver también lo que no encajó."
formula: |
  $$P(\text{todas a favor})=\frac{\n{1}{\binom fk}}{\n{2}{\binom Nk}}$$
  1 arriba | maneras de elegir citas solo entre quienes están a favor
  2 abajo | maneras de elegir citas entre todos
  lee | la probabilidad de que las citas salgan todas a favor si nadie las escogió.
figura: calidad-cualitativa
confunde:
  - [validez, "**\"Es cualitativo, así que es subjetivo y no se puede revisar.\"** Es falso. Se revisa a quién se eligió, qué se preguntó, cómo se llegó a cada tema y qué se hizo con lo que no encajaba. La validez de una escala se estudia con números. Aquí se estudia con el registro del trabajo."]
---
## La idea
Un informe cualitativo se puede revisar con cuatro preguntas. Cada una tiene su nombre en los libros:

| Pregunta | Criterio | Qué lo muestra |
|:--|:--|:--|
| ¿La gente reconocería lo que se cuenta de ella? | Credibilidad | Más de una fuente, devolución a los participantes |
| ¿Puedo saber si vale en mi lugar? | Transferibilidad | Descripción de quiénes, dónde y cuándo |
| ¿Otra persona podría seguir los pasos? | Trazabilidad | Guía, libro de códigos, registro de decisiones |
| ¿Sale de los datos o de quien escribe? | Confirmabilidad | Citas, casos contrarios, quién hizo el estudio |

**El registro de decisiones** es un documento con fecha: por qué se cambió una pregunta, por qué se unieron dos códigos, por qué se dejó de entrevistar. Se escribe durante el estudio. Después nadie se acuerda.

**El caso contrario** es la persona que no encaja en tu conclusión. Se busca a propósito. Si lo encuentras y puedes explicarlo, la conclusión queda más precisa.

**Las citas ilustran, no prueban.** El lector no sabe cuántas dejaste fuera. Por eso cada cita va con cuántos dijeron algo parecido y quiénes dijeron lo contrario.

Para saber si falta algo existe **COREQ**, una lista de 32 puntos en tres partes: quién investigó, cómo se hizo y cómo se analizó.

## Un ejemplo resuelto
De 12 personas entrevistadas, 5 están contentas con un programa. El informe trae 3 citas, todas a favor. ¿Puede ser casualidad?
:::anota
$$\frac{\binom53}{\binom{12}3}=\frac{\n{1}{10}}{\n{2}{220}}=\n{3}{4.5\,\%}$$
1 arriba | tríos con solo gente contenta
2 abajo | todos los tríos posibles
3 arriba | muy difícil sin haberlas escogido
:::
Las escogieron. Puede haber una razón, como mostrar qué valora la gente. El informe tiene que decirla, y decir que 7 de 12 no estaban contentas.

## Problemas
### Citas a favor
De 10 personas, 6 apoyan una medida. Si se eligieran 2 citas al azar, de personas distintas, ¿con qué probabilidad las dos serían a favor, en %?
:::respuesta 33.3 %
Correcto. Una de cada tres veces: aquí dos citas a favor no llaman la atención.
:::
:::si 36
Multiplicaste 0.6 por 0.6. La segunda cita sale de las 9 personas que quedan.
:::
:::si 60
Esa es la probabilidad para una sola cita.
:::
:::pista
Después de elegir a una persona a favor, ¿cuántas quedan a favor y cuántas en total?
:::
:::solución
$$\frac6{10}\cdot\frac59=\frac13$$
:::
### Persona que no encaja
Tu conclusión es que las usuarias dejan de ir por el maltrato. Una de 15 contó un maltrato y siguió yendo. ¿Qué haces?
:::opciones
- Contarlo y buscar qué la hizo seguir :: Correcto. Quizá tenía a alguien conocido adentro. Eso dice en qué condiciones se cumple tu conclusión.
- Dejarla fuera, porque es solo una :: El lector no sabrá que existe, y pierdes la mejor pista para entender el mecanismo.
- Abandonar la conclusión :: Las otras 14 siguen ahí. Una excepción pide precisar, no empezar de nuevo.
:::
:::pista
¿Qué te enseña ella que las demás no?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Una lista completa no hace bueno un estudio.** COREQ dice qué informar. Los propios autores señalaron que no había pruebas de que mejore los informes.
- **La cuenta de las citas** muestra si hubo selección. No dice si fue honesta. Escoger la cita más clara es normal.
- **Devolver los resultados a los participantes** no siempre conviene: puede exponerlos, y pueden no estar de acuerdo con algo que sí pasó.
- **Estas reglas no convierten casos en porcentajes.** Un estudio cuidadoso con 12 personas sigue hablando de 12.

## En R
```r
round(100 * choose(5, 3) / choose(12, 3), 1)      # 4.5
round(100 * dhyper(3, 5, 7, 3), 1)                # 4.5, lo mismo con la distribución
round(100 * choose(6, 2) / choose(10, 2), 1)      # 33.3
```

## Para el informe
:::anota
"{1:Siete de las doce personas no estaban contentas.} Las citas se eligieron por su claridad e incluyen {2:las dos posiciones}. La guía y el libro de códigos están en el anexo."
1 arriba | cuántas, antes de citar
2 abajo | también lo que no encaja
:::

## Dónde leerlo
- <a href="https://journals.sagepub.com/doi/pdf/10.1177/1609406917733847" target="_blank" rel="noreferrer">Nowell y otras (2017)</a>, abierto y en inglés. Muestra los cuatro criterios en cada paso de un análisis temático.
- <a href="https://www.tijdschriftvoorpsychiatrie.nl/media/6/tong2007_coreq.pdf" target="_blank" rel="noreferrer">Tong, Sainsbury y Craig (2007)</a>, abierto. Es la lista COREQ.
