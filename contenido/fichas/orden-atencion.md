---
en: shortest processing time, scheduling
simbolos: ["p_i", "w_i"]
alias: [orden de atención, primero lo más corto, shortest processing time, SPT, regla de Smith, programación de tareas, scheduling, prioridad de pendientes, cola de trabajos]
preguntas: ["¿En qué orden conviene atender los pendientes?", "¿Conviene empezar por lo más corto?"]
respuesta: "Empezar por lo más corto hace mínima la espera promedio. No acorta el trabajo total, y perjudica a quien trae algo largo."
formula: |
  $$\n{1}{p_1}\le\n{2}{p_2}\le\dots\le p_k$$
  1 abajo | el pendiente más corto va primero
  2 arriba | sigue el que le sigue en duración
  lee | se atiende de menor a mayor duración.
figura: orden-atencion
apuesta:
  p: "Hay cuatro trámites en una ventanilla: de 30, 5, 15 y 10 minutos. Si se cambia el orden, ¿a qué hora se termina con todos?"
  o: ["A la misma hora", "Antes, si se empieza por el corto", "Antes, si se empieza por el largo"]
  x: "El trabajo es el mismo. Lo que cambia es cuánto espera cada persona."
confunde:
  - [colas, "Allí la gente llega al azar y se pregunta cuánta espera habrá. Aquí ya están todos y se decide el orden."]
  - [ruta-critica, "Allí unas tareas dependen de otras. Aquí ninguna espera a otra, salvo por el turno."]
---
## Notación
Una ventanilla inventada tiene cuatro trámites pendientes. Llegaron en este orden: 30, 5, 15 y 10 minutos.

- $p_i$ | **Duración del pendiente $i$,** en minutos. | $30$
- $C_i$ | **Hora en que termina el pendiente $i$,** contada desde el inicio. |
- $w_i$ | **Peso del pendiente $i$:** cuánto importa cada minuto que espera. |
- $k$ | **Cantidad de pendientes.** | $4$

## Definición y supuestos
Cada pendiente termina cuando acaban los anteriores y el suyo:
:::anota
$$C_3=\n{1}{p_1+p_2}+\n{2}{p_3}$$
1 abajo | lo que esperó
2 arriba | su propia atención
:::

1. Una sola persona atiende, de a uno.
1. Todos los pendientes ya están y se sabe cuánto demora cada uno.
1. No se interrumpe lo que se empezó.
1. Cambiar de uno a otro no toma tiempo.

## Teorema
### a. El final no cambia
Todos los órdenes terminan a la misma hora: $p_1+\dots+p_k$.
### b. Lo corto primero hace mínimo el promedio
Atender de menor a mayor duración da el menor promedio de $C_i$.
### c. Con pesos, manda el peso por minuto
La menor suma de $w_iC_i$ se logra atendiendo de mayor a menor $w_i/p_i$.

## Demostración
**El plan.** Se toman dos pendientes vecinos y se intercambian. Los demás no se enteran, así que basta con ver qué pasa con esos dos.

### 1. El final
El último termina cuando se hizo todo. La suma de las duraciones no depende del orden. **Queda probado (a).**
:::cuenta Los cuatro trámites
$30+5+15+10=60$ minutos en cualquier orden.
:::
### 2. Un intercambio
Dos vecinos duran $p$ y $q$, con $p>q$, y el largo va primero. Los que están antes no cambian. Los que están después empiezan a la misma hora, porque la suma $p+q$ es igual. Si el primero de los dos empieza a la hora $s$:
:::anota
$$\n{1}{(s+q)+(s+q+p)}-\n{2}{\left[(s+p)+(s+p+q)\right]}=q-p$$
1 abajo | con el corto primero
2 arriba | con el largo primero
:::
Es negativo: la suma baja. Mientras haya un largo justo antes de un corto, se puede mejorar. Solo se deja de poder cuando están de menor a mayor. **Queda probado (b).**
:::cuenta El primer cambio
Pasar el de 5 delante del de 30 baja la suma en 25 minutos. El de 30 termina 5 minutos después y el de 5, 30 minutos antes.
:::
### 3. Con pesos
El primero tiene peso $u$ y el segundo, $w$. Al intercambiarlos, el primero termina $q$ minutos después y el segundo, $p$ minutos antes:
:::anota
$$\n{1}{u\,q}-\n{2}{w\,p}$$
1 abajo | lo que pierde el que retrocede
2 arriba | lo que gana el que avanza
:::
Conviene si $wp>uq$. Al dividir entre $pq$ queda $w/q>u/p$: avanza el que tiene más peso por minuto. **Queda probado (c).**
:::cuenta Uno urgente y largo
Un trámite de 30 minutos con peso 6 tiene 0.2 por minuto. Otro de 10 con peso 1 tiene 0.1. Va primero el de 30.
:::

## Un ejemplo resuelto
| Orden | Terminan en el minuto | Promedio |
|:--|:--|--:|
| Como llegaron: 30, 5, 15, 10 | 30, 35, 50, 60 | 43.75 |
| **Lo corto primero:** 5, 10, 15, 30 | 5, 15, 30, 60 | **27.5** |

:::anota
$$\frac{\n{1}{5+15+30+60}}{\n{2}{4}}=27.5$$
1 arriba | hora en que termina cada uno
2 abajo | trámites
:::
**El promedio baja 37 % sin trabajar un minuto menos.** Pero el que llegó primero pasa de esperar nada a esperar 30 minutos. Por eso muchas oficinas ponen una ventanilla para trámites cortos, en vez de cambiar el orden de la cola.

## Problemas
### Tres informes
Hay tres informes pendientes que toman 20, 5 y 10 días. Se hacen de a uno. ¿Cuál es el menor promedio posible de días hasta entregar cada uno?
:::respuesta 18.33 0.01 días
Correcto.
:::
:::si 26.67
Ese es el promedio si se hacen en el orden de la lista.
:::
:::si 11.67
Promediaste las duraciones. Falta lo que cada informe espera a los anteriores.
:::
:::pista
Ordénalos de menor a mayor y suma acumulando.
:::
:::solución
Terminan en los días 5, 15 y 35. $55/3=18.33$.
:::
### Efecto de un intercambio
Un trámite de 25 minutos está justo antes de uno de 10. Si se intercambian, ¿en cuántos minutos baja la suma de los tiempos de término?
:::respuesta 15 0.001 minutos
Correcto. Los demás no cambian.
:::
:::si 25
Eso gana el corto. El largo termina 10 minutos después.
:::
:::pista
Uno avanza y otro retrocede.
:::
:::solución
$25-10=15$.
:::
### Pendientes con distinta importancia
Un caso toma 4 horas y tiene peso 8. Otro toma 1 hora y tiene peso 3. ¿Cuál va primero para que la suma ponderada sea la menor?
:::opciones
- El de 1 hora, porque tiene 3 por hora :: Correcto. El otro tiene 2 por hora.
- El de 4 horas, porque pesa más :: Pesa más en total, pero ocupa cuatro horas. Por hora vale menos.
- Da igual :: Con el de 1 hora primero, la suma es 43. Con el otro, 47.
:::
:::pista
Divide el peso entre la duración.
:::
:::solución
$3/1=3$ y $8/4=2$. Con el corto primero: $3\cdot1+8\cdot5=43$. Al revés: $8\cdot4+3\cdot5=47$.
:::
### Trámite que nunca llega
En una oficina entran trámites cortos todo el día y siempre se atiende el más corto. ¿Qué pasa con uno de dos horas?
:::opciones
- Puede no atenderse nunca :: Correcto. Siempre hay uno más corto delante. Hace falta un plazo máximo.
- Se atiende al final del día, seguro :: Solo si se acaban los cortos.
- Se atiende primero, por ser importante :: La regla no mira importancia ni antigüedad.
:::
:::pista
La demostración supone que ya están todos.
:::
:::solución
Una regla usual es atender lo corto primero, salvo que alguien ya haya esperado más que un plazo.
:::
### Fechas de entrega
Cada pendiente tiene una fecha límite. Demuestra que ordenarlos de la fecha más cercana a la más lejana hace mínimo el mayor atraso.
:::pista
Intercambia dos vecinos en los que el de fecha más lejana va primero.
:::
:::solución
Los dos juntos terminan a la hora $T$, en cualquier orden. Antes del cambio, el que termina en $T$ es el de fecha más cercana, con atraso $T-d$. Después, en $T$ termina el de fecha más lejana, con atraso menor que $T-d$, y el otro termina antes que antes. Ninguno de los dos pasa del atraso anterior y los demás no cambian. Se repite hasta que queden ordenados por fecha, y el mayor atraso nunca subió.
:::

## Cuándo no vale
- **Las duraciones se conocen mal.** Si se confunden largos con cortos, se pierde la ventaja.
- **Siguen llegando pendientes.** Los largos pueden quedar siempre atrás.
- **Hay urgencias.** En salud manda la gravedad, no la duración.
- **Unas tareas dependen de otras:** [[ruta-critica]].
- **Es una cola de personas.** Pasar delante a alguien que llegó después se siente injusto, aunque el promedio mejore.

## En R
```r
p <- c(30, 5, 15, 10)
mean(cumsum(p))                                # 43.75, como llegaron
mean(cumsum(sort(p)))                          # 27.5, lo corto primero
w <- c(8, 3); q <- c(4, 1)                     # pesos y horas de dos casos
o <- order(-w / q); sum(w[o] * cumsum(q[o]))   # 43
```

## Para el informe
"Atender primero los trámites cortos bajaría el tiempo promedio de 44 a 28 minutos sin más personal. Para no postergar los largos, se propone una ventanilla rápida y un plazo máximo de espera."

## Dónde leerlo
El <a href="https://www1.columbia.edu/~cs2035/courses/ieor4405.S16/simple_dispatch.pdf" target="_blank" rel="noreferrer">material de un curso de Columbia</a> reúne las tres reglas: por duración, por peso y por fecha límite. En inglés.

## Explícalo sin mirar
1. Qué mejora y qué no al empezar por lo corto.
1. Por qué basta con intercambiar vecinos.
1. A quién perjudica la regla.
:::modelo Por qué basta con intercambiar vecinos.
Cuando se cambian dos pendientes vecinos, los de antes ya terminaron y los de después empiezan a la misma hora de siempre. Solo importan esos dos. El corto avanza lo que dura el largo, y el largo retrocede lo que dura el corto, que es menos. Si se repite, todo queda de menor a mayor.
- Los demás pendientes no cambian.
- El corto gana más de lo que pierde el largo.
- Cualquier orden se arregla con cambios entre vecinos.
falta | Que hay que conocer la duración antes de empezar.
:::
