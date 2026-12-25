---
en: threshold model of diffusion, cascades
simbolos: ["q"]
alias: [difusión, cascada, modelo de umbral, threshold model, cascading behavior, adopción de una innovación, masa crítica, por qué no se extiende una práctica, viral]
preguntas: ["¿Por qué una buena práctica no se extiende?", "¿Cuántos tienen que empezar para que los demás sigan?"]
respuesta: "Si cada quien cambia solo cuando cambia una parte de sus contactos, un grupo muy cerrado frena la difusión. Para que entre, alguien de adentro tiene que empezar."
formula: |
  $$\n{1}{\tfrac13}<\n{2}{0.40}$$
  1 arriba | contactos de Carla que ya cambiaron
  2 abajo | los que necesita para cambiar
  lee | un tercio es menos que cero punto cuatro.
figura: umbral-red
apuesta:
  p: "Una oficina de tres personas muy unidas no adopta un sistema nuevo, aunque la oficina vecina ya lo usa. ¿Qué ayuda más?"
  o: ["Convencer a una persona de adentro", "Convencer a otra oficina vecina", "Esperar más tiempo"]
  x: "Cada una mira sobre todo a sus compañeras. Lo de afuera pesa poco."
confunde:
  - [contagio-parecido, "Ahí se pregunta si hay influencia. Aquí se supone que la hay, y se mira hasta dónde llega."]
  - [por-quien-empezar, "Compara maneras de elegir a los primeros. Aquí se explica qué los detiene."]
---
## Notación
Ana, Beto y Carla trabajan juntas. Edu, Fina y Gus, también. Dina trata con Carla y con Edu. Edu, Fina y Gus ya usan un sistema nuevo.

- $q$ | **El umbral:** qué parte de sus contactos tiene que usarlo para que alguien se anime. | $0.40$
- **grupo cerrado** | **Personas que tienen casi todos sus contactos adentro.** | Ana, Beto y Carla
- **parte adentro** | **De los contactos de alguien, cuántos son del grupo.** | $2/3$ para Carla

## Definición y supuestos
**La regla.** Alguien cambia cuando al menos una parte $q$ de sus contactos ya cambió. Se revisa a todos, una y otra vez, hasta que nadie más cambia.

Se supone que:
1. Todos tienen el mismo umbral $q$, entre 0 y 1.
1. Quien cambia no vuelve atrás.
1. Cada persona ve qué usan sus contactos, y solo mira eso.
1. Todas tienen algún contacto.

**Un grupo frena** si cada una de sus personas tiene adentro más de $1-q$ de sus contactos.

## Teorema
### a. Un grupo que frena no cambia
Si nadie de un grupo que frena estaba entre los primeros, nadie de ese grupo cambia nunca.
### b. No hay otro freno
Si la difusión se detiene antes de llegar a todos, quienes no cambiaron forman un grupo que frena.

## Demostración
**El plan.** (a) busca a la primera persona del grupo que cambiaría y muestra que no puede existir. (b) mira a los que quedaron y usa que ninguno llegó a su umbral.

### 1. La primera no puede
Supón que alguien del grupo cambia, y mira a la primera. En ese momento, los contactos que ya cambiaron están todos afuera. Adentro tiene más de $1-q$ de sus contactos, así que afuera tiene menos de $q$. No llega al umbral y no cambia. Es una contradicción. **Queda probado (a).**
:::casas
$1-q=0.60$. Ana y Beto tienen todos sus contactos adentro; Carla, dos de tres, 0.67. Los tres pasan de 0.60: el grupo frena. Dina sí cambia, porque ya lo usa la mitad de sus contactos.
:::
### 2. Los que quedaron
La difusión se detuvo. Mira a cualquiera de los que no cambiaron. Si una parte $q$ o más de sus contactos hubiera cambiado, también cambiaría. Entonces cambió menos de $q$, y más de $1-q$ de sus contactos sigue sin cambiar: están en el mismo grupo que ella. Vale para todas. **Queda probado (b).**
:::casas
Quedaron Ana, Beto y Carla, que son justo el grupo del paso 1.
:::
:::cuenta Con un umbral más bajo
Con $q=0.30$, a Carla le basta un tercio: cambia después de Dina. Luego Ana y Beto tienen a la mitad de sus contactos cambiados, y también cambian. El grupo ya no frena, porque Carla tiene adentro 0.67 y harían falta más de 0.70.
:::

## Un ejemplo resuelto
La jefa quiere que las siete personas usen el sistema. El umbral es 0.40 y tiene dos opciones.

| Opción | Qué pasa |
|:--|:--|
| **Hacerlo más fácil,** con ayuda en línea: el umbral baja a 0.30 | Cambian todas |
| **Convencer a Ana** en una capacitación | Cambia Beto, porque Ana es la mitad de sus contactos, y luego Carla |

:::anota
$$\n{1}{\tfrac12}\ge0.40\qquad\n{2}{\tfrac33}\ge0.40$$
1 arriba | Beto: cambió Ana, falta Carla
2 abajo | Carla: cambiaron Ana, Beto y Dina
:::

**Insistir con la oficina que ya lo usa no mueve nada.** Lo que falta es alguien de adentro, o que cambiar cueste menos.

## Problemas
### Parte que hace falta
Con un umbral de 0.25, ¿más de qué porcentaje de sus contactos tiene que tener adentro cada persona para que un grupo frene?
:::respuesta 75 %
Correcto.
:::
:::si 25
Ese es el umbral. Lo que frena es lo que queda adentro.
:::
:::si 50
La mitad alcanza para frenar solo si el umbral es mayor que 0.50.
:::
:::pista
$1-q$.
:::
:::solución
$1-0.25=75\,\%$. Con umbrales bajos, solo frenan los grupos casi aislados.
:::
### Cuántos contactos
Rosa tiene 8 contactos y un umbral de 0.35. ¿Cuántos de ellos tienen que cambiar, como mínimo, para que ella cambie?
:::respuesta 3
Correcto.
:::
:::si 2.8
Es la cuenta exacta. Las personas son enteras, y 2 no alcanzan.
:::
:::si 2
Con 2 de 8 llega a 0.25, menos que 0.35.
:::
:::pista
$0.35\cdot8$, hacia arriba.
:::
:::solución
$0.35\cdot8=2.8$. Hacen falta 3.
:::
### Saber y hacer
Todo el pueblo se enteró de la campaña de vacunas en una semana, y pocos fueron. ¿Por qué una noticia se extiende más que una conducta?
:::opciones
- Para enterarse basta un contacto; para animarse hacen falta varios :: Correcto. La noticia tiene un umbral muy bajo.
- Porque la gente no entendió la noticia :: Puede pasar. También ocurre cuando la entendió bien.
- Porque las redes solo sirven para noticias :: También extienden conductas, con más dificultad.
:::
:::pista
¿Cuál es el umbral de cada una?
:::
:::solución
Un conocido lejano alcanza para llevar una noticia de un grupo a otro. Para vacunarse, la gente mira a varios de los suyos. Los contactos lejanos casi no ayudan ahí.
:::
### Umbral mayor que la mitad
Una persona tiene contactos en dos grupos, la mitad en cada uno. Su umbral es mayor que 0.50. Demuestra que no basta con que cambie uno de los grupos completo.
:::pista
¿Qué parte de sus contactos cambia?
:::
:::solución
Si cambia un grupo completo, cambia exactamente la mitad de sus contactos, 0.50. Su umbral es mayor que 0.50, así que no llega. Tiene que cambiar también alguien del otro grupo. Por eso quien une a dos grupos se entera primero y no siempre se anima primero.
:::

## Cuándo no vale
- **Los umbrales reales son distintos** para cada persona y no se conocen. El modelo explica por qué algo se frena, no predice la fecha.
- **La gente vuelve atrás.** Una adopción que depende de una capacitación puede deshacerse al terminar.
- **También influyen los medios, el precio y la obligación,** que no pasan por los contactos.
- **Para noticias o enfermedades** alcanza un contacto. Se usan otros modelos.

## En R
```r
library(igraph)
g <- make_graph(~ Ana-Beto, Ana-Carla, Beto-Carla, Carla-Dina, Dina-Edu, Edu-Fina, Edu-Gus, Fina-Gus)
A <- as_adjacency_matrix(g, sparse = FALSE)
difunde <- function(inicio, q) {
  s <- rownames(A) %in% inicio
  repeat { n <- s | (A %*% s) / rowSums(A) >= q; if (all(n == s)) return(rownames(A)[s]); s <- n }
}
difunde(c("Edu", "Fina", "Gus"), 0.4)                # llega solo hasta Dina
length(difunde(c("Edu", "Fina", "Gus"), 0.3))        # 7
length(difunde(c("Ana", "Edu", "Fina", "Gus"), 0.4)) # 7
```

## Para el informe
"El uso del sistema se detuvo en la oficina cuyas integrantes trabajan casi solo entre ellas. Se propone empezar ahí con una persona, en lugar de reforzar a quienes ya lo usan."

## Dónde leerlo
<a href="https://www.cs.cornell.edu/home/kleinber/networks-book/networks-book-ch19.pdf" target="_blank" rel="noreferrer">Easley y Kleinberg</a> desarrollan el modelo y la demostración en el capítulo 19, con redes más grandes. En inglés.

## Explícalo sin mirar
1. La regla del umbral.
1. Por qué la primera persona de un grupo cerrado no cambia.
1. Dos maneras de destrabar la difusión.
1. Por qué una noticia llega más lejos que una conducta.
:::modelo Dos maneras de destrabar la difusión.
La primera es convencer a alguien de adentro, para que los demás del grupo tengan un contacto cercano que ya cambió. La segunda es bajar el umbral: que cambiar cueste menos, dé menos miedo o tenga más ayuda.
- Empezar adentro del grupo.
- Hacerlo más fácil.
- Insistir afuera no sirve.
falta | Proponer más difusión entre quienes ya cambiaron.
:::
