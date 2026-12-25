---
en: betweenness centrality
simbolos: ["B_v"]
alias: [intermediación, betweenness, puente entre grupos, broker, bróker de una red, agujeros estructurales, structural holes, persona puente, cuello de botella de una red]
preguntas: ["¿Quién une a dos grupos?", "¿Qué pasa si esa persona se va?"]
respuesta: "Cuenta cuántas parejas de los demás dependen de una persona para llegar una a la otra por el camino más corto. Señala puentes que el número de contactos no ve."
formula: |
  $$\n{1}{3}\cdot\n{2}{3}=\n{3}{9}$$
  1 arriba | personas a un lado de Dina
  2 abajo | personas al otro lado
  3 arriba | parejas que pasan por ella
  lee | tres por tres, nueve parejas.
figura: intermediacion
apuesta:
  p: "Dos oficinas de 3 personas solo se comunican a través de Dina. Ana, de una, empieza a tratar con Fina, de la otra. ¿Qué le pasa a la intermediación de Dina?"
  o: ["Baja de 9 a 2", "Baja de 9 a 8", "Sigue en 9"]
  x: "Un solo vínculo abre otro camino para casi todas las parejas."
confunde:
  - [centralidad, "Compara varias medidas. Aquí se estudia una, y qué pasa cuando alguien se va."]
  - [amigos-amigos, "**\"Quien une grupos tiene muchos contactos.\"** Puede tener solo dos, uno en cada lado."]
---
## Notación
Ana, Beto y Carla trabajan juntas. Edu, Fina y Gus, también. Dina trata con Carla y con Edu.

- $B_v$ | **La intermediación** de la persona $v$: las parejas de otras personas que pasan por ella. | $9$ para Dina
- $v$ | **Una persona cualquiera,** la que se estudia. | Dina
- $a,\;b$ | **Cuántas personas quedan a cada lado** si $v$ se va. | $3$ y $3$
- $k$ | **La distancia de una pareja.** |
- **distancia** | **Los pasos del camino más corto** entre dos personas. | $4$ entre Ana y Fina
- $n$ | **Cuántas personas** hay. | $7$

## Definición y supuestos
Para cada pareja de personas, sin contar a $v$, se miran los caminos más cortos entre ellas. La pareja le da a $v$ **la parte de esos caminos que pasa por $v$**. Si hay un solo camino y pasa por ella, le da 1. Si hay dos caminos iguales de cortos y pasa por uno, le da 1/2. $B_v$ es la suma sobre todas las parejas.

Se supone que:
1. El vínculo es de los dos y se puede ir en los dos sentidos.
1. Se puede llegar de cualquier persona a cualquier otra.
1. Lo que circula va por el camino más corto. **Es el supuesto más fuerte.**

## Teorema
### a. Quien separa la red
Si al quitar a $v$ la red queda en dos partes sin vínculo entre ellas, de $a$ y $b$ personas, entonces
:::anota
$$B_v=\n{1}{a}\cdot\n{2}{b}$$
1 arriba | personas en una parte
2 abajo | personas en la otra
:::
### b. El máximo
$B_v$ no pasa de $(n-1)(n-2)/2$, y lo alcanza quien es el único contacto de todos los demás.
### c. La suma de todos
La suma de la intermediación de todas las personas es la suma, sobre todas las parejas, de su distancia menos 1.

## Demostración
**El plan.** (a) y (b) cuentan parejas. (c) cuenta de otra manera lo mismo: en lugar de ir persona por persona, va camino por camino.

### 1. Parejas de lados distintos
Una pareja con una persona en cada parte no tiene otro camino que el que pasa por $v$, y le da 1. Hay $a\cdot b$ parejas así. Si las dos están en la misma parte, un camino que saliera hasta $v$ tendría que volver a pasar por ella, y no sería el más corto: le da 0. **Queda probado (a).**
:::casas
Sin Dina quedan Ana, Beto y Carla por un lado, y Edu, Fina y Gus por el otro: $3\cdot3=9$.
:::
### 2. Contar todas las parejas
Cada pareja le da a $v$ entre 0 y 1. Sin $v$ hay $n-1$ personas, que forman $(n-1)(n-2)/2$ parejas. Esa es la suma más grande posible. Si $v$ es el único contacto de todos, cada pareja pasa por ella y se alcanza. **Queda probado (b).**
:::casas
Con 7 personas el máximo es $6\cdot5/2=15$. Dina tiene 9, el 60 % del máximo.
:::
### 3. Camino por camino
Un camino más corto de distancia $k$ tiene $k-1$ personas en medio, y todos los más cortos de esa pareja miden lo mismo. La pareja reparte entonces $k-1$ en total entre quienes están en medio. Al sumar sobre las parejas se obtiene la suma de todos los $B_v$. **Queda probado (c).**
:::casas
Ana y Fina están a 4 pasos: Ana, Carla, Dina, Edu, Fina. Reparten 3, uno a cada persona del medio. Sobre las 21 parejas suma 25, igual que $9+8+8$.
:::
:::cuenta Dos caminos iguales
Cuatro personas en un cuadrado. Las que están en esquinas opuestas tienen dos caminos de 2 pasos, y cada camino pasa por una persona distinta. Cada pareja reparte 1 en dos mitades. Todas quedan con 0.5.
:::

## Un ejemplo resuelto
En esa red de siete, Dina se va de licencia. ¿Cómo se prepara la institución? Se prueban dos cambios.

| Red | Dina | Carla | Ana |
|:--|--:|--:|--:|
| Como está | 9 | 8 | 0 |
| Ana empieza a tratar con Fina | 2 | 2.5 | 4 |

Antes, las nueve parejas entre oficinas dependían de ella. Con el vínculo nuevo, la mayoría va por Ana y Fina.

La suma también baja, porque todos quedan más cerca:
:::anota
$$\n{1}{25}\;\to\;\n{2}{15}$$
1 arriba | personas en medio, sobre las 21 parejas
2 abajo | con un vínculo más
:::

**Un vínculo bastó.** No hacía falta que las dos oficinas se reunieran completas.

## Problemas
### Puente entre dos áreas
Una sola persona une un área de 12 con otra de 5. Fuera de ella, no hay vínculos entre las áreas. ¿Cuánto es su intermediación?
:::respuesta 60 0.5
Correcto.
:::
:::si 17
Sumaste las personas. Cada una de las 12 forma pareja con cada una de las 5.
:::
:::si 136
Contaste todas las parejas entre las 17 personas. Las de una misma área no pasan por ella.
:::
:::pista
Parte (a).
:::
:::solución
$12\cdot5=60$.
:::
### Parte del máximo
En una red de 11 personas, alguien tiene intermediación de 18. ¿Qué porcentaje del máximo posible es?
:::respuesta 40 %
Correcto.
:::
:::si 32.7
Dividiste entre 55, las parejas de 11 personas. No se cuenta a la propia persona: son 10.
:::
:::si 20
Dividiste entre 90. Cada pareja se cuenta una vez, no dos.
:::
:::pista
El máximo es $10\cdot9/2$.
:::
:::solución
$18/45=40\,\%$.
:::
### Cero de intermediación
Beto trata con todos los de su oficina y tiene intermediación de cero. ¿Por qué?
:::opciones
- Porque sus contactos ya se tratan entre ellos :: Correcto. Nadie necesita pasar por él.
- Porque tiene pocos contactos :: Dina tiene los mismos dos y su intermediación es la más alta.
- Porque trabaja mal :: La medida habla de la posición. No dice nada de su trabajo.
:::
:::pista
¿Alguna pareja de sus contactos necesita de Beto para comunicarse?
:::
:::solución
Ana y Carla se tratan directamente. El camino entre ellas es de un paso y no tiene a nadie en medio.
:::
### Quien tiene un solo contacto
Demuestra que una persona con un solo contacto tiene intermediación de cero.
:::pista
¿Puede un camino pasar por ella y seguir?
:::
:::solución
Un camino que pasa por ella tiene que entrar por un contacto y salir por otro. Con un solo contacto, entraría y saldría por la misma persona, que quedaría repetida. Ese camino se acorta quitándolo, así que no es el más corto. Ninguna pareja le da nada y la suma es cero.
:::

## Cuándo no vale
- **Si faltan respuestas,** es una de las medidas que más se mueven. En una revisión de 12 redes, bastó con que faltara alrededor de un quinto de las personas para alejarse del valor real.
- **Si la red cambia de semana en semana,** el puente de hoy no es el de mañana.
- **Si las cosas no van por el camino más corto,** hay otras versiones que cuentan todos los caminos.
- **Ser puente también cansa.** Es una posición con más información y con menos personas que la respalden.

## En R
```r
library(igraph)
g <- make_graph(~ Ana-Beto, Ana-Carla, Beto-Carla, Carla-Dina, Dina-Edu, Edu-Fina, Edu-Gus, Fina-Gus)
betweenness(g)                                       # Dina 9, Carla y Edu 8
sum(betweenness(g)); sum(distances(g) - 1 + diag(7)) / 2     # 25 y 25
betweenness(add_edges(g, c("Ana", "Fina")))          # Dina 2, Ana 4
components(delete_vertices(g, "Dina"))$no            # 2
```

## Para el informe
"Las nueve parejas entre las dos oficinas dependen de una sola persona. Con un vínculo más entre ellas, dependerían de ella solo dos."

## Dónde leerlo
<a href="https://www.cs.cornell.edu/home/kleinber/networks-book/networks-book-ch03.pdf" target="_blank" rel="noreferrer">Easley y Kleinberg</a> la explican como un flujo que se reparte por los caminos más cortos, en el capítulo 3. La cifra sobre respuestas que faltan sale de un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3846431" target="_blank" rel="noreferrer">estudio con 12 redes</a>. En inglés.

## Explícalo sin mirar
1. Qué se cuenta para cada pareja.
1. Qué pasa cuando hay dos caminos iguales.
1. Por qué quien une dos partes tiene $a\cdot b$.
1. Por qué alguien con dos contactos puede ser el más importante.
:::modelo Por qué alguien con dos contactos puede ser el más importante.
Si sus dos contactos están en grupos que no se tratan, todo lo que va de un grupo al otro pasa por esa persona. No importa cuántos contactos tiene, importa que nadie más une a los mismos.
- Un contacto en cada grupo.
- No hay otro camino.
- Si se va, los grupos se separan.
falta | Confundir tener muchos contactos con unir a grupos.
:::
