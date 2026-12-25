---
en: linear programming
simbolos: []
alias: [programación lineal, linear programming, optimización, reparto óptimo de recursos, mezcla de actividades, región factible, restricciones, solver]
preguntas: ["¿Cómo reparto horas y dinero entre dos actividades?", "¿Qué combinación llega a más personas con lo que hay?"]
respuesta: "Se escribe lo que se quiere lograr y lo que limita. Si todo es proporcional, el mejor plan está en una esquina de lo posible."
formula: |
  $$\max\;\n{1}{30t+20v}\quad\text{con}\quad\n{2}{2t+v\le100}$$
  1 arriba | lo que se quiere lograr
  2 abajo | un límite: las horas que hay
  lee | se busca el plan que llega a más personas sin pasarse de las horas.
figura: reparto-lineal
apuesta:
  p: "Un taller llega a 30 personas y una visita, a 20. Hay pocas horas de capacitador y de vehículo. ¿Conviene hacer solo talleres?"
  o: ["Depende de cuántas horas usa cada uno", "Sí, llegan a más personas", "No, siempre conviene mitad y mitad"]
  x: "Un taller usa más horas de capacitador. Al mezclar se aprovechan los dos recursos."
confunde:
  - [lagrange, "Allí el mejor punto está donde una curva toca el límite. Aquí todo es recto y el mejor punto es una esquina."]
  - [presupuesto-limitado, "Allí cada proyecto entra completo o no entra, y falta un solo recurso. Aquí se decide cuánto de cada cosa y hay varios límites."]
---
## Notación
Una organización inventada llega a sus usuarios con talleres y con visitas. Tiene poco personal y pocos vehículos.

- $t$ | **Talleres por mes.** Cada uno llega a 30 personas. | $30$
- $v$ | **Visitas por mes.** Cada una llega a 20 personas. | $40$
- $T$ | **Personas a las que llega el plan.** $T=30t+20v$. | $1\,700$
- $\lambda$ | **Parte del camino entre dos planes,** de 0 a 1. | $0.5$

## Definición y supuestos
Cada límite es una desigualdad:

| Recurso | Por taller | Por visita | Hay |
|:--|--:|--:|--:|
| Horas de capacitador | 2 | 1 | 100 |
| Horas de vehículo | 1 | 2 | 110 |
| Días de local | 1 | 0 | 45 |

:::anota
$$\n{1}{2t}+\n{2}{v}\;\le\;\n{3}{100}$$
1 arriba | horas que usan los talleres
2 abajo | horas que usan las visitas
3 arriba | horas que hay
:::

1. **Todo es proporcional.** El doble de talleres usa el doble de horas y llega al doble de personas.
1. Lo que hace una actividad no cambia lo que rinde la otra.
1. Se admiten fracciones. Si eso no tiene sentido, está [[solucion-entera]].
1. No hay cantidades negativas.

Los planes que cumplen todo forman la **región posible.** Con dos actividades es un polígono. Sus **esquinas** son los puntos donde se cruzan dos límites.

## Teorema
### a. El promedio de dos planes da el promedio de sus totales
Si $P$ y $Q$ son posibles, los planes que están entre los dos también lo son, y su total está entre $T(P)$ y $T(Q)$.
### b. Hay un mejor plan en una esquina
Si la región es un polígono, ningún plan supera a la mejor de sus esquinas.
### c. Si nada cercano es mejor, nada lejano lo es
Un plan que no se puede mejorar con cambios pequeños es el mejor de todos.

## Demostración
**El plan.** Se mira qué pasa al caminar en línea recta entre dos planes. El total sube parejo o baja parejo, así que lo mejor siempre está en un extremo.

### 1. Planes intermedios
Un punto entre $P$ y $Q$ es $\lambda P+(1-\lambda)Q$. Cada límite es una suma, así que su uso es el promedio de los dos usos. Si ninguno pasa de 100, el promedio tampoco. Con el total ocurre lo mismo:
:::anota
$$T=\n{1}{\lambda\,T(P)}+\n{2}{(1-\lambda)\,T(Q)}$$
1 abajo | lo que pesa el primer plan
2 arriba | lo que pesa el segundo
:::
**Queda probado (a).**
:::cuenta A medio camino
Entre 45 talleres con 10 visitas y ningún taller con 55 visitas está el plan $(22.5,\;32.5)$. Llega a $675+650=1325$, justo la mitad entre 1550 y 1100.
:::
### 2. Del interior a una esquina
Desde un plan interior se traza una recta hasta el borde por los dos lados. Por (a), uno de los dos extremos es igual o mejor. Ese extremo está en un lado del polígono. Un lado también es un segmento, y sus extremos son esquinas. Otra vez por (a), una de ellas es igual o mejor. **Queda probado (b).**
:::cuenta Las cinco esquinas
| Talleres | Visitas | Personas |
|--:|--:|--:|
| 0 | 0 | 0 |
| 45 | 0 | 1350 |
| 45 | 10 | 1550 |
| 30 | 40 | **1700** |
| 0 | 55 | 1100 |
:::
### 3. De lo cercano a lo lejano
Supón que existe un plan $Q$ mejor que $P$. Por (a), todos los planes entre $P$ y $Q$ son mejores que $P$, incluso los que están muy cerca. Entonces $P$ sí se podía mejorar con un cambio pequeño, que es lo contrario de lo que se dijo. **Queda probado (c).**

## Un ejemplo resuelto
**¿Cómo se halla la esquina $(30,\;40)$?** Se usan completos los dos recursos que se cruzan allí:
:::anota
$$\n{1}{2t+v=100}\qquad\n{2}{t+2v=110}$$
1 abajo | todas las horas de capacitador
2 arriba | todas las horas de vehículo
:::
De la primera, $v=100-2t$. En la segunda, $t+200-4t=110$, así que $t=30$ y $v=40$.

| Plan | Personas |
|:--|--:|
| Todos los talleres que se pueda | 1350 |
| Todas las visitas que se pueda | 1100 |
| **30 talleres y 40 visitas** | **1700** |

El plan usa todas las horas y deja libres 15 días de local. **Hacer solo lo que más rinde por unidad llega a 350 personas menos.**

## Problemas
### Mesas y sillas
Una carpintería inventada gana 50 soles por mesa y 30 por silla. Una mesa usa 3 horas de corte y 1 de lijado. Una silla, 1 y 1. Hay 60 horas de corte y 30 de lijado. ¿Cuántas mesas conviene hacer?
:::respuesta 15 0.01 mesas
Correcto. Con 15 mesas y 15 sillas gana 1200 soles.
:::
:::si 20
Son todas las mesas que permite el corte. Ganan 1000 soles y dejan 10 horas de lijado sin usar.
:::
:::pista
Busca el punto donde se acaban las dos clases de horas.
:::
:::solución
$3x+y=60$ y $x+y=30$. Al restar queda $2x=30$, así que $x=15$. Las otras esquinas dan 1000 y 900 soles.
:::
### Comparación de esquinas
Las esquinas de una región son $(0,0)$, $(10,0)$, $(8,6)$ y $(0,9)$. El total es $4x+5y$. ¿Cuál es el mayor total posible?
:::respuesta 62 0.001
Correcto.
:::
:::si 45
Es la esquina que solo hace la actividad de mayor valor. Prueba también donde se mezclan.
:::
:::si 40
Es el total de $(10,0)$. Hay esquinas mejores.
:::
:::pista
Calcula el total en cada esquina.
:::
:::solución
Los totales son 0, 40, 62 y 45. No hace falta revisar los planes del interior.
:::
### Una regla convertida en límite
El financista exige al menos un taller por cada dos visitas. ¿Cómo se escribe, con $t$ talleres y $v$ visitas?
:::opciones
- $2t\ge v$ :: Correcto. Con 10 visitas pide 5 talleres o más.
- $t\ge 2v$ :: Con 10 visitas pediría 20 talleres.
- $t+v\ge3$ :: Se cumple con 3 visitas y ningún taller.
:::
:::pista
Prueba con 10 visitas.
:::
:::solución
La mitad de las visitas es $v/2$, y $t\ge v/2$ es lo mismo que $2t\ge v$.
:::
### Límite nuevo
Un plan es el mejor posible. Después aparece un límite más. ¿Qué puede pasar con el total del mejor plan?
:::opciones
- Queda igual o baja :: Correcto. El límite quita planes y no agrega ninguno.
- Siempre baja :: Si el plan ya cumplía el límite nuevo, no cambia nada.
- Puede subir :: Para eso tendría que aparecer un plan que antes no se podía hacer.
:::
:::pista
¿Un límite agrega planes o los quita?
:::
:::solución
Por eso, si un total parece demasiado bueno, conviene preguntar qué límite falta.
:::
### Empate entre dos esquinas
Demuestra que si dos esquinas vecinas empatan como mejores, todos los planes del lado que las une también empatan.
:::pista
Usa la parte (a).
:::
:::solución
Sea $M$ el total en las dos esquinas. Un plan del lado tiene total $\lambda M+(1-\lambda)M=M$. Empata con ellas. En ese caso se puede elegir entre muchos planes con otro criterio.
:::

## Cuándo no vale
- **Lo primero rinde más que lo último.** El taller 40 suele convocar menos que el primero. La cuenta recta exagera.
- **Hay costos que aparecen de golpe,** como alquilar un local. Está en [[solucion-entera]].
- **Se buscan dos cosas que compiten,** como llegar a muchos y llegar a los más lejanos: [[varios-objetivos]].
- **Los datos son aproximados.** Conviene ver cuánto pueden cambiar sin que cambie el plan: [[precio-sombra]].

## En R
```r
library(lpSolve)
usa <- rbind(c(2, 1), c(1, 2), c(1, 0))
r <- lp("max", c(30, 20), usa, "<=", c(100, 110, 45))
r$solution                                     # 30 talleres y 40 visitas
r$objval                                       # 1700
```

## Para el informe
"Con las horas disponibles, el plan que llega a más personas combina 30 talleres y 40 visitas por mes. Alcanza a 1700 personas, frente a 1350 si solo se hacen talleres. El cálculo supone que cada taller convoca lo mismo."

## Dónde leerlo
Las <a href="https://www.brunel.ac.uk/~mastjjb/jeb/or/lpmore.html" target="_blank" rel="noreferrer">notas de J. E. Beasley</a> muestran con muchos ejemplos cómo pasar de un problema contado en palabras a sus límites y su objetivo. En inglés.

## Explícalo sin mirar
1. Qué tres cosas hay que escribir para plantear el problema.
1. Por qué basta con mirar las esquinas.
1. Cuándo falla la idea de que todo es proporcional.
:::modelo Por qué basta con mirar las esquinas.
Al caminar en línea recta por los planes posibles, el total cambia siempre al mismo ritmo. Entonces nunca hay una cima en medio del camino: conviene seguir hasta donde un límite lo impide. Ahí se camina por el borde y pasa lo mismo, hasta llegar a una esquina.
- El total sube o baja parejo sobre una recta.
- Lo mejor de un segmento está en un extremo.
- Los extremos de los lados son esquinas.
falta | Que puede haber empates, y entonces otros planes son igual de buenos.
:::
