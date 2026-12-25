---
en: survey of physicians, survey of health professionals
simbolos: []
alias: [encuesta a médicos, encuesta a profesionales, encuesta a docentes, encuesta a enfermeras, colegio profesional, physician survey, health professionals survey]
preguntas: ["¿Cómo se logra que contesten los médicos?", "¿Qué hago si una especialidad contesta menos que otra?"]
respuesta: "Es una encuesta con lista completa y poca respuesta. Cada especialidad contesta en distinta medida, así que se pesa por cuántos se invitó y no por cuántos contestaron."
formula: |
  $$\text{peso}=\frac{\n{1}{I_h}}{\n{2}{r_h}}$$
  1 abajo | invitados de la especialidad
  2 abajo | los que contestaron
  lee | cada respuesta pesa los invitados de su especialidad entre los que contestaron en ella.
figura: encuesta-profesionales
confunde:
  - [no-responde, "**\"Con los pesos ya no hay sesgo.\"** Es falso. El peso corrige que una especialidad conteste menos que otra. Si dentro de cada una contestan los más molestos, eso sigue ahí. La otra ficha explica cuándo sesga."]
---
## La idea
Con médicos, docentes o ingenieros suele haber una lista casi completa: la del colegio profesional o la planilla. **Lo difícil es que contesten.** Reciben muchas encuestas y tienen poco tiempo.

**Lo que se ha visto con médicos:**

| Qué se probó | Contestó |
|:--|--:|
| Solo correo electrónico, Estados Unidos | 11 % |
| Correo con remitente conocido y recordatorios, una ciudad de Canadá | 35 % |
| Cheque de 20 dólares por adelantado | 52 % |
| Cheque de 50 dólares por adelantado | 68 % |

Son estudios distintos y no se comparan fila con fila. Los dos cheques sí: son del mismo estudio.

**La llamada de un colega ayuda.** En otra encuesta a médicos, el teléfono en manos del investigador, médico también, la subió de 44 a 71 %.

**No todas las especialidades contestan igual.** En la de Canadá contestó el 47 % en neurología y el 27 % en psiquiatría. Sin pesos, el resultado se inclina hacia los que contestan.

## Un ejemplo resuelto
Son datos inventados. Se invita a 600 médicos generales y a 400 cirujanos. Se pregunta si trabajan más de 60 horas por semana.

| | Invitados | Contestan | Peso | Más de 60 horas |
|:--|--:|--:|--:|--:|
| Generales | 600 | 240 | 2.5 | 30 % |
| Cirujanos | 400 | 80 | 5 | 60 % |

Sin pesos son $72+48=120$ de 320: el 37.5 %. Con pesos:
:::anota
$$\frac{\n{1}{2.5\cdot72}+\n{2}{5\cdot48}}{1000}=\frac{420}{1000}=42\,\%$$
1 abajo | generales que dicen sí
2 abajo | cirujanos que dicen sí
:::
**Los cirujanos contestaron la mitad, así que cada uno pesa el doble.** El resultado sube 4.5 puntos.

**Un ajuste posible porque hay lista.** De cada invitado se sabe la especialidad, la edad y la región, aunque no conteste. Con esos datos se revisa quién falta antes de pesar.

## Problemas
### Porcentaje con pesos
Se invitó a 500 pediatras y a 500 cirujanos. Contestó el 50 % de los pediatras y el 25 % de los cirujanos. Dicen que sí el 20 % de los pediatras y el 50 % de los cirujanos. ¿Qué porcentaje se informa?
:::respuesta 35
Correcto. Se invitó a igual número, así que cada especialidad vale la mitad.
:::
:::si 30
Ese es el resultado sin pesos: hay 250 pediatras y 125 cirujanos.
:::
:::si 70
Sumaste los porcentajes. Falta el tamaño de cada grupo, que es la mitad.
:::
:::pista
$0.5\cdot20+0.5\cdot50$.
:::
:::solución
$$10+25=35\,\%$$
:::
### Peso de cada respuesta
Se invitó a 400 enfermeras de una región y contestaron 80. ¿Cuánto pesa cada respuesta?
:::respuesta 5
Correcto. Cada una representa a cinco enfermeras.
:::
:::si 0.2
Esa es la tasa de respuesta. El peso es al revés.
:::
:::si 320
Esas son las que no contestaron.
:::
:::pista
$400/80$.
:::
:::solución
$$\frac{400}{80}=5$$
:::
### Enlace en el grupo de WhatsApp
Un gremio quiere saber cuántos docentes piensan dejar la profesión. Propone compartir el enlace en sus grupos de WhatsApp. Tiene la lista de afiliados con teléfono. ¿Qué conviene?
:::opciones
- Sortear a 600 de la lista, llamarlos e insistir con ellos :: Correcto. Se sabe quién no contestó, y se puede pesar.
- Compartir el enlace, porque llegarán miles de respuestas :: Contestarán más los que están molestos. No se sabrá cuántos vieron el enlace.
- Compartir el enlace y pesar por región :: Pesar por región no corrige que contesten los más molestos.
:::
:::pista
¿En cuál se sabe quién no contestó?
:::
:::solución
La primera. Con 600 bien seguidos se sabe más que con 5000 que se eligieron solos.
:::

## Cuándo no vale
- **Una especialidad con tres respuestas.** Cada una pesaría muchísimo. Se junta con otra parecida.
- **La lista tiene a quienes ya no ejercen.** Los jubilados y los que emigraron no son falta de respuesta. Se separan primero.
- **Pagar puede no estar permitido.** En el sector público hay reglas sobre lo que un trabajador recibe. Se consulta antes.
- **El colegio profesional pregunta sobre sí mismo.** Los afiliados molestos con él contestarán menos, o contestarán otra cosa.

## En R
```r
invitados <- c(600, 400); contestan <- c(240, 80); si <- c(72, 48)
peso <- invitados / contestan
c(sin = 100 * sum(si) / sum(contestan), con = 100 * sum(peso * si) / sum(peso * contestan))      # 37.5 42.0
c(0.5 * 20 + 0.5 * 50, 400 / 80)                                                                 # 35 5
```

## Para el informe
:::anota
"Se invitó a {1:1000 médicos sorteados del padrón} y contestaron 320. {2:La respuesta fue de 40 % en medicina general y 20 % en cirugía}. {3:Los resultados pesan cada especialidad según el padrón}."
1 arriba | de qué lista
2 abajo | la respuesta de cada grupo
3 abajo | cómo se corrigió
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4404667" target="_blank" rel="noreferrer">Cunningham y otros, encuesta por internet a especialistas</a>, abierto. La respuesta por especialidad y el dato de los cheques.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5045523" target="_blank" rel="noreferrer">Cook y otros, incentivos y recordatorios a médicos</a>, abierto. Un experimento donde un libro de regalo casi no cambió nada.
- <a href="https://www.nature.com/articles/bjc201228" target="_blank" rel="noreferrer">Martins y otros, encuestas a oncólogos</a>, abierto. Las llamadas del investigador.
