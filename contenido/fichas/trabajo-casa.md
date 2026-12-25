---
en: working from home experiment
simbolos: ["T", "R"]
alias: [teletrabajo, trabajo remoto, working from home, home office, trabajo híbrido, experimento de Ctrip]
preguntas: ["¿Se rinde más o menos trabajando desde casa?", "¿Cómo evalúo una política de personal?"]
respuesta: "En un centro de llamadas chino se sorteó quién trabajaba desde casa. Quienes lo hicieron rindieron 13 % más. Eran voluntarios, con un trabajo que se cuenta llamada por llamada."
formula: |
  $$\text{efecto}=\n{1}{T}+\n{2}{R}$$
  1 abajo | por trabajar más minutos
  2 arriba | por hacer más en cada minuto
  lee | el efecto es la parte del tiempo más la parte del ritmo.
figura: trabajo-casa
confunde:
  - [sesgo-seleccion, "**\"Los que trabajan desde casa rinden más, así que funciona.\"** Es falso si ellos eligieron. Quizá se les permitió por ser buenos. Hace falta un sorteo."]
---
## La idea
Una agencia de viajes con 16 000 empleados quería ahorrar en oficinas y temía que en casa se trabajara menos. En lugar de discutir, **pidió voluntarios y sorteó** quién se iba a su casa nueve meses y quién seguía en la oficina.

En casa se hizo 13 % más. El registro permitía separar de dónde salía:

- $T$ | **tiempo** | 9 puntos, por menos pausas y menos días de enfermedad |
- $R$ | **ritmo** | 4 puntos, por más llamadas en cada minuto, con menos ruido |

También renunciaron menos. Pero, con igual rendimiento, los ascendieron menos: **quien no está a la vista se recuerda menos.**

Al terminar dejaron elegir a todos. Más de la mitad cambió de opinión.

## Un ejemplo resuelto
Con las cifras del estudio:
:::anota
$$\n{1}{9}+\n{2}{4}=13$$
1 abajo | puntos por más minutos
2 arriba | puntos por más llamadas por minuto
:::
Después de dejar elegir, la ganancia subió a 22 %. El trabajo en casa no se volvió mejor. **Se quedaron en casa aquellos a quienes les funcionaba** y volvieron los demás.

Las dos cifras responden preguntas distintas. 13 % es el efecto en un voluntario cualquiera. 22 % es lo que se gana si cada uno sabe elegir.

## Problemas
### Más minutos y más ritmo
En otra empresa, el personal en casa trabaja 10 % más minutos y hace 5 % más en cada minuto. ¿Cuánto más produce, en porcentaje?
:::respuesta 15.5
Correcto.
:::
:::si 15
Sumaste. El ritmo mayor se aplica también a los minutos de más.
:::
:::pista
1.10 por 1.05.
:::
:::solución
$1.10\cdot1.05=1.155$. Con porcentajes chicos, sumar casi da lo mismo.
:::
### Toda la empresa
En una empresa, la mitad del personal quiere trabajar desde casa y ahí rinde 13 % más. La otra mitad se queda en la oficina. ¿Cuánto sube la producción total, en porcentaje?
:::respuesta 6.5
Correcto.
:::
:::si 13
Es el efecto en quienes van a casa. La otra mitad no cambia.
:::
:::pista
La mitad del personal no cambia.
:::
:::solución
$0.5\cdot13=6.5$.
:::
### Llevarlo a una consultora
Una consultora quiere citar ese 13 % para sus analistas. ¿Qué se le dice?
:::opciones
- Que era atención de llamadas, y su trabajo es otro :: Correcto. Allí nadie necesitaba conversar con el de al lado para terminar una llamada.
- Que esperen 13 % :: El efecto depende del trabajo, del jefe y de la casa.
- Que en China es distinto y no sirve de nada :: Sirve: muestra cómo probarlo y qué vigilar, como los ascensos.
:::
:::pista
¿Qué tan parecido es el trabajo?
:::
:::solución
La primera. Puede hacer su propia prueba, por turnos y con equipos completos: [[otro-lugar|validez externa]].
:::

## Cuándo no vale
- **Trabajo que se hace en equipo.** Sortear personas no muestra lo que se pierde al no coincidir. Ahí se sortean equipos.
- **Quienes no se ofrecieron.** De ellos el experimento no dice nada.
- **Nueve meses.** Lo que pasa con el aprendizaje de los nuevos en tres años no se ve.

## Para el informe
:::anota
"En un experimento con {1:voluntarios de un centro de llamadas}, trabajar desde casa subió la producción 13 %. {2:No hay un resultado igual para trabajo en equipo}."
1 arriba | con quiénes
2 abajo | hasta dónde llega
:::

## Dónde leerlo
- Bloom, Liang, Roberts y Ying (2013), <a href="https://www.nber.org/papers/w18871" target="_blank" rel="noreferrer">Does Working from Home Work?</a>, en inglés. El experimento. Se leyó el resumen.
