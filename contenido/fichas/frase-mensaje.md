---
en: message wording test, SMS reminders
simbolos: ["N", "p", "q"]
alias: [texto de un mensaje, redacción de un SMS, prueba de mensajes, costo de la cita en el mensaje, prueba A/B de textos, recordatorio con costo]
preguntas: ["¿Qué frase conviene poner en un recordatorio?", "¿Cambia algo decir cuánto cuesta faltar a una cita?"]
respuesta: "La frase importa. En un hospital de Londres, decir cuánto cuesta una cita perdida bajó las faltas de 11.1 a 8.4 %. Frases parecidas lograron menos."
formula: |
  $$\text{evitadas}=\n{1}{N}\cdot(\n{2}{p}-\n{3}{q})$$
  1 abajo | mensajes enviados
  2 arriba | faltas con el texto de siempre
  3 abajo | faltas con el texto nuevo
  lee | las faltas evitadas son los mensajes enviados, por la diferencia entre las faltas con el texto de siempre y con el nuevo.
figura: frase-mensaje
confunde:
  - [funciona-recordatorios, "**\"Ya mandamos un recordatorio, no hay nada que mejorar.\"** Es falso. Todos los grupos de este estudio recibían recordatorio. Solo cambió una frase."]
---
## La idea
Un hospital ya manda un mensaje antes de cada cita. ¿Importa qué dice? Se sorteó el texto entre los pacientes:

| Qué decía | Faltaron |
|---|--:|
| El recordatorio de siempre | 11.1 % |
| 9 de cada 10 personas asisten | 10.0 % |
| Un número directo para cancelar | 9.8 % |
| No venir le cuesta al sistema unas 160 libras | **8.4 %** |

Después se probó de qué dependía. Con la cifra faltó el 8.2 %. Decir solo que "se gasta dinero" dio 9.9 %, y pedir que se piense en los demás, 10.7 %. **La cifra concreta hacía el trabajo.**

**Lo que se copia es el método, no la frase:**

1. Escribir tres o cuatro textos con razones distintas.
1. Sortear quién recibe cuál.
1. Contar asistencias, no opiniones sobre el mensaje.
1. Probar otra vez con el que ganó.

## Un ejemplo resuelto
Un hospital inventado manda 100 000 mensajes al año y logra la misma mejora.
:::anota
$$\n{1}{100\,000}\cdot(\n{2}{0.111}-\n{3}{0.084})=2700$$
1 abajo | mensajes que ya se mandaban
2 arriba | con el texto viejo
3 abajo | con el texto nuevo
:::
**2700 citas que se aprovechan, sin gastar nada más.** ¿Cuántas personas hacen falta para notar 2.7 puntos? Unas 2000 por texto. Con 300 por grupo, el azar habría elegido al ganador.

## Problemas
### Faltas evitadas
Se mandan 20 000 mensajes. Con el texto viejo falta el 15 % y con el nuevo, el 12 %. ¿Cuántas faltas se evitan?
:::respuesta 600
Correcto.
:::
:::si 2400
Son las faltas que quedan.
:::
:::pista
¿Cuántos puntos bajó?
:::
:::solución
$20\,000\cdot0.03=600$.
:::
### Mejora en proporción
Las faltas bajan de 10 a 8 %. ¿Qué porcentaje de las faltas se evitó?
:::respuesta 20
Correcto.
:::
:::si 2
Son puntos porcentuales. Falta compararlos con 10.
:::
:::pista
¿Qué parte de 10 es 2?
:::
:::solución
$2/10=0.2$.
:::
### Ganador de siete textos
Se prueban siete textos con 200 personas cada uno. El mejor baja las faltas 4 puntos. ¿Se adopta?
:::opciones
- Se prueba otra vez, solo contra el de siempre :: Correcto. Entre siete, alguno sale bien por azar.
- Sí, ganó :: Con 200 personas y siete textos, ganar no dice mucho.
- No, los mensajes no sirven :: Puede servir. Falta confirmarlo.
:::
:::pista
¿Qué pasa si se lanzan siete monedas?
:::
:::solución
La primera. La segunda prueba lleva dos textos y más gente en cada uno: ver [[muchas|muchas comparaciones]].
:::

## Cuándo no vale
- **En otro lugar.** En un sistema gratuito la cifra apela a algo común. En una clínica privada puede sonar a reproche.
- **Con el tiempo se gasta.** El mismo mensaje cada mes deja de leerse.
- **Quien no tiene cómo ir.** Ninguna frase arregla la falta de transporte.

## Para el informe
:::anota
"Decir el costo de la cita {1:bajó las faltas de 11.1 a 8.4 %}. {2:Se probó dos veces, con otros pacientes la segunda}."
1 arriba | de cuánto a cuánto
2 abajo | por qué creerlo
:::

## Dónde leerlo
- Hallsworth y colegas, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4569397" target="_blank" rel="noreferrer">Stating appointment costs in SMS reminders</a>, 2015, en inglés.
