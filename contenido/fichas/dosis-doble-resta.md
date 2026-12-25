---
en: difference-in-differences with a continuous treatment
simbolos: ["Δ_d", "Δ_0"]
alias: [doble resta con dosis, tratamiento continuo, intensidad del programa, doble resta con intensidad, continuous treatment, treatment intensity, dose response]
preguntas: ["¿Qué hago si unos distritos recibieron más dinero que otros?", "¿Dar el doble tiene el doble de efecto?"]
respuesta: "Cada nivel de ayuda se compara con quienes no recibieron nada. Comparar a los que recibieron mucho con los que recibieron poco mezcla el efecto con sus diferencias."
formula: |
  $$\text{efecto de }d=\n{1}{\Delta_d}-\n{2}{\Delta_0}$$
  1 arriba | cambio con esa dosis
  2 abajo | cambio sin nada
  lee | el efecto de una dosis es lo que cambiaron quienes la recibieron, menos lo que cambiaron quienes no recibieron nada.
figura: dosis-doble-resta
confunde:
  - [did, "**\"Los que recibieron más mejoraron solo un poco más, así que dar más no sirve.\"** Es falso como conclusión segura. Quienes recibieron más pueden ser lugares donde todo cuesta más."]
  - [paralelas, "Ese supuesto pide que los grupos hubieran cambiado igual sin programa. Para comparar una dosis con otra hace falta uno más fuerte: que hubieran respondido igual a la misma dosis."]
---
## La idea
Una transferencia llegó a todos los distritos de una región menos a unos cuantos. Unos recibieron 10 soles por habitante y otros 20. No hay un grupo "con" y uno "sin": hay cantidades.

Se pueden hacer dos preguntas, y piden supuestos distintos:

| Pregunta | Se compara | Se supone que |
|:--|:--|:--|
| ¿Qué logró la dosis que recibieron? | Cada nivel con los que no recibieron | Sin dinero, habrían cambiado igual |
| ¿Qué agrega pasar de 10 a 20? | Un nivel con el otro | Además, con la misma dosis habrían respondido igual |

**La segunda es mucho más exigente.** El dinero no se repartió al azar. Si los que recibieron 20 son los más aislados, también es probable que cada sol rinda menos ahí.

**Qué hacer en un encargo:**

1. Dar el efecto de cada nivel frente a cero.
1. Dar un promedio de todos los que recibieron algo.
1. Decir algo sobre "dar más" solo si se puede defender que los niveles se parecen.

Aquí $\Delta_d$ es el cambio de quienes recibieron la dosis $d$, y $\Delta_0$ el de quienes no recibieron.

## Un ejemplo resuelto
Cambio en la matrícula, en puntos, con datos inventados:

| Dosis | Distritos | Cambio |
|:--|--:|--:|
| 0 soles | 30 | 2 |
| 10 soles | 40 | 5 |
| 20 soles | 20 | 6 |

:::anota
$$\n{1}{5-2}=3\qquad\n{2}{6-2}=4$$
1 arriba | efecto de 10 soles, donde se dieron
2 abajo | efecto de 20 soles, donde se dieron
:::
Parece que los segundos 10 soles agregan 1 punto. **No es seguro.** Si en los distritos de 20 los primeros 10 soles lograran solo 2 puntos, los segundos habrían logrado otros 2, y dar más rendiría igual. Los datos no distinguen un caso del otro.

El promedio entre los 60 distritos que recibieron algo es $(40\cdot3+20\cdot4)/60=3.33$ puntos.

**Un caso real.** Un cambio en los pagos a hospitales de Estados Unidos afectó más a los que atendían a más jubilados. Al rehacer el análisis con cuidado, el efecto promedio fue cerca de 50 % mayor que el que daba una regresión con la dosis. Y si se quitaban los hospitales sin dosis, la regresión bajaba 78 %. Una sola recta para todas las dosis depende mucho de detalles que nadie eligió a propósito.

## Problemas
### Efecto de una dosis
En las escuelas sin horas extra el puntaje subió 1.5. En las que tuvieron 4 horas a la semana, 6. ¿Cuál es el efecto de esas 4 horas?
:::respuesta 4.5
Correcto.
:::
:::si 6
Incluye lo que subieron todas.
:::
:::si 7.5
Se resta el cambio de las que no tuvieron horas.
:::
:::pista
$\Delta_d-\Delta_0$.
:::
:::solución
$6-1.5=4.5$.
:::
### Promedio de quienes recibieron
En 40 comunidades con poca ayuda el efecto fue de 3 puntos, y en 10 con mucha, de 8. ¿Cuál es el efecto promedio entre las que recibieron ayuda?
:::respuesta 4
Correcto. Pesa más el grupo más numeroso.
:::
:::si 5.5
Promediaste los dos números como si hubiera igual cantidad de comunidades.
:::
:::si 11
Los sumaste.
:::
:::pista
$(40\cdot3+10\cdot8)/50$.
:::
:::solución
$200/50=4$.
:::
### Conclusión defendible
Los distritos con 20 soles mejoraron 1 punto más que los de 10. ¿Qué se puede escribir?
:::opciones
- "Donde se dieron 20 soles hubo 1 punto más de mejora. No sabemos si se debe al dinero o a que son distritos distintos" :: Correcto. Dice lo que se vio y lo que falta saber.
- "Duplicar la ayuda agrega 1 punto" :: Supone que los distritos de 10 habrían respondido igual que los de 20.
- "Conviene dar solo 10" :: Es una decisión apoyada en una comparación que no lo prueba.
:::
:::pista
¿Quién decidió qué distrito recibía 20?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si nadie quedó en cero.** Entonces se compara con la dosis más baja, y el efecto es "de más", no total.
- **Si la dosis se eligió según cómo iba el distrito,** ni la primera pregunta queda bien respondida.
- **Si las dosis son muchas y casi todas distintas,** se agrupan en tramos o se usa un método que dibuja la curva. Hay un paquete de R para eso, `contdid`.

## Para el informe
:::anota
"Donde se transfirieron 10 soles por habitante la matrícula subió {1:3 puntos}, y donde se transfirieron 20, {2:4 puntos}. {3:Esto no prueba que duplicar el monto agregue solo un punto}: los distritos eran distintos."
1 arriba | frente a los que no recibieron
2 abajo | también frente a cero
3 abajo | la lectura que hay que evitar
:::

## Dónde leerlo
- Callaway, Goodman-Bacon y Sant'Anna, <a href="https://arxiv.org/html/2107.02637v8" target="_blank" rel="noreferrer">Difference-in-Differences with a Continuous Treatment</a>, en inglés. Explica las dos preguntas, por qué falla la regresión con la dosis y rehace el caso de los hospitales.
