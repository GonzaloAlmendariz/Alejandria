---
en: conformal prediction
simbolos: ["k", "\\alpha"]
alias: [predicción conforme, conformal prediction, conformal inference, intervalo para cualquier modelo, margen de una predicción, incertidumbre de un modelo de machine learning, split conformal]
preguntas: ["Mi modelo predice 64. ¿Con qué margen?", "¿Cómo pongo un intervalo a un bosque de árboles?"]
respuesta: "Se apartan casos y se ordenan los errores del modelo en ellos. El error que deja debajo al 90 % sirve de margen para el caso siguiente, con cualquier modelo."
formula: |
  $$\n{1}{0.90}\cdot(\n{2}{99}+1)=\n{3}{90}$$
  1 arriba | la confianza que se busca
  2 abajo | casos apartados para medir errores
  3 arriba | se usa el error número 90, de menor a mayor
  lee | cero punto noventa por cien da noventa.
figura: intervalo-conforme
calculadora: intervalo-conforme
apuesta:
  p: "Hay 4 casos apartados. ¿Se puede dar un margen con 90 % de confianza?"
  o: ["No, harían falta al menos 9", "Sí, el error más grande", "Sí, el promedio de los errores"]
  x: "El error más grande de 4 solo cubre al caso siguiente 4 de cada 5 veces, el 80 %."
confunde:
  - [prediccion, "Ese intervalo supone una recta con errores normales. Este no supone ninguna forma y sirve con cualquier modelo."]
  - [intervalo, "Ubica un promedio. Este ubica el valor de un caso nuevo, y no se angosta con más datos."]
---
## Notación
Un modelo predice el gasto semanal. Se prueba con cuatro casas que no vio.

| Casa | Predicho | Real | Error, sin signo |
|--:|--:|--:|--:|
| 1 | 50 | 51 | 1 |
| 2 | 62 | 60 | 2 |
| 3 | 40 | 43 | 3 |
| 4 | 75 | 69 | 6 |

- $n$ | **Cuántos casos apartados** hay. | $4$
- $R_1,\dots,R_n$ | **Los errores** en esos casos, sin signo. | $1,2,3,6$
- $R_{n+1}$ | **El error en el caso nuevo,** que todavía no se conoce. |
- $1-\alpha$ | **La confianza** que se busca. | $0.80$
- $k$ | **Qué error se usa,** contando de menor a mayor. | $4$
- $q$ | **El margen:** el error número $k$. | $6$

### Símbolos de fichas anteriores
- $P$ | **Una probabilidad.** |

## Definición y supuestos
Se calcula $k=(1-\alpha)(n+1)$. Si no es entero, se sube al siguiente. El intervalo es
:::anota
$$\n{1}{\text{predicho}}\pm\n{2}{q}$$
1 abajo | lo que dice el modelo para el caso nuevo
2 arriba | el error número $k$ de los apartados
:::
Si $k$ es mayor que $n$, no hay margen que alcance: faltan casos.

Se supone que:
1. **El caso nuevo es uno más.** Los apartados y el nuevo son intercambiables: podrían haber llegado en cualquier orden.
1. El modelo no vio los casos apartados.
1. No hay dos errores exactamente iguales. Solo se usa en (b).

**No se supone que el modelo sea bueno,** ni que los errores sean normales. Un modelo malo da un margen ancho, y el margen igual cumple.

## Teorema
### a. Lo que cubre
El intervalo contiene el valor nuevo con probabilidad de al menos $1-\alpha$.
### b. No cubre de más
Esa probabilidad es $k/(n+1)$, que pasa de $1-\alpha$ en menos de $1/(n+1)$.
### c. Cuántos casos hacen falta
Para que haya margen se necesita $n\ge\dfrac{1-\alpha}{\alpha}$.

## Demostración
**El plan.** El error nuevo puede quedar en cualquier puesto entre los demás, y todos los puestos son igual de probables.

### 1. El puesto del caso nuevo
Se ordenan los $n+1$ errores, incluido el nuevo. Como los casos son intercambiables, el nuevo tiene la misma probabilidad, $1/(n+1)$, de quedar en cada puesto. El valor nuevo cae dentro del intervalo si $R_{n+1}\le q$, y eso ocurre justo cuando queda entre los $k$ primeros:
:::anota
$$P(\text{cubre})=\frac{\n{1}{k}}{\n{2}{n+1}}\ge1-\alpha$$
1 arriba | puestos que sirven
2 abajo | puestos posibles
:::
La desigualdad vale porque $k\ge(1-\alpha)(n+1)$. Si hay empates, cubre un poco más. **Queda probado (a).**
:::usa poblacion
Si todos los puestos son igual de probables, la probabilidad es casos a favor entre casos posibles.
:::
:::casas
El error de la quinta casa puede quedar en cinco puestos: antes del 1, entre 1 y 2, entre 2 y 3, entre 3 y 6, o después del 6. En cuatro de los cinco, el margen de 6 lo cubre: 80 %.
:::
### 2. Subir al entero siguiente
Al redondear hacia arriba se agrega menos de 1, así que $k<(1-\alpha)(n+1)+1$. Se divide entre $n+1$. **Queda probado (b).**
:::casas
Para 70 % de confianza, $0.7\cdot5=3.5$ y se usa el cuarto error. Cubre 80 %, un poco más de lo pedido.
:::
### 3. Que alcance
Hay margen si $(1-\alpha)(n+1)\le n$. Se abre el paréntesis y se pasa $n$ a un lado: $1-\alpha\le\alpha n$. Se divide entre $\alpha$. **Queda probado (c).**
:::casas
Con cuatro casas se llega a 80 %: $0.8/0.2=4$. Para 90 % hacen falta 9, y para 95 %, 19.
:::

## Un ejemplo resuelto
Un bosque predice el puntaje de matemática. Se apartaron 99 estudiantes para medir los errores. Son datos inventados. Ordenados, el error número 90 es 14 puntos.

A una estudiante nueva el modelo le predice 64:
:::anota
$$\n{1}{64}\pm\n{2}{14}=\;50\;\text{ a }\;78$$
1 arriba | lo que predice el modelo
2 abajo | el error número 90 de 99
:::

**Qué se puede prometer.** De cada 100 estudiantes nuevos parecidos a estos, el intervalo acertará en cerca de 90. No importa si el modelo es un bosque, una red o una regla de tres.

**Qué no se puede prometer.** Que acierte en 90 de cada 100 *en cada tipo de estudiante*. Podría acertar 97 en colegios urbanos y 80 en rurales. El promedio cumple, y los rurales salen perdiendo. Se revisa por grupo, o se calcula un margen para cada uno.

## Problemas
### Qué error se usa
Se apartaron 199 casos y se busca 95 % de confianza. ¿Qué puesto ocupa el error que sirve de margen, de menor a mayor?
:::respuesta 190 0.4
Correcto.
:::
:::si 189
Usaste $0.95\cdot199$. Se cuenta también el caso nuevo: 200.
:::
:::si 10
Ese es el puesto contando desde el error más grande.
:::
:::pista
$0.95\cdot(199+1)$.
:::
:::solución
$0.95\cdot200=190$.
:::
### Casos necesarios
¿Cuántos casos apartados hacen falta, como mínimo, para dar un margen con 98 % de confianza?
:::respuesta 49 0.4
Correcto.
:::
:::si 50
Es uno menos. Con 49, el error más grande cubre $49/50=98\,\%$.
:::
:::si 98
Ese es el porcentaje. Usa la parte (c).
:::
:::pista
$0.98/0.02$.
:::
:::solución
$0.98/0.02=49$. Con el mínimo, el margen es el error más grande de todos, y cambia mucho si se apartan otros 49. Conviene tener cientos.
:::
### Lo que cubre de verdad
Con 24 casos apartados se usa el error número 23. ¿Qué confianza tiene el intervalo, en porcentaje?
:::respuesta 92 %
Correcto.
:::
:::si 95.8
Dividiste entre 24. Los puestos posibles son 25.
:::
:::si 96
Eso sería con el error más grande, el 24.
:::
:::pista
$k/(n+1)$.
:::
:::solución
$23/25=92\,\%$.
:::
### Otro lugar
El margen se calculó con estudiantes de Arequipa y se usará en Loreto. ¿Qué se puede decir de la confianza de 90 %?
:::opciones
- No está garantizada :: Correcto. Los de Loreto no son intercambiables con los de Arequipa, y los errores pueden ser mayores.
- Se mantiene, porque no supone nada :: Supone una cosa: que el caso nuevo es uno más del mismo grupo.
- Baja a la mitad :: No hay forma de saber cuánto cambia sin datos de Loreto.
:::
:::pista
¿Qué se usó en el paso 1 de la demostración?
:::
:::solución
Se aparta una muestra de Loreto y se calcula ahí el margen. El modelo puede ser el mismo.
:::
### El margen no depende del modelo
Demuestra que la parte (a) vale aunque el modelo prediga siempre 0.
:::pista
¿En qué paso de la demostración se usó que el modelo acierte?
:::
:::solución
En ninguno. Con un modelo que dice 0, los errores son los propios valores sin signo. Los del grupo apartado y el nuevo siguen siendo intercambiables, y el puesto del nuevo sigue siendo parejo. El intervalo cumple, y es tan ancho que no sirve para nada.
:::

## Cuándo no vale
- **Si el mundo cambia,** el caso nuevo ya no es uno más. Con datos en el tiempo se recalcula cada cierto tiempo.
- **El margen es igual para todos.** Le sobra a los casos fáciles y le falta a los difíciles. Hay versiones que lo ajustan caso por caso.
- **El 90 % es un promedio** sobre todos los casos nuevos. Ningún método puede asegurarlo para cada persona sin más supuestos.
- **Los casos apartados no se usan para elegir el modelo.** Si se usan, el margen sale angosto: [[fuga-datos]].

## En R
```r
puesto <- function(n, conf) ceiling(round(conf * (n + 1), 8))
c(puesto(4, 0.8), puesto(99, 0.9), puesto(199, 0.95))      # 4, 90 y 190
R <- c(1, 2, 3, 6); sort(R)[puesto(4, 0.8)]                # 6
set.seed(7)                                                # se cumple con errores nada normales
mean(replicate(20000, { e <- rexp(100); e[100] <= sort(e[-100])[90] }))   # cerca de 0.90
```

## Para el informe
"La predicción de cada estudiante lleva un margen de 14 puntos, calculado con 99 estudiantes que el modelo no vio. En casos parecidos, el intervalo acierta 9 de cada 10 veces."

## Dónde leerlo
Los <a href="https://www.stat.berkeley.edu/~ryantibs/statlearn-s24/lectures/conformal.pdf" target="_blank" rel="noreferrer">apuntes de Ryan Tibshirani</a>, de Berkeley, traen esta demostración, los límites del método y sus versiones con margen variable. En inglés.

## Explícalo sin mirar
1. Qué se hace con los casos apartados.
1. Por qué el error nuevo puede quedar en cualquier puesto.
1. Por qué se cuenta $n+1$ y no $n$.
1. Qué promete y qué no promete el 90 %.
:::modelo Por qué el error nuevo puede quedar en cualquier puesto.
Los casos apartados y el nuevo salieron del mismo grupo y el modelo no vio a ninguno. Nada distingue al nuevo salvo que llegó último. Si se barajan los cinco, cada uno tiene la misma probabilidad de tener el error más grande, o el segundo, o cualquiera.
- Todos vienen del mismo grupo.
- El modelo no conoce a ninguno.
- Con $n$ apartados hay $n+1$ puestos, todos igual de probables.
falta | Creer que hace falta un buen modelo o errores normales.
:::
