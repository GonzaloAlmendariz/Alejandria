---
en: queueing, utilization and waiting time, M/M/1 queue
simbolos: [ρ, s]
alias: [teoría de colas, tiempo de espera, ocupación, utilización, fila, cola, lista de espera, queueing theory, utilization, M/M/1, Kingman, sobrecarga]
preguntas: ["¿Por qué hay cola si alcanza el personal?", "¿Qué tan ocupado puede estar un servicio?", "¿Cuánto baja la espera si agrego una ventanilla?"]
respuesta: "La espera crece despacio al principio y se dispara cuando el servicio está casi siempre ocupado. Pasar de 80 a 90 % de ocupación la sube a más del doble."
formula: |
  $$W_q=\frac{\n{1}{\rho}}{\n{2}{1-\rho}}\cdot\n{3}{s}$$
  1 arriba | la parte del tiempo ocupado
  2 abajo | la parte libre
  3 arriba | lo que dura una atención
  lee | la espera media es el tiempo ocupado entre el tiempo libre, por lo que dura una atención.
figura: colas
apuesta:
  p: "Una ventanilla está ocupada el 80 % del tiempo y se espera 40 minutos. Llega un poco más de gente y pasa a 90 %. ¿Cuánto se espera?"
  o: ["Cerca de 90 minutos", "45 minutos", "50 minutos"]
  x: "Lo que manda es el tiempo libre, que bajó a la mitad: de 20 a 10 %."
confunde:
  - [ley-little, "Allí se cuenta lo que ya pasó. Aquí se predice qué pasará si llega más gente o se atiende más rápido, y hacen falta supuestos."]
  - [cuello-botella, "**\"Si la capacidad alcanza en promedio, no hay cola.\"** Es falso. La gente llega en grupos y unas atenciones duran más que otras. En los ratos flojos se pierde tiempo que no se puede guardar para los cargados."]
---
## Notación
:::anota
$$\n{1}{\rho}=\n{2}{\lambda}\cdot\n{3}{s}$$
1 arriba | la parte del tiempo que está ocupado
2 abajo | llegadas por minuto
3 arriba | minutos por atención
:::

- $\lambda$ | **Las llegadas por unidad de tiempo.** |
- $s$ | **Lo que dura una atención, en promedio.** |
- $\rho$ | **La ocupación** (*utilization*). Se lee "ro". Debe ser menor que 1. |
- $W$ | **El tiempo total,** de espera y de atención. |
- $W_q$ | **Solo la espera** antes de ser atendido. |
- $L$ | **Las personas adentro, en promedio.** |

## Definición y supuestos
Es el modelo de cola más simple: una ventanilla.

1. La gente llega al azar, a un ritmo parejo, como en la [[poisson|distribución de Poisson]].
1. Lo que dura cada atención sigue una [[exponencial|exponencial]]: muchas cortas y algunas muy largas.
1. Se atiende de a uno y nadie se va por cansancio.
1. La ocupación es menor que 1, y se mira cuando ya pasó el arranque del día.

## Teorema
### a. Tiempo total
:::anota
$$W=\frac{\n{1}{s}}{\n{2}{1-\rho}}$$
1 arriba | una atención
2 abajo | la parte libre
:::
### b. Espera
$$W_q=\frac{\rho}{1-\rho}\,s$$
### c. Lo que manda es el tiempo libre
Al acercarse la ocupación a 1, la espera crece sin tope.

## Demostración
**El plan.** Se mira a una persona que llega. Espera a los que encuentra y después la atienden a ella. La [[ley-little|ley de Little]] dice a cuántos encuentra.

### 1. Lo que ve quien llega
Como llega al azar, encuentra en promedio a $L$ personas. Cada una necesita $s$ minutos. También la que ya está en la ventanilla: con la exponencial, lo que le falta no depende de cuánto lleva. Después viene su propia atención:
:::anota
$$W=\n{1}{L\,s}+\n{2}{s}$$
1 arriba | las que están antes
2 abajo | la suya
:::
### 2. Cuántas encuentra
Por la ley de Little, $L=\lambda W$. Al reemplazar:
:::anota
$$W=\n{1}{\lambda s}\,W+s=\n{2}{\rho\,W}+s$$
1 arriba | es la ocupación
2 abajo | se pasa a la izquierda
:::
Queda $(1-\rho)W=s$. **Queda probado (a).**
:::cuenta Una ventanilla de 10 minutos
Llegan 4.8 personas por hora: $\rho=4.8\cdot10/60=0.8$ y $W=10/0.2=50$ minutos.
:::
### 3. Se quita la atención
$W_q=W-s=\dfrac{s}{1-\rho}-s=\dfrac{\rho}{1-\rho}s$. **Queda probado (b).** El denominador se acerca a cero cuando $\rho$ se acerca a 1, y con eso (c).
:::cuenta La misma ventanilla
$50-10=40$ minutos de espera. También $0.8/0.2\cdot10=40$.
:::

## Un ejemplo resuelto
En una oficina de trámites, cada atención dura 10 minutos en promedio. Cifras inventadas.

| Llegan por hora | Ocupación | Espera media |
|--:|--:|--:|
| 3.0 | 50 % | 10 min |
| 4.2 | 70 % | 23 min |
| 4.8 | 80 % | 40 min |
| 5.4 | 90 % | 90 min |
| 5.7 | 95 % | 190 min |

De la tercera fila a la cuarta llega 12 % más de gente y la espera sube a más del doble. Quien mira solo el promedio dice que la oficina "da abasto". Y es cierto: sobra 10 % del tiempo.

**Tres maneras de bajar la espera,** de la más barata a la más cara:

1. **Emparejar las llegadas.** Con citas, llega menos gente junta.
1. **Hacer más parejas las atenciones.** Los casos largos van a otra ventanilla.
1. **Bajar la ocupación.** Más personal, o quitar trámites que no hacen falta.

Las dos primeras se ven en una versión aproximada. Donde $c_a$ y $c_s$ miden cuánto varían las llegadas y las atenciones, y valen 1 en el modelo de arriba:
:::anota
$$W_q\approx\frac{\rho}{1-\rho}\cdot\n{1}{\frac{c_a^2+c_s^2}{2}}\cdot s$$
1 abajo | si todo fuera parejo, cero
:::
La mitad de esa variación da la mitad de la espera, sin contratar a nadie.

**Una sola cola para varias ventanillas** espera menos que una cola en cada una. Con filas separadas puede haber una ventanilla libre al lado de una llena.

## Problemas
### La espera
Cada trámite dura 6 minutos en promedio y llegan 7.5 personas por hora a una ventanilla. ¿Cuántos minutos se espera, en promedio, antes de ser atendido?
:::respuesta 18
Correcto.
:::
:::si 24
Es el tiempo total, con la atención incluida.
:::
:::si 4.5
Multiplicaste la ocupación por la duración. Falta dividir entre el tiempo libre.
:::
:::pista
La ocupación es $7.5\cdot6/60=0.75$.
:::
:::solución
$0.75/0.25\cdot6=18$ minutos.
:::
### La ocupación
Un consultorio recibe 4 pacientes por hora y cada consulta dura 12 minutos. ¿Qué parte del tiempo está ocupado?
:::respuesta 0.8
Correcto.
:::
:::si 48
Mezclaste horas con minutos. Son 48 minutos de cada 60.
:::
:::si 0.3333
Dividiste. Se multiplican las llegadas por la duración.
:::
:::pista
¿Cuántos minutos de consulta entran en una hora?
:::
:::solución
$4\cdot12/60=0.8$.
:::
### El límite que se acepta
Una oficina quiere que la espera media no pase de tres veces lo que dura una atención. ¿Cuál es la ocupación más alta que puede tener?
:::respuesta 0.75
Correcto. Más que eso, y la espera se dispara.
:::
:::si 0.25
Es la parte que debe quedar libre.
:::
:::si 0.3333
Tomaste el inverso de 3. Se busca $\rho$ en $\rho/(1-\rho)=3$.
:::
:::pista
$\rho=3(1-\rho)$.
:::
:::solución
$4\rho=3$, así que $\rho=0.75$.
:::
### Justo lo necesario
Un hospital calcula que con dos médicos se cubre exactamente el promedio de pacientes por hora. Contrata a dos. ¿Qué pasa con la cola?
:::opciones
- Crece durante todo el día :: Correcto. La ocupación sería de 100 %. Los minutos libres de los ratos flojos no se recuperan.
- Se mantiene corta, porque alcanza :: Alcanzaría si llegaran a intervalos iguales y cada consulta durara lo mismo.
- Desaparece al mediodía :: Podría pasar un día de suerte. En promedio, se acumula.
:::
:::pista
¿Qué hace un médico cuando no llega nadie durante diez minutos?
:::
:::solución
La primera.
:::
### Una fila o tres
Un banco tiene tres ventanillas, cada una con su fila. ¿Qué cambio baja la espera sin contratar a nadie?
:::opciones
- Una sola fila para las tres :: Correcto. Ninguna ventanilla queda libre mientras alguien espera, y un caso largo ya no detiene a los de atrás.
- Una fila para cada letra del apellido :: Crea filas separadas, que es lo que se quería evitar.
- Atender por orden alfabético :: Cambia quién espera, no cuánto se espera en promedio.
:::
:::pista
¿Cuándo hay una ventanilla libre y gente esperando a la vez?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Con varias ventanillas la espera es menor** que la de esta fórmula con la misma ocupación. La forma de la curva es la misma.
- **No hay un número mágico.** Se repite mucho que un hospital debe estar al 85 %. Viene de un estudio de un hospital simulado, y sus críticos lo llaman un mito: el tope depende del tamaño y de cuánto cuesta que alguien no encuentre cama.
- **Si el ritmo cambia por horas,** se calcula por hora. En un centro donde todos llegan a las 6, la cola de la mañana no se explica con el promedio del día.
- **La gente se va** cuando ve una cola larga. La espera medida sale más corta, y hay gente sin atender que nadie cuenta.

## En R
```r
espera <- function(por_hora, s) { r <- por_hora * s / 60; r / (1 - r) * s }
round(espera(c(3, 4.2, 4.8, 5.4, 5.7), 10))
# Comprobación con un millón de personas en una ventanilla
set.seed(70); n <- 1e6
llega <- rexp(n, 4.8 / 60); dura <- rexp(n, 1 / 10); w <- numeric(n)
for (i in 2:n) w[i] <- max(0, w[i - 1] + dura[i - 1] - llega[i])
round(mean(w))
```

## Para el informe
:::anota
"La ventanilla está {1:ocupada el 90 % del tiempo y se espera hora y media}. Con {2:12 % menos de gente en las horas cargadas}, la espera bajaría {3:a unos 40 minutos}. Se puede lograr con citas, sin contratar personal."
1 arriba | la situación
2 abajo | cuánto hay que mover
3 abajo | qué se gana
:::

## Dónde leerlo
- Bain y otros, 2010, <a href="https://www.mja.com.au/journal/2010/192/1/myths-ideal-hospital-occupancy" target="_blank" rel="noreferrer">Myths of ideal hospital occupancy</a>, en inglés. Explica de dónde salió el 85 % y por qué no sirve de regla.
- NHS Lothian, <a href="https://static1.squarespace.com/static/56d4490107eaa0756af084ea/t/58dceae7579fb378e07bd9e7/1490873076275/Demand+And+Capacity+QIHC+version.pdf" target="_blank" rel="noreferrer">Demand and Capacity</a>, en inglés. Son láminas para equipos de salud.

## Explícalo sin mirar
1. Por qué hay cola aunque el personal alcance en promedio.
1. Qué encuentra quien llega y por qué aparece la ley de Little.
1. Por qué pasar de 80 a 90 % duplica la espera.
1. Tres maneras de bajarla.
