---
en: Little's law
simbolos: ["L", "λ", "W"]
alias: [ley de Little, gente en espera, personas en el sistema, tiempo de permanencia, tiempo en el servicio, Little's law, throughput, work in progress]
preguntas: ["¿Cuánto tarda la gente si solo sé cuánta hay adentro?", "¿Cuántas personas habrá en la sala?", "¿Cuántos médicos hacen falta como mínimo?"]
respuesta: "La gente que hay adentro es la que llega por hora, por las horas que se queda cada una. Con dos de esos números sale el tercero."
formula: |
  $$\n{1}{L}=\n{2}{\lambda}\cdot\n{3}{W}$$
  1 arriba | cuántas hay adentro
  2 abajo | cuántas llegan por hora
  3 arriba | horas que se queda cada una
  lee | las personas adentro son las que llegan por hora, por el tiempo que se queda cada una.
figura: ley-little
apuesta:
  p: "A una oficina llegan 20 personas por hora y adentro hay unas 30 durante todo el día. ¿Cuánto tarda cada una en salir?"
  o: ["Una hora y media", "40 minutos", "Falta saber cuántas ventanillas hay"]
  x: "Las 30 que hay adentro son las que llegaron en la última hora y media. No hace falta saber nada de las ventanillas."
confunde:
  - [colas, "Allí se predice la espera según lo ocupado que esté el servicio. Aquí se la calcula contando a la gente, sin suponer nada de cómo se atiende."]
  - [incidencia, "**\"Hay muchos casos hoy, así que aparecen muchos casos nuevos.\"** Es falso. Puede haber muchos porque duran mucho. Es la misma cuenta: los que hay son los nuevos por lo que dura cada uno."]
---
## Notación
En una sala de espera se puede contar a la gente cada cierto rato y anotar cuántas personas entran. Medir cuánto se queda cada una es más difícil. Esta ley lo calcula.
:::anota
$$\n{1}{A}=\n{2}{\sum_{i}} t_i$$
1 arriba | todas las horas de espera juntas
2 abajo | sumando persona por persona
:::

- $T$ | **El tiempo que se observa,** por ejemplo un día. |
- $N$ | **Las personas que llegan** en ese tiempo. |
- $t_i$ | **Lo que se queda la persona $i$,** desde que entra hasta que sale. |
- $L$ | **Las personas adentro, en promedio** a lo largo del día. |
- $\lambda$ | **Las llegadas por hora:** $N/T$. Se lee "lambda". |
- $W$ | **Lo que se queda cada persona, en promedio.** |

## Definición y supuestos
El **promedio de personas adentro** se toma en el tiempo: si hubo 10 personas durante una hora y 20 durante otra, es 15.

1. Al empezar y al terminar de observar no hay nadie adentro.
1. Todos los que entran salen.
1. Las tres cantidades son del mismo lugar y del mismo periodo.

**No se supone nada más.** Vale con una ventanilla o con diez, con orden de llegada o sin él, y aunque la gente venga toda junta.

## Teorema
### a. La ley
$$L=\lambda W$$
### b. Por partes
Vale también para un tramo, como la sala de espera o el consultorio, con las llegadas y el tiempo de ese tramo.
### c. Cuánta gente hace falta atendiendo
Si cada atención toma $s$ horas, el promedio de personas siendo atendidas es
:::anota
$$\n{1}{\lambda}\cdot\n{2}{s}$$
1 arriba | llegadas por hora
2 abajo | horas de cada atención
:::
Con menos personal que ese número, la cola crece sin parar.

## Demostración
**El plan.** Se suman las horas de todos de dos maneras: mirando el reloj y mirando a cada persona. Como es la misma suma, se igualan.

### 1. Mirando el reloj
A lo largo del día hay, en promedio, $L$ personas adentro. En $T$ horas acumulan $L\cdot T$ horas.
:::cuenta Cuatro personas en 20 minutos
Ana está de 0 a 10, Beto de 2 a 14, Carla de 6 a 16 y Dora de 15 a 20. Sumando minuto a minuto cuántas hay, sale 37. En promedio, $37/20=1.85$ personas.
:::
### 2. Mirando a cada persona
La misma cantidad es lo que se quedó cada una, sumado: $A=N\cdot W$. Aquí hace falta que nadie quede adentro al final.
:::cuenta Las mismas cuatro
$10+12+10+5=37$ minutos, y $W=37/4=9.25$.
:::
### 3. Se igualan
:::anota
$$\n{1}{L\,T}=\n{2}{N\,W}\;\Rightarrow\;L=\n{3}{\frac{N}{T}}\,W$$
1 arriba | por el reloj
2 abajo | por persona
3 arriba | las llegadas por hora
:::
**Queda probado (a).** Para (b), se hace la misma suma mirando solo un tramo. Para (c), el tramo es el consultorio.
:::cuenta Comprobación
$\lambda=4/20=0.2$ por minuto y $0.2\cdot9.25=1.85$. Coincide con el paso 1.
:::

## Un ejemplo resuelto
Un centro de salud atiende de 8 a 2. Entran 120 personas y, contando cada media hora, hay 30 en promedio. Nadie midió cuánto tardan. Cifras inventadas.
:::anota
$$W=\frac{L}{\lambda}=\frac{\n{1}{30}}{\n{2}{120/6}}=\n{3}{1.5}$$
1 arriba | personas adentro
2 abajo | veinte por hora
3 arriba | horas por persona
:::
Cada persona pasa una hora y media en el centro. Si la consulta dura 9 minutos, en promedio hay $20\cdot0.15=3$ personas en consulta y 27 esperando: hacen falta más de tres consultorios abiertos.

**Para qué lo usa un consultor.** Con el registro de entradas y unas cuantas fotos de la sala se estima la espera sin cronometrar a nadie. También sirve para comprobar: si el centro informa 20 minutos de espera, 20 llegadas por hora y una sala con 30 personas, alguno de los tres datos está mal.

## Problemas
### Cuántas hay adentro
A un comedor llegan 40 personas por hora y cada una se queda 45 minutos. ¿Cuántas hay adentro, en promedio?
:::respuesta 30
Correcto.
:::
:::si 1800
Mezclaste horas con minutos. 45 minutos son 0.75 horas.
:::
:::si 53.33
Dividiste. Se multiplica.
:::
:::pista
Lleva los 45 minutos a horas.
:::
:::solución
$40\cdot0.75=30$.
:::
### Cuánto se quedan
Un albergue tiene 60 niños en promedio, y cada mes ingresan 15. ¿Cuántos meses se queda cada niño, en promedio?
:::respuesta 4
Correcto. Salió sin revisar ningún expediente.
:::
:::si 900
Multiplicaste. Aquí se busca $W$: se divide.
:::
:::si 0.25
Dividiste al revés.
:::
:::pista
$W=L/\lambda$.
:::
:::solución
$60/15=4$ meses.
:::
### Médicos ocupados
A una posta llegan 18 pacientes por hora y cada consulta dura 10 minutos. ¿Cuántos médicos están atendiendo a la vez, en promedio?
:::respuesta 3
Correcto. Con tres exactos no habría un minuto libre, y se formaría cola. Hace falta alguno más.
:::
:::si 180
Usaste minutos con llegadas por hora.
:::
:::si 1.8
Dividiste 18 entre 10. Se multiplican llegadas por duración, en la misma unidad.
:::
:::pista
10 minutos son un sexto de hora.
:::
:::solución
$18\cdot\tfrac{10}{60}=3$.
:::
### Preguntar en la sala
Una encuestadora entra a la sala a las 11 y pregunta a los presentes cuánto tardaron en total ese día. Los llama después para completar el dato. ¿Qué pasa con el promedio?
:::opciones
- Sale más alto que el de todos los que vinieron :: Correcto. Quien se queda tres horas tiene más probabilidad de estar a las 11 que quien se queda veinte minutos.
- Sale igual, porque es una hora cualquiera :: La hora puede ser cualquiera, y aun así encuentra más a los que se quedan más.
- Sale más bajo :: Los que se van rápido son justo los que casi no encuentra.
:::
:::pista
¿A quién es más fácil encontrar adentro?
:::
:::solución
La primera. Se corrige sorteando personas al entrar, o con la ley de Little.
:::
### Explicarlo a la directora
Explica en dos frases, sin letras, por qué basta contar las entradas y mirar cuánta gente hay para saber cuánto se tarda.
:::pista
Si entran 20 por hora y hay 30, ¿cuándo entraron esas 30?
:::
:::solución
Si entran 20 por hora y siempre hay 30 adentro, los que están ahí son los que entraron en la última hora y media. Entonces eso es lo que se queda cada persona.
:::

## Cuándo no vale
- **Si la sala no se vacía al final,** queda una diferencia. Pesa poco cuando se observa mucho más tiempo que lo que se queda cada persona.
- **Mezclar horas muy distintas** da un promedio que no describe a ninguna. Se calcula aparte la mañana y la tarde.
- **Los que se van sin ser atendidos** cuentan como que entraron y salieron. Bajan el tiempo promedio sin que nadie haya sido atendido más rápido.
- **Da el promedio, no lo que varía.** No dice cuántos esperaron más de tres horas.

## En R
```r
entra <- c(0, 2, 6, 15); sale <- c(10, 14, 16, 20); fin <- 20
W <- mean(sale - entra); lambda <- length(entra) / fin
minutos <- seq(0.005, fin, by = 0.01)
L <- mean(sapply(minutos, function(m) sum(entra <= m & m < sale)))
round(c(L = L, lambda_W = lambda * W), 2)
```

## Para el informe
:::anota
"Entre las 8 y las 2 entraron 120 personas y hubo {1:30 en promedio en el centro, según trece conteos}. {2:Cada una pasó cerca de hora y media}. La consulta dura 9 minutos: {3:nueve de cada diez minutos son de espera}."
1 arriba | de dónde sale el dato
2 abajo | lo que se calculó
3 abajo | lo que importa al usuario
:::

## Dónde leerlo
- Little, 2011, <a href="https://people.cs.umass.edu/~emery/classes/cmpsci691st/readings/OS/Littles-Law-50-Years-Later.pdf" target="_blank" rel="noreferrer">Little's Law as Viewed on Its 50th Anniversary</a>, en inglés. Trae la versión con un periodo cualquiera y usos en hospitales.
- Little, 1961, <a href="https://bpb-us-e1.wpmucdn.com/sites.mit.edu/dist/9/2055/files/2020/05/ContentServer.pdf" target="_blank" rel="noreferrer">A Proof for the Queuing Formula</a>, en inglés. Es la demostración original, más difícil.

## Explícalo sin mirar
1. Las dos maneras de sumar las horas de todos.
1. Qué dato falta en un centro que solo cuenta entradas.
1. Por qué no importa cuántas ventanillas haya.
1. Por qué preguntar en la sala da un tiempo más largo.
