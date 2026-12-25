---
en: what works, urban transit
simbolos: ["q", "w"]
alias: [Metropolitano, Línea 1, bus rápido, tren eléctrico, transporte público, BRT, bus rapid transit]
preguntas: ["¿El Metropolitano mejoró el empleo?", "¿El ingreso sube porque pagan más o porque trabajan más personas?"]
respuesta: "Cerca del Metropolitano y de la Línea 1, más mujeres trabajaron: 10 puntos más después de cinco años. No ganaban más por hora quienes ya trabajaban."
formula: |
  $$\text{ingreso promedio}=\n{1}{q}\cdot\n{2}{w}$$
  1 arriba | parte que trabaja
  2 abajo | ingreso de quien trabaja
  lee | el ingreso promedio de todas es la parte que trabaja, por lo que gana quien trabaja.
figura: politica-bus
confunde:
  - [cambio-composicion, "**\"Subió el ingreso promedio, así que los empleos pagan mejor.\"** Es falso. También sube si más personas empiezan a trabajar con el mismo sueldo."]
  - [did, "Es el método: cerca y lejos, antes y después."]
---
## La idea
Una línea de bus rápido acerca la casa al trabajo. **Eso puede subir los sueldos o puede hacer que trabaje quien antes no podía.** Son cosas distintas y se miden por separado.

Un estudio comparó a personas que viven a menos de 1 kilómetro del Metropolitano o de la Línea 1 con otras que viven entre 2 y 5. Usó encuestas de hogares de 2007 a 2017:

| Mujeres que viven cerca | Más empleo |
|:--|--:|
| 2010 y 2011 | 5 puntos |
| 2012 a 2014 | 8 puntos |
| 2015 a 2017 | 10 puntos |

- El ingreso por hora promedio de las mujeres subió entre 12 y 23 %. **Casi todo venía de las que empezaron a trabajar.**
- En hombres no se vio más empleo.
- No aumentó el empleo formal, y muchas entraron a trabajos de baja paga.

**Por qué se dejó fuera a quien vive entre 1 y 2 kilómetros.** Quizá también usa el bus. Ponerlo en cualquiera de los dos grupos ensucia la comparación.

En la cuenta, $q$ es la parte que trabaja y $w$ lo que gana quien trabaja.

## Un ejemplo resuelto
Antes trabajaba el 60 % de las mujeres de una zona, con 1200 soles al mes. Después trabaja el 70 %, con el mismo sueldo. Son cifras inventadas.
:::anota
$$\n{1}{0.70}\cdot\n{2}{1200}=\n{3}{840}$$
1 arriba | trabajan siete de cada diez
2 abajo | soles de quien trabaja
3 arriba | promedio de todas, antes 720
:::
El promedio pasó de 720 a 840, un 17 % más. **Nadie recibió un aumento.** Cambió cuántas trabajan.

El informe pone las dos cifras: empleo y sueldo de quien trabaja. El promedio solo no deja ver cuál se movió.

## Problemas
### Ingreso promedio
Trabaja el 55 % y quien trabaja gana 1400 soles. ¿Cuál es el ingreso promedio de todas las personas?
:::respuesta 770
Correcto.
:::
:::si 1400
Es el de quienes trabajan.
:::
:::si 2545.45
Dividiste. El promedio de todas es menor, no mayor.
:::
:::pista
El 45 % suma cero.
:::
:::solución
$0.55\cdot1400=770$.
:::
### Qué parte es por entrar
Antes trabajaba el 50 %, con 1000 soles. Ahora trabaja el 60 %, con 1100. El promedio pasó de 500 a 660. Con el sueldo de antes, ¿cuántos soles habría subido solo por las que empezaron a trabajar?
:::respuesta 100
Correcto. Los otros 60 vienen del sueldo.
:::
:::si 160
Es el cambio completo.
:::
:::si 60
Es la parte que viene del sueldo más alto.
:::
:::pista
Cambia el 50 por 60 y deja los 1000.
:::
:::solución
$0.60\cdot1000-0.50\cdot1000=100$.
:::
### A quién comparar
Para una nueva línea de tren piensan comparar a quienes viven a 900 metros con quienes viven a 1100. ¿Qué dices?
:::opciones
- Que los de 1100 también usarán el tren y conviene comparar más lejos :: Correcto. Si los dos lo usan, la diferencia sale chica.
- Que está bien, porque se parecen mucho :: Se parecen, y también en que los dos usan el tren.
- Que se use a toda la ciudad :: Quien vive muy lejos puede ser muy distinto. Hace falta un tramo intermedio.
:::
:::pista
¿Quién usa el tren?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si la gente se muda para estar cerca,** cambia quién vive ahí. El estudio lo revisó con los años de educación y no halló cambios.
- **No se sabe quién usó el bus.** Se compara por distancia.
- **Los dos sistemas van casi juntos** y se midieron como uno.

## Para el informe
:::anota
"Cerca de las estaciones {1:trabajan 10 puntos más de mujeres}. {2:El sueldo de quienes ya trabajaban no mejoró}, y {3:muchos empleos nuevos son de baja paga}."
1 arriba | el efecto principal
2 abajo | lo que el promedio esconde
3 abajo | la calidad
:::

## Dónde leerlo
- Martinez, Mitnik, Salgado, Scholl y Yañez-Pagans, <a href="https://docs.iza.org/dp12020.pdf" target="_blank" rel="noreferrer">estudio sobre el Metropolitano y la Línea 1</a>, en inglés.
