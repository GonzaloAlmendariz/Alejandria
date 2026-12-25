---
orden: 34
titulo: Un encargo de principio a fin
preguntas: ["¿Cómo se hace una consultoría de evaluación completa?", "¿Me muestras un ejemplo completo de evaluación de impacto?", "¿En qué orden se hacen las cosas en un estudio?"]
---
Una fundación llama: "Queremos demostrar el impacto de nuestras tutorías de matemática". Este caso inventado sigue el encargo desde esa llamada hasta el informe. Cada decisión lleva a la ficha que la explica.

## Pedido y pregunta
La primera reunión no trata de métodos. Se pregunta qué decidirán con el resultado. La fundación atiende 40 escuelas y quiere pasar a 200. La pregunta pasa a ser: **¿las tutorías suben la nota lo suficiente para pagar 200 escuelas?**

Se deja escrito también qué no se responderá: si sirven en secundaria o si los padres están contentos. Con eso se corrigen los [[terminos-referencia|términos de referencia]] antes de firmar.

Con el equipo se dibuja la [[teoria-cambio|teoría del cambio]]. La flecha más débil es la asistencia: la tutoría es después de clases.

## Diseño
Para el próximo año hay 80 escuelas que piden entrar y dinero para 40. Un [[sorteo|sorteo]] es la forma más justa de repartir los cupos y da un grupo de comparación. Las otras 40 entran al año siguiente: [[por-fases|entrada por fases]].

**¿Alcanza con 80 escuelas?** Se toman 25 alumnos en cada una. Los alumnos de una escuela se parecen: la [[icc|correlación intraclase]] es 0.20. El menor efecto que se vería casi siempre es:

$$2.8\sqrt{\frac{2\,(0.20+0.80/25)}{40}}=0.30$$

El 2.8 viene de pedir 80 % de probabilidad de detectarlo, con la regla usual de 5 %. El 40 son las escuelas de cada grupo y el 25, los alumnos por escuela.

Los programas parecidos suben cerca de 0.20. Con 0.30 no se vería. Una prueba al inicio, que explica la mitad de la variación, lo baja a **0.21**. Se incluye esa prueba: [[ancova|ajuste por la medición inicial]]. Sigue justo, y la propuesta lo dice.

Antes de ver los datos se escribe cuál es el resultado principal y cómo se analizará: [[plan-analisis|plan de análisis previo]].

## Campo
Se toma la prueba a 2000 alumnos en marzo, antes del sorteo, y otra vez en noviembre. Tres cosas se vigilan durante el año:

- **Que nadie cambie de grupo.** Dos escuelas sin cupo contrataron tutores por su cuenta. Se quedan en su grupo: [[ofrecido|efecto de ofrecer y de recibir]].
- **La asistencia.** En promedio, los alumnos van al 55 % de las sesiones.
- **Las pérdidas.** En noviembre faltan 9 % con tutoría y 8 % sin ella. Son pocas y parejas: [[perdidos|casos perdidos]].

## Resultado
La nota sube **0.18 desviaciones, con un intervalo de 0.04 a 0.32**. Es menor que lo anunciado por la fundación y el intervalo no incluye cero.

Cada alumno cuesta 240 soles al año. Son 0.075 desviaciones por cada 100 soles. Otra opción que la fundación ya tiene, unas guías para el docente, rinde 0.05: [[costo-efectividad|costo-efectividad]]. Con el extremo bajo del intervalo, la tutoría rinde 0.017 y pierde.

**No se dice** que con asistencia completa el efecto sería el doble. Quienes van siempre son distintos de quienes faltan.

## Informe y decisión
El informe abre con la respuesta a la pregunta de la primera reunión, en una página: [[resumen-ejecutivo|resumen ejecutivo]]. Recomienda no pasar a 200 de golpe. Propone 100 escuelas, con la tutoría dentro del horario en la mitad de ellas, elegidas por sorteo. Así se paga la siguiente respuesta con la misma ampliación.

Se entregan la base sin nombres, el código y la lista de lo que no salió como se planeó. Seis meses después se llama para saber [[seguimiento-recomendaciones|qué se hizo]].

:::copia
Las tutorías subieron la nota de matemática 0.18 desviaciones en un año (intervalo de 95 %: 0.04 a 0.32), frente a escuelas elegidas por el mismo sorteo. Cada alumno costó 240 soles. El resultado vale para escuelas que pidieron entrar. Los alumnos fueron al 55 % de las sesiones, y ahí está la principal oportunidad de mejora. Recomendamos ampliar a 100 escuelas y probar la tutoría dentro del horario.
:::
