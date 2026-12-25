---
en: what works to improve learning, learning-adjusted years of schooling
alias: [qué funciona en educación, aprendizaje escolar, LAYS, años de escolaridad ajustados por aprendizaje, enseñanza según el nivel, teaching at the right level, pedagogía estructurada, acompañamiento pedagógico, mejora de los aprendizajes]
preguntas: ["¿Qué programas mejoran lo que aprenden los alumnos?", "¿Dar tabletas o uniformes sube las notas?", "¿Cuántos años de escuela vale una mejora en una prueba?"]
respuesta: "Sirve más cambiar cómo se enseña que entregar cosas. Los efectos se comparan en años de escuela por cada monto gastado."
formula: |
  $$\text{años por cada 100}=\frac{\n{1}{\text{efecto}/0.8}}{\n{2}{\text{costo}}}\cdot100$$
  1 arriba | la mejora, en años de escuela
  2 abajo | lo que cuesta por alumno
  lee | se divide el efecto entre 0.8 para tenerlo en años de escuela, y después entre el costo por alumno.
figura: funciona-aprendizaje
confunde:
  - [costo-efectividad, "Es la misma división. Aquí el resultado se expresa en años de escuela, para poder comparar programas que usaron pruebas distintas."]
  - [resultado-sustituto, "**\"Si los niños van más a la escuela, aprenden más.\"** Es falso. En la revisión que se cita aquí, las transferencias subieron la asistencia y su efecto mediano en el aprendizaje fue cero. Hay que medir las dos cosas."]
---
## La idea
Un ministerio pregunta en qué gastar para que los alumnos aprendan más. Hay cientos de evaluaciones, cada una con su prueba y su moneda. Para compararlas se llevan a una misma unidad: **años de escuela de buena calidad**.

La referencia es que en un sistema que enseña bien, un alumno avanza cerca de 0.8 [[tamano-efecto|desviaciones estándar]] en un año. Un programa que sube 0.2 equivale a $0.2/0.8=0.25$, un cuarto de año.

**Lo que encontró una revisión** de más de 200 evaluaciones en 52 países de ingresos bajos y medios:

| Tipo de programa | Lo que se vio |
|:--|:--|
| Enseñar según lo que el niño sabe, no según su grado | De lo que más rinde por cada dólar |
| Guías de clase, materiales y visitas de apoyo, todo junto | De lo que más rinde por cada dólar |
| Contar a las familias cuánto se gana con más estudio | Muy barato, y cambia mucho de un lugar a otro |
| Becas por mérito | Efecto grande y costo alto |
| Transferencias de dinero | Suben la asistencia. En aprendizaje, efecto mediano cero |
| Solo entregar materiales, tabletas o uniformes | Efecto mediano cero |
| Capacitación docente general, sin seguimiento en el aula | Efecto mediano cero |

Más de la mitad de los programas revisados no mejoró el aprendizaje.

## Un ejemplo resuelto
Dos programas con cifras inventadas. El primero cuesta 10 dólares por alumno y sube 0.2 desviaciones. El segundo cuesta 150 y sube 0.4.
:::anota
$$\frac{\n{1}{0.2/0.8}}{\n{2}{10}}\cdot100=\n{3}{2.5}$$
1 arriba | un cuarto de año
2 abajo | dólares por alumno
3 arriba | años de escuela por cada 100 dólares
:::
El segundo da $0.5/150\cdot100=0.33$. Logra el doble por alumno y rinde siete veces menos por dólar. Con poco dinero y muchos alumnos conviene el primero. Si hay que recuperar a un grupo chico muy atrasado, puede convenir el segundo.

### Dos programas del Perú
- **Acompañamiento pedagógico** en escuelas rurales. Con 3797 escuelas sorteadas, visitar a los docentes en su aula subió matemática 0.11 desviaciones y lectura 0.08 al primer año. A los tres años fueron 0.11 y 0.10. Una razón de que no crezca más es que los docentes cambian de escuela.
- **Expande tu mente**, una sesión de tutoría de 90 minutos sobre cómo la inteligencia se desarrolla, en 800 colegios. El informe del ministerio da 0.055 desviaciones en matemática, por 65 céntimos por alumno. En lectura no se vio efecto, y en Lima tampoco.

## Problemas
### Años por cada 100 soles
Un programa cuesta 40 soles por alumno y sube 0.16 desviaciones. ¿Cuántos años de escuela da por cada 100 soles?
:::respuesta 0.5
Correcto: medio año por cada 100 soles.
:::
:::si 0.4
Dividiste el efecto entre el costo. Falta pasarlo a años con 0.8.
:::
:::si 0.32
Multiplicaste por 0.8. Hay que dividir.
:::
:::si 0.2
Ese es el efecto por alumno, en años. Falta el costo.
:::
:::pista
Primero $0.16/0.8$. Después divide entre el costo y multiplica por 100.
:::
:::solución
$0.16/0.8=0.2$ años por alumno. $0.2/40\cdot100=0.5$.
:::
### Tabletas para todos
Una región repartió tabletas y no cambió nada más en las clases. ¿Qué cabe esperar en las pruebas?
:::opciones
- Poco o nada, salvo que cambie cómo se usan en clase :: Correcto. Entregar insumos por sí solo casi nunca mejoró el aprendizaje en los estudios revisados.
- Una mejora parecida a la de una buena capacitación :: La capacitación general tampoco mostró mejoras. Lo que funcionó cambia la clase.
- Una mejora grande en matemática y ninguna en lectura :: No hay nada en el programa que explique esa diferencia.
:::
:::pista
¿Qué hace distinto el docente al día siguiente?
:::
:::solución
La primera.
:::
### El programa casi gratis
Un mensaje cuesta 0.5 soles por alumno y sube 0.02 desviaciones. El informe dice que rinde 5 años de escuela por cada 100 soles. ¿Cómo se lee?
:::opciones
- Conviene hacerlo, y no reemplaza a un programa que cambie las clases :: Correcto. La razón es enorme porque el costo es casi cero. Cada alumno gana $0.02/0.8=0.025$ años, menos de dos semanas de clase.
- Con 100 soles por alumno se ganarían 5 años :: El mensaje se manda una vez. Repetirlo 200 veces no multiplica el efecto.
- Es el mejor programa y basta con ese :: Rinde mucho por sol y logra muy poco por alumno.
:::
:::pista
¿Cuánto gana cada alumno?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El efecto mediano cero no es un cero para todos.** Dentro de cada tipo hay programas que sí sirvieron.
- **Las 0.8 desviaciones por año son un acuerdo.** Sirven para comparar programas, no para prometer años a un alumno.
- **Los costos vienen de otros países y otros años.** Se rehacen con precios locales.
- **Lo que rindió en un piloto suele rendir menos** cuando [[escala|lo aplica el Estado]].

## Para el informe
:::anota
"De las opciones revisadas, {1:las que cambian la clase tienen el mejor respaldo}: enseñar por nivel y acompañar al docente. {2:Repartir equipos sin nada más no mostró mejoras}. En escuelas rurales del Perú, el acompañamiento subió matemática {3:0.11 desviaciones, algo más de una décima de año}."
1 arriba | qué se recomienda y por qué
2 abajo | qué no se recomienda
3 abajo | el dato más cercano al lugar
:::

## Dónde leerlo
- Angrist y otros, 2023, <a href="https://www.bsg.ox.ac.uk/sites/default/files/2023-12/BSG-WP-2023-057%20How%20to%20Improve%20Education%20Outcomes%20Most%20Efficiently.pdf" target="_blank" rel="noreferrer">How to improve education outcomes most efficiently?</a>, en inglés. Es la revisión de la tabla.
- <a href="https://econpapers.repec.org/RePEc:wly:quante:v:16:y:2025:i:1:p:185-233" target="_blank" rel="noreferrer">Can teaching be taught?</a>, 2025, en inglés, sobre el acompañamiento en el Perú rural. Se leyó el resumen.
- MineduLAB, <a href="https://www.minedu.gob.pe/minedulab/pdf/n-02-pb-expande-tu-mente-2015-final-2019.pdf" target="_blank" rel="noreferrer">Expande tu mente</a>, y el <a href="https://www.grade.org.pe/wp-content/uploads/ddt83.pdf" target="_blank" rel="noreferrer">documento de GRADE</a>, con el detalle por región.
