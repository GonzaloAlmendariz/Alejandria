---
en: net attendance rate, out-of-school rate, age adjustment
simbolos: []
alias: [tasa neta de asistencia, niños fuera de la escuela, asistencia escolar, no van al colegio, out-of-school rate]
preguntas: ["¿Qué parte de los niños no va a la escuela?", "¿Qué edad uso si la encuesta fue en octubre?"]
respuesta: "La tasa de asistencia es la parte de los niños en edad de un nivel que va a la escuela. Se usa la edad que tenían al empezar las clases."
formula: |
  $$f=1-\frac{\n{1}{A}}{\n{2}{N}}$$
  1 arriba | van a la escuela, en cualquier grado
  2 abajo | todos los de esa edad, al empezar el año
  lee | la parte fuera de la escuela es uno menos los que asisten entre todos los de esa edad.
figura: asistencia-escolar
confunde:
  - [cobertura-registro, "**\"Hay 105 % de matrícula, así que todos van.\"** Es falso: una tasa bruta cuenta también a repetidores y a mayores. La otra ficha revisa quién falta en una lista. Esta cuenta a los niños de una edad."]
---
## La idea
Tres tasas suenan parecidas y contestan cosas distintas:

| Tasa | Arriba | Abajo |
|:--|:--|:--|
| Bruta | Todos los que van a primaria, de cualquier edad | Niños en edad de primaria |
| Neta | Los de esa edad que van a primaria | Niños en edad de primaria |
| Neta total | Los de esa edad que van a cualquier nivel | Niños en edad de primaria |

**La bruta puede pasar de 100 %.** Sirve para saber cuántas aulas hacen falta. Para saber quién está fuera se usa la neta total: un niño de once años que ya está en secundaria no está fuera.

**La trampa de la edad.** A un nivel se entra según la edad al empezar las clases. La encuesta anota la edad del día de la visita. Un niño que cumplió seis en agosto no podía empezar en marzo, y en octubre aparece como un niño de seis que no va.

**Cómo se corrige:**

1. Si se tiene la fecha de nacimiento, se calcula la edad al empezar el año.
2. Si solo se tiene la edad y la encuesta se hizo seis meses o más después del inicio, el Instituto de Estadística de la UNESCO resta un año a todos.
3. Si pasaron cinco meses o menos, se usa la edad tal cual.

## Un ejemplo resuelto
Son datos inventados. Las clases empezaron en marzo y la encuesta fue en octubre. Entre 1000 niños que ese día tenían de 6 a 11 años, 90 no van: 9 %.

Al mirar las fechas, 45 de esos 90 tenían cinco años en marzo. Salen. Y entran 48 que ya cumplieron doce y en marzo tenían once: de ellos, 2 no van.
:::anota
$$\frac{90-\n{1}{45}+2}{1000-45+\n{2}{48}}=\frac{47}{1003}=4.7\,\%$$
1 arriba | en marzo no les tocaba
2 abajo | en marzo sí les tocaba
:::
**La mitad de los niños "fuera de la escuela" no estaba fuera de nada.** Una política pensada para el 9 % buscaría a niños que no existen.

## Problemas
### Parte fuera de la escuela
De 1200 niños en edad de primaria, 1060 van a primaria y 44 ya van a secundaria. ¿Qué porcentaje está fuera de la escuela?
:::respuesta 8
Correcto. Son 96 niños.
:::
:::si 11.7
Contaste como fuera a los que ya van a secundaria.
:::
:::si 92
Ese es el porcentaje que asiste.
:::
:::pista
Asisten $1060+44$.
:::
:::solución
$$1-\frac{1104}{1200}=8\,\%$$
:::
### Edad en marzo
De 800 niños de 6 a 11 años, 72 no van. De esos 72, 40 tenían cinco años cuando empezaron las clases. Quítalos de arriba y de abajo. ¿Qué porcentaje queda fuera? Usa un decimal.
:::respuesta 4.2
Correcto.
:::
:::si 9
Falta quitar a los que tenían cinco.
:::
:::si 4
Los quitaste solo de arriba. Tampoco van abajo.
:::
:::pista
32 de 760.
:::
:::solución
$$\frac{72-40}{800-40}=4.2\,\%$$
:::
### Matrícula de 108 %
Un distrito informa 108 % de matrícula en primaria y concluye que no hay niños fuera. ¿Es correcto?
:::opciones
- No: una tasa bruta suma a los mayores y puede esconder a los que faltan :: Correcto. Hace falta la neta total.
- Sí, y además sobran :: Los que pasan de 100 son repetidores o entraron tarde.
- No: el número está mal calculado :: Puede estar bien. Una tasa bruta pasa de 100.
:::
:::pista
¿Quiénes están arriba?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Se pregunta por la matrícula y no por la asistencia.** Un niño matriculado puede no ir nunca. Se pregunta si fue en un período concreto.
- **La encuesta cae en vacaciones.** Se pregunta por el año que terminó, y se dice.
- **Los niños no viven en un hogar.** Los que están en la calle o internados no salen en una encuesta de hogares.
- **Se quiere saber si aprenden.** Ir no es aprender.

## En R
```r
fuera <- function(asisten, todos) 100 * (1 - asisten / todos)
c(fuera(1104, 1200), 100 * 47 / 1003, 100 * 32 / 760)     # 8.0 4.7 4.2
nacio <- as.Date(c("2019-08-20", "2018-11-02")); inicio <- as.Date("2025-03-10"); visita <- as.Date("2025-10-15")
anios <- function(a, b) as.integer(format(b, "%Y")) - as.integer(format(a, "%Y")) - (format(b, "%m%d") < format(a, "%m%d"))
rbind(el_dia = anios(nacio, visita), al_empezar = anios(nacio, inicio))   # 6 6; 5 6
```

## Para el informe
:::anota
"El {1:4.7 % de los niños en edad de primaria} no asistía a ningún nivel. {2:Se usó la edad cumplida al empezar las clases}. {3:Con la edad del día de la encuesta habría salido 9 %}."
1 arriba | cualquier nivel cuenta como asistir
2 abajo | la edad que importa
3 abajo | cuánto pesaba el error
:::

## Dónde leerlo
- <a href="https://uis.unesco.org/sites/default/files/opri/en/Total_Net_attendance_rate_final.pdf" target="_blank" rel="noreferrer">Tasa neta total de asistencia, UNESCO</a>, abierta y en inglés. La fórmula y la regla de los seis meses.
- <a href="https://dhsprogram.com/data/Guide-to-DHS-Statistics/School_Attendance_Ratios.htm" target="_blank" rel="noreferrer">Guía de estadísticas DHS, asistencia escolar</a>, abierta y en inglés. Cómo calcula la edad al empezar el año.
