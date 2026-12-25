---
orden: 17
titulo: Elección del diseño de la muestra
preguntas: ["¿Qué tipo de muestreo uso?", "¿Uso estratos o conglomerados?", "¿Cómo hago una muestra si no tengo lista?"]
---
El diseño sale de tres datos: qué lista existe, qué grupos hay que publicar y cuánto cuesta llegar a cada persona. Se decide antes de calcular el tamaño, porque el tamaño depende de él.

## Lista
Se busca una lista de lo que se quiere estudiar y se revisa a quién le falta: [[marco|marco muestral]].

| Hay | Diseño |
|:--|:--|
| Lista de personas con teléfono o correo | Sorteo directo, dentro de [[estratos|estratos]] |
| Lista de colegios, postas o empresas | Se sortea el lugar y luego la gente: [[dos-etapas|dos etapas]] |
| Solo un mapa con manzanas | Manzanas, [[segmentos|listado]] y viviendas |
| Ninguna lista, y la gente va a ciertos lugares | [[puntos|Encuestas en lugares]] |
| Ninguna lista, y la gente se conoce entre sí | [[referidos|Muestreo por referidos]] |

## Grupos que se publican
Cada grupo con cifra propia necesita su muestra. Un informe para cuatro regiones, con el mismo margen en cada una, pide cuatro veces las entrevistas de una sola. Los grupos que se conocen antes del sorteo van como estratos. Los que se conocen en la entrevista, como la edad, se analizan después y su tamaño sale del azar.

## Costo de llegar
Si visitar a cada persona cuesta poco, se sortean personas sueltas. Si lo caro es viajar, se entrevista a varias en cada lugar y se paga con precisión: [[deff|efecto de diseño]]. El número por lugar se calcula en [[cuantos-manzana|entrevistas por manzana]].

## Comprobación
Antes de cerrar el diseño se responden tres preguntas:
- ¿Qué probabilidad tiene cada persona de salir? Si no se puede escribir, no hay [[peso|peso]] ni margen.
- ¿Quedan al menos dos lugares por estrato? Con uno solo no se puede [[estrato-solo|calcular el error]]. Tres dan holgura si uno se pierde.
- ¿Qué se hará si alguien no contesta? Un reemplazo a gusto de quien entrevista deshace el sorteo: [[reemplazos|reemplazos]].

:::copia
La muestra es probabilística, estratificada por [variable] y en [número] etapas. En la primera se sortearon [lugares] con probabilidad proporcional a [medida de tamaño]. En la segunda, [personas u hogares] a partir de [lista o listado de campo]. En cada hogar se eligió a una persona por [regla].
:::
