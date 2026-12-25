---
en: targeted versus universal transfers
simbolos: ["p", "k", "Se", "L", "S", "a"]
alias: [focalización o universal, transferencia universal, focalizar, renta básica, targeting, universalism, comprobación indirecta de medios, proxy means test, focalización comunitaria, focalización geográfica, autofocalización]
preguntas: ["¿Conviene dar a todos o solo a los pobres?", "¿Cuánto más llega a los pobres si se focaliza?", "¿Qué método de focalización elijo?"]
respuesta: "Con el mismo dinero, elegir a quién dar hace que llegue más a los pobres en promedio. A cambio, algunos pobres quedan fuera."
formula: |
  $$\text{ventaja}=\frac{\n{1}{1-L}}{\n{2}{p}}$$
  1 arriba | parte del dinero que llega a pobres
  2 abajo | la que llegaría dando a todos por igual
  lee | la ventaja es uno menos la filtración, entre la proporción de pobres.
figura: focalizar-o-todos
apuesta:
  p: "El 30 % de los hogares es pobre. El programa atiende al 30 % que un puntaje señala, y 3 de cada 10 atendidos no son pobres. ¿Cuántos pobres quedaron fuera?"
  o: ["3 de cada 10", "Ninguno", "7 de cada 10"]
  x: "Hay tantos cupos como pobres. Cada cupo que va a quien no es pobre deja fuera a uno que sí lo es."
confunde:
  - [cobertura, "Allí se miden los dos errores de un programa que ya existe. Aquí se usan para decidir si conviene elegir a quién dar."]
  - [clasificacion, "**\"Con un puntaje mejor se eliminan los dos errores.\"** Es falso. Un puntaje mejor baja los dos, pero ninguno acierta siempre. Con el mismo puntaje, bajar uno sube el otro."]
---
## Notación
Un gobierno tiene un monto fijo para transferencias. Puede dar a todos los hogares o elegir con un puntaje.
:::anota
$$\n{1}{L}=\frac{\text{atendidos que no son pobres}}{\text{atendidos}}$$
1 arriba | la filtración
:::

- $p$ | **La proporción de hogares pobres.** |
- $k$ | **La proporción de hogares atendidos:** los cupos. |
- $Se$ | **La sensibilidad:** de los pobres, la parte atendida. |
- $S$ | **La subcobertura:** de los pobres, la parte que quedó fuera. Es $1-Se$. |
- $a$ | **La parte del dinero que se va en administrar.** |
- $B$ | **El presupuesto,** en soles. |
- $N$ | **Todos los hogares,** pobres o no. |

## Definición y supuestos
Se comparan dos formas de gastar el mismo dinero:

- **Universal:** todos reciben lo mismo. No deja a nadie fuera, y $1-p$ del dinero va a quienes no son pobres.
- **Focalizada:** reciben $kN$ hogares elegidos.

1. El presupuesto es el mismo en los dos casos.
1. Todos los atendidos reciben el mismo monto.
1. Se sabe, por una encuesta aparte, quién es pobre de verdad.

## Teorema
### a. Lo que llega a los pobres
De cada sol gastado, llegan
:::anota
$$\n{1}{(1-a)(1-L)}\quad\text{contra}\quad\n{2}{(1-a_0)\,p}$$
1 arriba | focalizando
2 abajo | dando a todos, con su propio gasto $a_0$
:::
### b. Los dos errores están atados
:::anota
$$L=1-\frac{\n{1}{Se\cdot p}}{\n{2}{k}}$$
1 arriba | pobres atendidos
2 abajo | cupos
:::
Si hay tantos cupos como pobres, la filtración y la subcobertura son iguales.
### c. Lo que recibe un hogar pobre
En promedio, contando a los que quedaron fuera:
:::anota
$$\n{1}{Se}\cdot\n{2}{\frac{(1-a)B}{kN}}$$
1 abajo | la probabilidad de ser atendido
2 abajo | el monto de cada atendido
:::

## Demostración
**El plan.** Se cuentan hogares. Todo sale de escribir de dos maneras cuántos pobres fueron atendidos.

### 1. De cada sol
Se gasta una parte $a$ en administrar y queda $1-a$. De eso, la parte $L$ va a quienes no son pobres. Llega $(1-a)(1-L)$. Dando a todos, los pobres reciben su parte en la población, $p$. **Queda probado (a).**
:::cuenta Un programa con 30 % de filtración
Con 5 % de administración, llega $0.95\cdot0.7=0.665$. Dando a todos, con 1 %, llega $0.99\cdot0.3=0.297$.
:::
### 2. Los pobres atendidos, de dos maneras
Desde la población son $Se\cdot pN$. Desde los atendidos, $(1-L)\cdot kN$. Es la misma gente:
:::anota
$$\n{1}{Se\cdot p}=\n{2}{(1-L)\,k}$$
1 arriba | de los pobres, los atendidos
2 abajo | de los atendidos, los pobres
:::
Se despeja $L$. Si $k=p$, queda $L=1-Se=S$. **Queda probado (b).**
:::cuenta Más cupos
Con $p=0.3$, $Se=0.9$ y $k=0.5$: $L=1-0.27/0.5=0.46$. Atender a más gente baja la subcobertura a 10 % y sube la filtración a 46 %.
:::
### 3. El monto
El dinero que queda, $(1-a)B$, se reparte entre $kN$ hogares. Un pobre recibe ese monto con probabilidad $Se$ y nada en otro caso. **Queda probado (c).**
:::cuenta Con 36 millones y 100 000 hogares
Focalizando: $0.95\cdot36\,000\,000/30\,000=1140$ soles por atendido y $0.7\cdot1140=798$ por pobre en promedio. Dando a todos: $0.99\cdot360=356$.
:::

## Un ejemplo resuelto
Hay 100 000 hogares, 30 % pobres, y 36 millones de soles al año. Cifras inventadas.

| | Dar a todos | Focalizar |
|:--|--:|--:|
| Hogares atendidos | 100 000 | 30 000 |
| Soles por atendido | 356 | 1140 |
| Pobres sin nada | 0 % | 30 % |
| Soles por hogar pobre, en promedio | 356 | 798 |

La ventaja es $0.7/0.3=2.3$: de cada sol repartido, llega a los pobres 2.3 veces lo que llegaría dando a todos. El costo está en la tercera fila: 9000 hogares pobres no reciben nada, y con el otro reparto cada uno tendría 356.

**Las cuentas no eligen solas.** Hay que decidir cuánto pesa dejar a alguien fuera.

**Qué se logra en la práctica.** Una revisión de 111 programas en 47 países pudo medir la ventaja en 77. La del programa del medio fue de 1.25, y en 21 fue menor que 1: habrían llegado mejor dando a todos por igual. El método explicaba solo una quinta parte de las diferencias. Contaba tanto cómo se ejecutaba.

| Forma de elegir | Cuándo conviene |
|:--|:--|
| **Zona:** todos los de un lugar | La pobreza está concentrada y falta información por hogar |
| **Puntaje** con datos de la vivienda | Hay un padrón y pocos ingresos registrados |
| **Comunidad:** los vecinos ordenan | La gente se conoce y el padrón es malo |
| **Autoselección:** trabajar por un pago bajo, hacer cola | Quien no lo necesita prefiere no hacerlo |
| **Edad u otra categoría** | El grupo es fácil de comprobar |

En un experimento con 640 comunidades de Indonesia, el puntaje se equivocó en 30 % de los hogares y la comunidad, en unos 3 puntos más. Aun así, la gente quedó más conforme con la lista de la comunidad.

## Problemas
### La filtración que resulta
El 25 % de los hogares es pobre. Hay cupos para el 40 % y el puntaje alcanza al 80 % de los pobres. ¿Qué parte de los atendidos **no** es pobre?
:::respuesta 0.5
Correcto.
:::
:::si 0.2
Es la subcobertura: los pobres que quedaron fuera.
:::
:::si 0.375
Supusiste que todos los pobres fueron atendidos.
:::
:::pista
De cada 100 hogares, ¿cuántos pobres fueron atendidos? ¿Cuántos cupos hay?
:::
:::solución
$1-0.8\cdot0.25/0.4=1-20/40=0.5$.
:::
### La ventaja
El 40 % de la población es pobre y recibe el 60 % del dinero de un programa. ¿Cuál es la ventaja frente a dar a todos por igual?
:::respuesta 1.5
Correcto: les llega 50 % más de lo que les tocaría.
:::
:::si 0.2
Restaste. La ventaja es una división.
:::
:::si 0.6667
Dividiste al revés.
:::
:::pista
¿Qué parte recibirían si se diera a todos lo mismo?
:::
:::solución
$0.6/0.4=1.5$.
:::
### Con el costo de elegir
En un distrito, la mitad de los hogares es pobre. Elegir cuesta el 20 % del presupuesto y deja 30 % de filtración. ¿Qué parte de cada sol gastado llega a los pobres?
:::respuesta 0.56
Correcto. Dando a todos, casi sin gasto, llegaría cerca de 0.5. La diferencia es chica.
:::
:::si 0.7
Olvidaste el costo de elegir.
:::
:::si 0.5
Restaste los dos porcentajes. La filtración se aplica sobre lo que queda después de administrar.
:::
:::pista
Primero lo que queda después de administrar y después lo que no se filtra.
:::
:::solución
$0.8\cdot0.7=0.56$.
:::
### Casi todos son pobres
En un distrito rural, el 85 % de los hogares es pobre. ¿Qué recomiendas para una transferencia?
:::opciones
- Dar a todos los hogares del distrito :: Correcto. Lo máximo que se puede ganar eligiendo es poco, $1/0.85=1.18$, y se dejaría fuera a algunos pobres. Es focalizar por zona.
- Aplicar un puntaje a cada hogar :: Cuesta dinero y tiempo, y sus errores pueden comerse la ganancia.
- Pedir que los hogares demuestren que son pobres :: Quienes tienen menos papeles y menos tiempo son los primeros en quedar fuera.
:::
:::pista
¿Cuál es la ventaja más grande posible?
:::
:::solución
La primera.
:::
### Tantos cupos como pobres
Explica, sin fórmulas, por qué la filtración y la subcobertura son iguales cuando hay exactamente tantos cupos como hogares pobres.
:::pista
Imagina 100 cupos y 100 pobres. Un cupo va a quien no es pobre. ¿Qué pasa con los pobres?
:::
:::solución
Cada cupo mal dado deja a un pobre sin cupo. Hay tantos errores de un lado como del otro, y los dos se dividen entre el mismo número.
:::

## Cuándo no vale
- **La pobreza se mueve.** Un padrón de hace tres años señala a quienes eran pobres entonces.
- **El dinero disponible puede cambiar.** Un programa que llega a todos suele tener más apoyo, y el presupuesto puede no ser el mismo.
- **No cuenta lo que elegir provoca:** vergüenza de pedir, conflictos entre vecinos o gente que oculta ingresos.
- **Llegar a los pobres no es sacarlos de la pobreza.** Eso depende del monto y del [[presentar-efecto|efecto]].
- **El dinero no mejora todo.** Lo que suele cambiar y lo que no está en [[funciona-transferencias|transferencias de dinero]].

## En R
```r
compara <- function(p, k, Se, a, a0, B, N) {
  L <- 1 - Se * p / k
  c(filtracion = L, ventaja = (1 - L) / p, atendido = (1 - a) * B / (k * N),
    pobre = Se * (1 - a) * B / (k * N), todos = (1 - a0) * B / N)
}
round(compara(p = 0.3, k = 0.3, Se = 0.7, a = 0.05, a0 = 0.01, B = 36e6, N = 1e5), 2)
```

## Para el informe
:::anota
"Con el puntaje actual, {1:el 70 % del dinero llega a hogares pobres, 2.3 veces lo que llegaría con un reparto igual para todos}. {2:Tres de cada diez hogares pobres no reciben nada}. Ampliar los cupos de 30 a 50 % {3:bajaría esa exclusión a uno de cada diez y subiría la filtración a 46 %}."
1 arriba | lo que se gana
2 abajo | lo que cuesta
3 abajo | la decisión posible, con sus dos lados
:::

## Dónde leerlo
- Coady, Grosh y Hoddinott, <a href="https://ageconsearch.umn.edu/record/16434/files/fc030144.pdf" target="_blank" rel="noreferrer">Targeting Outcomes Redux</a>, en inglés. Es la revisión de 111 programas. Se leyó casi completa.
- Hanna y Olken, 2018, <a href="https://www.nber.org/papers/w24939.pdf" target="_blank" rel="noreferrer">Universal Basic Incomes versus Targeted Transfers</a>, en inglés, con datos del Perú y de Indonesia.
- Alatas y otros, <a href="https://www.nber.org/papers/w15980.pdf" target="_blank" rel="noreferrer">Targeting the Poor: Evidence from a Field Experiment in Indonesia</a>, en inglés. Se leyó casi completo.

## Explícalo sin mirar
1. Qué se gana y qué se pierde al elegir a quién dar.
1. Por qué los dos errores van juntos cuando hay tantos cupos como pobres.
1. Cuándo conviene dar a todos.
1. Qué significa una ventaja menor que 1.
